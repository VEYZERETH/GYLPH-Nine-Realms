import { Entity } from 'playcanvas';
import type { CharacterClipInfo } from '../character/loadCharacter';
import { STANDARD_CHARACTER_PROFILE, type CharacterRuntimeTuning } from '../character/characterProfiles';
import type { AabbCollider } from './kinematicCollision';
import { capsuleIntersectsAabb, circleOverlapsAabbFootprint, getGroundSurfaceAt, segmentAabbIntersectionT, STAGE2_BOUNDS, STAGE2_COLLIDERS, STAGE2_GROUND_Y } from './kinematicCollision';

interface PlayerControllerOptions {
  player: Entity;
  character: Entity;
  camera: Entity;
  canvas: HTMLCanvasElement;
  referenceClips: CharacterClipInfo[];
  runtime?: CharacterRuntimeTuning;
}

interface PointerPosition {
  x: number;
  y: number;
}

const clamp = (
  value: number,
  min: number,
  max: number
): number => Math.max(min, Math.min(max, value));

const smoothFactor = (
  speed: number,
  dt: number
): number => 1 - Math.exp(-speed * dt);

const LOCOMOTION_TRANSITION_SECONDS = 0.22;
const MOVEMENT_ANIMATION_THRESHOLD = 0.12;

export function createPlayerController({
  player,
  character,
  camera,
  canvas,
  referenceClips,
  runtime = STANDARD_CHARACTER_PROFILE.runtime
}: PlayerControllerOptions) {
  const stick = document.querySelector<HTMLDivElement>(
    '#move-stick'
  );

  const knob = document.querySelector<HTMLSpanElement>(
    '#move-knob'
  );

  const sprintButton = document.querySelector<HTMLButtonElement>(
    '#sprint-toggle'
  );

  const jumpButton = document.querySelector<HTMLButtonElement>('#jump-button');

  const movementState = document.querySelector<HTMLElement>(
    '#movement-state'
  );

  if (!stick || !knob || !sprintButton || !jumpButton || !movementState) {
    throw new Error(
      'Player movement controls are missing from index.html.'
    );
  }

  // Locate the actual embedded locomotion animations.
  const findClip = (name: string): CharacterClipInfo | undefined =>
    referenceClips.find(
      (clip) =>
        clip.displayName.trim().toLowerCase() === name.toLowerCase()
    );

  const idleClip = findClip('Idle');
  const walkClip = findClip('Walk');
  const sprintClip = findClip('Sprint');
  const jumpTakeoffClip = referenceClips.find((clip) => /jump.*(start|takeoff)|takeoff.*jump|^jump$/i.test(clip.displayName));
  const jumpLandingClip = referenceClips.find((clip) => /(jump.*land|landing|touchdown|land.*recover)/i.test(clip.displayName));
  const fallClip = referenceClips.find((clip) => /fall|airborne|freefall|falling/i.test(clip.displayName));
  const collisionClip = referenceClips.find((clip) => /collision|rebound|hit/i.test(clip.displayName));

  const animation = character.anim;
  const animationLayer = animation?.baseLayer;

  let activeLocomotionState: string | null = null;

  if (!animation || !animationLayer) {
    console.error(
      '[GYLPH] Character animation component is unavailable.'
    );
  }

  if (!idleClip || !walkClip || !sprintClip) {
    console.error(
      '[GYLPH] Required locomotion clips were not found.',
      {
        idle: !!idleClip,
        walk: !!walkClip,
        sprint: !!sprintClip
      }
    );
  }

  // Play or smoothly transition to a locomotion state.
  function setLocomotionAnimation(
    clip: CharacterClipInfo | undefined
  ): void {
    if (!clip || !animation || !animationLayer) {
      return;
    }

    if (activeLocomotionState === clip.stateName) {
      return;
    }

    animation.playing = true;

    if (activeLocomotionState === null) {
      animationLayer.play(clip.stateName);
    } else {
      animationLayer.transition(
        clip.stateName,
        LOCOMOTION_TRANSITION_SECONDS
      );
    }

    activeLocomotionState = clip.stateName;
  }

  // Movement configuration.
  const WALK_SPEED = 2.2;
  const SPRINT_SPEED = 4.4;

  const TURN_SPEED = 12;

  // These values are profile-driven. The standard profile intentionally
  // matches the original Stage 2 controller values exactly.
  const PLAYER_RADIUS = runtime.collisionRadius;
  const PLAYER_HEIGHT = runtime.collisionHeight;
  const GRAVITY = 22;
  const JUMP_HEIGHT = 1.35;
  const JUMP_SPEED = Math.sqrt(2 * GRAVITY * JUMP_HEIGHT);
  const MAX_FALL_SPEED = 28;
  const JUMP_BUFFER_SECONDS = 0.15;
  const COYOTE_TIME_SECONDS = 0.12;
  const AIR_ACCELERATION = 3.2;
  const AIR_DRAG = 1.6;
  const GROUND_ACCELERATION = 13;
  const GROUND_DECELERATION = 19;
  const CAMERA_COLLISION_PADDING = 0.14;
  const groundY = STAGE2_GROUND_Y;
  const bounds = STAGE2_BOUNDS;
  const colliders: readonly AabbCollider[] = STAGE2_COLLIDERS;

  // Camera configuration.
  const MIN_CAMERA_DISTANCE = runtime.cameraMinDistance;
  const MAX_CAMERA_DISTANCE = runtime.cameraMaxDistance;

  let cameraYaw = 0;
  let cameraPitch = 0.24;
  let cameraDistance = runtime.cameraInitialDistance;

  // Actual horizontal velocity.
  let velocityX = 0;
  let velocityZ = 0;
  let playerYaw = 0;
  let verticalVelocity = 0;
  let grounded = true;
  let coyoteTime = COYOTE_TIME_SECONDS;
  let jumpBuffer = 0;
  let landingRemaining = 0;
  let collisionRemaining = 0;
  let collisionCooldown = 0;
  let fallingAnimationStarted = false;

  const keys = new Set<string>();

  let stickPointer: number | null = null;
  let stickX = 0;
  let stickZ = 0;

  let sprintToggled = false;

  const cameraPointers = new Map<
    number,
    PointerPosition
  >();

  let previousPinchDistance: number | null = null;

  function updateStick(event: PointerEvent): void {
    const rect = stick!.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const radius = Math.min(
      rect.width,
      rect.height
    ) * 0.37;

    let dx = event.clientX - centerX;
    let dy = event.clientY - centerY;

    const magnitude = Math.hypot(dx, dy);

    if (magnitude > radius) {
      dx = (dx / magnitude) * radius;
      dy = (dy / magnitude) * radius;
    }

    stickX = clamp(dx / radius, -1, 1);
    stickZ = clamp(-dy / radius, -1, 1);

    knob!.style.transform =
      `translate(${dx}px, ${dy}px)`;
  }

  function resetStick(): void {
    stickPointer = null;
    stickX = 0;
    stickZ = 0;

    knob!.style.transform = 'translate(0, 0)';
  }

  function onStickDown(event: PointerEvent): void {
    if (stickPointer !== null) {
      return;
    }

    event.preventDefault();

    stickPointer = event.pointerId;

    stick!.setPointerCapture(event.pointerId);

    updateStick(event);
  }

  function onStickMove(event: PointerEvent): void {
    if (event.pointerId !== stickPointer) {
      return;
    }

    event.preventDefault();
    updateStick(event);
  }

  function onStickUp(event: PointerEvent): void {
    if (event.pointerId !== stickPointer) {
      return;
    }

    resetStick();
  }

  function queueJump(): void { jumpBuffer = JUMP_BUFFER_SECONDS; }

  function onJumpDown(event: PointerEvent): void {
    event.preventDefault();
    queueJump();
  }

  function onKeyDown(event: KeyboardEvent): void {
    const target = event.target;

    if (
      target instanceof HTMLElement &&
      target.closest('input, select, textarea')
    ) {
      return;
    }

    if (event.code === 'Space') {
      event.preventDefault();
      if (!event.repeat) queueJump();
      return;
    }

    const allowed = [
      'KeyW',
      'KeyA',
      'KeyS',
      'KeyD',
      'ArrowUp',
      'ArrowDown',
      'ArrowLeft',
      'ArrowRight',
      'ShiftLeft',
      'ShiftRight'
    ];

    if (!allowed.includes(event.code)) {
      return;
    }

    event.preventDefault();
    keys.add(event.code);
  }

  function onKeyUp(event: KeyboardEvent): void {
    keys.delete(event.code);
  }

  function clearKeyboard(): void {
    keys.clear();
    resetStick();
    sprintToggled = false;
    sprintButton!.textContent = 'SPRINT OFF';
    sprintButton!.classList.remove('active');
    sprintButton!.setAttribute('aria-pressed', 'false');
  }

  function onSprintClick(): void {
    sprintToggled = !sprintToggled;

    sprintButton!.textContent = sprintToggled
      ? 'SPRINT ON'
      : 'SPRINT OFF';

    sprintButton!.classList.toggle(
      'active',
      sprintToggled
    );

    sprintButton!.setAttribute(
      'aria-pressed',
      String(sprintToggled)
    );
  }

  function getMovementInput(): {
    x: number;
    z: number;
  } {
    let x = stickX;
    let z = stickZ;

    if (keys.has('KeyA') || keys.has('ArrowLeft')) {
      x -= 1;
    }

    if (keys.has('KeyD') || keys.has('ArrowRight')) {
      x += 1;
    }

    if (keys.has('KeyW') || keys.has('ArrowUp')) {
      z += 1;
    }

    if (keys.has('KeyS') || keys.has('ArrowDown')) {
      z -= 1;
    }

    const magnitude = Math.hypot(x, z);

    if (magnitude > 1) {
      x /= magnitude;
      z /= magnitude;
    }

    return { x, z };
  }

  function isBodyBlocked(x: number, z: number, feetY: number): boolean {
    return colliders.some((collider) =>
      capsuleIntersectsAabb(x, z, feetY, PLAYER_RADIUS, PLAYER_HEIGHT, collider)
    );
  }

  function onCameraPointerDown(
    event: PointerEvent
  ): void {
    if (event.button !== 0) {
      return;
    }

    const rect = canvas.getBoundingClientRect();

    if (
      event.clientX <
      rect.left + rect.width * 0.35
    ) {
      return;
    }

    event.preventDefault();

    cameraPointers.set(event.pointerId, {
      x: event.clientX,
      y: event.clientY
    });

    canvas.setPointerCapture(event.pointerId);

    if (cameraPointers.size === 2) {
      const points = Array.from(
        cameraPointers.values()
      );

      previousPinchDistance = Math.hypot(
        points[0].x - points[1].x,
        points[0].y - points[1].y
      );
    }
  }

  function onCameraPointerMove(
    event: PointerEvent
  ): void {
    if (!cameraPointers.has(event.pointerId)) {
      return;
    }

    event.preventDefault();

    const previous = cameraPointers.get(
      event.pointerId
    )!;

    const dx = event.clientX - previous.x;
    const dy = event.clientY - previous.y;

    cameraPointers.set(event.pointerId, {
      x: event.clientX,
      y: event.clientY
    });

    if (cameraPointers.size === 1) {
      cameraYaw -= dx * 0.006;

      cameraPitch = clamp(
        cameraPitch + dy * 0.004,
        0.12,
        0.75
      );

      return;
    }

    if (cameraPointers.size >= 2) {
      const points = Array.from(
        cameraPointers.values()
      );

      const distance = Math.hypot(
        points[0].x - points[1].x,
        points[0].y - points[1].y
      );

      if (previousPinchDistance !== null) {
        cameraDistance = clamp(
          cameraDistance +
            (previousPinchDistance - distance) * 0.01,
          MIN_CAMERA_DISTANCE,
          MAX_CAMERA_DISTANCE
        );
      }

      previousPinchDistance = distance;
    }
  }

  function onCameraPointerUp(
    event: PointerEvent
  ): void {
    cameraPointers.delete(event.pointerId);

    if (cameraPointers.size < 2) {
      previousPinchDistance = null;
    }

    if (canvas.hasPointerCapture(event.pointerId)) {
      canvas.releasePointerCapture(event.pointerId);
    }
  }

  function onWheel(event: WheelEvent): void {
    event.preventDefault();

    cameraDistance = clamp(
      cameraDistance + event.deltaY * 0.005,
      MIN_CAMERA_DISTANCE,
      MAX_CAMERA_DISTANCE
    );
  }

  function updateCamera(dt: number): void {
    const position = player.getPosition();

    const targetX = position.x;
    const targetY = position.y + runtime.cameraTargetHeight;
    const targetZ = position.z;

    const horizontalDistance =
      Math.cos(cameraPitch) * cameraDistance;

    const desiredX =
      targetX - Math.sin(cameraYaw) * horizontalDistance;

    const desiredY =
      targetY + Math.sin(cameraPitch) * cameraDistance;

    const desiredZ =
      targetZ - Math.cos(cameraYaw) * horizontalDistance;

    let nearestHit = 1;
    for (const collider of colliders) {
      const hit = segmentAabbIntersectionT(
        { x: targetX, y: targetY, z: targetZ },
        { x: desiredX, y: desiredY, z: desiredZ },
        collider,
        CAMERA_COLLISION_PADDING
      );
      if (hit !== null && hit < nearestHit) nearestHit = hit;
    }
    const safeT = nearestHit < 1 ? Math.max(0.08, nearestHit - 0.08) : 1;
    const clippedX = targetX + (desiredX - targetX) * safeT;
    const clippedY = Math.max(groundY + 0.22, targetY + (desiredY - targetY) * safeT);
    const clippedZ = targetZ + (desiredZ - targetZ) * safeT;
    const current = camera.getPosition();
    const alpha = smoothFactor(10, dt);
    camera.setPosition(
      current.x + (clippedX - current.x) * alpha,
      current.y + (clippedY - current.y) * alpha,
      current.z + (clippedZ - current.z) * alpha
    );

    camera.lookAt(targetX, targetY, targetZ);
  }

  function playAirClip(clip: CharacterClipInfo | undefined): void {
    if (!clip || !animation || !animationLayer) return;
    animation.playing = true;
    animationLayer.play(clip.stateName);
    activeLocomotionState = clip.stateName;
  }

  function update(dt: number): void {
    dt = clamp(dt, 0, 0.05);
    if (dt <= 0) return;
    jumpBuffer = Math.max(0, jumpBuffer - dt);
    collisionCooldown = Math.max(0, collisionCooldown - dt);
    if (collisionRemaining > 0) collisionRemaining = Math.max(0, collisionRemaining - dt);

    const input = getMovementInput();
    const sinYaw = Math.sin(cameraYaw);
    const cosYaw = Math.cos(cameraYaw);
    let dx = -input.x * cosYaw + input.z * sinYaw;
    let dz = input.x * sinYaw + input.z * cosYaw;
    const length = Math.hypot(dx, dz);
    if (length > 1) { dx /= length; dz /= length; }

    const requestedMovement = length > 0.08;
    const sprinting = sprintToggled || keys.has('ShiftLeft') || keys.has('ShiftRight');
    const speed = sprinting ? SPRINT_SPEED : WALK_SPEED;
    const targetX = requestedMovement ? dx * speed * clamp(length, 0, 1) : 0;
    const targetZ = requestedMovement ? dz * speed * clamp(length, 0, 1) : 0;
    const accel = grounded
      ? (requestedMovement ? GROUND_ACCELERATION : GROUND_DECELERATION)
      : (requestedMovement ? AIR_ACCELERATION : AIR_DRAG);
    const vxDelta = targetX - velocityX;
    const vzDelta = targetZ - velocityZ;
    const deltaLength = Math.hypot(vxDelta, vzDelta);
    const maxDelta = accel * dt;
    if (deltaLength <= maxDelta || deltaLength < 0.00001) {
      velocityX = targetX; velocityZ = targetZ;
    } else {
      velocityX += vxDelta / deltaLength * maxDelta;
      velocityZ += vzDelta / deltaLength * maxDelta;
    }

    const position = player.getPosition();
    let nextX = clamp(position.x + velocityX * dt, bounds.minX + PLAYER_RADIUS, bounds.maxX - PLAYER_RADIUS);
    let nextZ = position.z;
    let collidedX = false;
    let collidedZ = false;
    if (isBodyBlocked(nextX, position.z, position.y)) {
      collidedX = Math.abs(velocityX) > 0.24;
      nextX = position.x;
      velocityX = collidedX ? -Math.sign(velocityX) * 0.9 : 0;
    }
    nextZ = clamp(position.z + velocityZ * dt, bounds.minZ + PLAYER_RADIUS, bounds.maxZ - PLAYER_RADIUS);
    if (isBodyBlocked(nextX, nextZ, position.y)) {
      collidedZ = Math.abs(velocityZ) > 0.24;
      nextZ = position.z;
      velocityZ = collidedZ ? -Math.sign(velocityZ) * 0.9 : 0;
    }
    if ((collidedX || collidedZ) && grounded && requestedMovement && collisionCooldown <= 0 && collisionClip) {
      playAirClip(collisionClip);
      collisionRemaining = Math.max(0.25, collisionClip.durationSeconds);
      collisionCooldown = Math.max(0.55, collisionRemaining + 0.12);
    }

    let nextY = position.y;
    if (grounded) {
      const support = getGroundSurfaceAt(nextX, nextZ, position.y, PLAYER_RADIUS, groundY, colliders);
      if (support < position.y - 0.04) grounded = false;
      else { nextY = support; verticalVelocity = 0; }
    }

    if (grounded) coyoteTime = COYOTE_TIME_SECONDS;
    else coyoteTime = Math.max(0, coyoteTime - dt);

    if (jumpBuffer > 0 && (grounded || coyoteTime > 0)) {
      grounded = false;
      verticalVelocity = JUMP_SPEED;
      jumpBuffer = 0;
      coyoteTime = 0;
      landingRemaining = 0;
      fallingAnimationStarted = false;
      playAirClip(jumpTakeoffClip);
    } else if (!grounded) {
      const previousFeetY = position.y;
      verticalVelocity = Math.max(-MAX_FALL_SPEED, verticalVelocity - GRAVITY * dt);
      nextY = previousFeetY + verticalVelocity * dt;

      if (verticalVelocity > 0) {
        for (const collider of colliders) {
          if (!circleOverlapsAabbFootprint(nextX, nextZ, PLAYER_RADIUS, collider)) continue;
          const oldHead = previousFeetY + PLAYER_HEIGHT;
          const newHead = nextY + PLAYER_HEIGHT;
          if (oldHead <= collider.minY && newHead >= collider.minY) {
            nextY = collider.minY - PLAYER_HEIGHT;
            verticalVelocity = 0;
            break;
          }
        }
      }

      if (verticalVelocity <= 0) {
        const support = getGroundSurfaceAt(nextX, nextZ, previousFeetY, PLAYER_RADIUS, groundY, colliders);
        if (previousFeetY >= support - 0.03 && nextY <= support) {
          nextY = support;
          verticalVelocity = 0;
          grounded = true;
          coyoteTime = COYOTE_TIME_SECONDS;
          fallingAnimationStarted = false;
          if (jumpLandingClip) {
            playAirClip(jumpLandingClip);
            landingRemaining = Math.max(0.24, jumpLandingClip.durationSeconds);
          } else {
            landingRemaining = 0.22;
          }
        }
      }
    }

    player.setPosition(nextX, nextY, nextZ);
    if (requestedMovement) {
      const targetYaw = Math.atan2(dx, dz) * (180 / Math.PI);
      const difference = ((targetYaw - playerYaw + 540) % 360) - 180;
      playerYaw += difference * smoothFactor(TURN_SPEED, dt);
      player.setEulerAngles(0, playerYaw, 0);
    }

    if (collisionRemaining > 0) {
      movementState!.textContent = 'REBOUND';
    } else if (!grounded) {
      if (verticalVelocity > 0.08) {
        movementState!.textContent = 'JUMPING';
      } else {
        if (!fallingAnimationStarted) {
          if (fallClip) playAirClip(fallClip);
          else if (animationLayer) {
            animationLayer.pause();
            activeLocomotionState = null;
          }
          fallingAnimationStarted = true;
        }
        movementState!.textContent = 'FALLING';
      }
    } else if (landingRemaining > 0) {
      landingRemaining = Math.max(0, landingRemaining - dt);
      movementState!.textContent = 'LANDING';
    } else {
      if (activeLocomotionState === collisionClip?.stateName) activeLocomotionState = null;
      const actualSpeed = Math.hypot(velocityX, velocityZ);
      const moving = actualSpeed > MOVEMENT_ANIMATION_THRESHOLD;
      if (!moving) {
        setLocomotionAnimation(idleClip);
        movementState!.textContent = 'STANDING';
      } else if (sprinting) {
        setLocomotionAnimation(sprintClip);
        movementState!.textContent = 'SPRINTING';
      } else {
        setLocomotionAnimation(walkClip);
        movementState!.textContent = 'WALKING';
      }
    }
    movementState!.dataset.state = movementState!.textContent.toLowerCase();
    updateCamera(dt);
  }

  // Start with the real idle animation.
  setLocomotionAnimation(idleClip);

  stick.addEventListener('pointerdown', onStickDown);
  stick.addEventListener('pointermove', onStickMove);
  stick.addEventListener('pointerup', onStickUp);
  stick.addEventListener('pointercancel', onStickUp);
  jumpButton.addEventListener('pointerdown', onJumpDown);

  sprintButton.addEventListener(
    'click',
    onSprintClick
  );

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', clearKeyboard);

  canvas.addEventListener(
    'pointerdown',
    onCameraPointerDown
  );

  canvas.addEventListener(
    'pointermove',
    onCameraPointerMove
  );

  canvas.addEventListener(
    'pointerup',
    onCameraPointerUp
  );

  canvas.addEventListener(
    'pointercancel',
    onCameraPointerUp
  );

  canvas.addEventListener(
    'wheel',
    onWheel,
    { passive: false }
  );

  updateCamera(1);

  return {
    update,

    destroy(): void {
      stick.removeEventListener(
        'pointerdown',
        onStickDown
      );

      stick.removeEventListener(
        'pointermove',
        onStickMove
      );

      stick.removeEventListener(
        'pointerup',
        onStickUp
      );

      stick.removeEventListener(
        'pointercancel',
        onStickUp
      );
      jumpButton.removeEventListener('pointerdown', onJumpDown);

      sprintButton.removeEventListener(
        'click',
        onSprintClick
      );

      window.removeEventListener(
        'keydown',
        onKeyDown
      );

      window.removeEventListener(
        'keyup',
        onKeyUp
      );

      window.removeEventListener(
        'blur',
        clearKeyboard
      );

      canvas.removeEventListener(
        'pointerdown',
        onCameraPointerDown
      );

      canvas.removeEventListener(
        'pointermove',
        onCameraPointerMove
      );

      canvas.removeEventListener(
        'pointerup',
        onCameraPointerUp
      );

      canvas.removeEventListener(
        'pointercancel',
        onCameraPointerUp
      );

      canvas.removeEventListener(
        'wheel',
        onWheel
      );
    }
  };
}
