import { Entity } from 'playcanvas';

interface PlayerControllerOptions {
  player: Entity;
  camera: Entity;
  canvas: HTMLCanvasElement;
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

export function createPlayerController({
  player,
  camera,
  canvas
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

  const movementState = document.querySelector<HTMLElement>(
    '#movement-state'
  );

  if (!stick || !knob || !sprintButton || !movementState) {
    throw new Error(
      'Player movement controls are missing from index.html.'
    );
  }

  const WALK_SPEED = 2.2;
  const SPRINT_SPEED = 4.4;

  const ACCELERATION = 11;
  const DECELERATION = 15;
  const TURN_SPEED = 12;

  // Temporary test floor movement bounds.
  const GROUND_LIMIT = 5.2;

  // Camera limits.
  const MIN_CAMERA_DISTANCE = 2.8;
  const MAX_CAMERA_DISTANCE = 8.5;

  // PlayCanvas faces forward along negative Z.
  // PI places the camera behind the player at positive Z.
  let cameraYaw = Math.PI;
  let cameraPitch = 0.24;
  let cameraDistance = 4.6;

  let velocityX = 0;
  let velocityZ = 0;
  let playerYaw = 0;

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

  function onKeyDown(event: KeyboardEvent): void {
    const target = event.target;

    if (
      target instanceof HTMLElement &&
      target.closest('input, select, textarea')
    ) {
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

  function onCameraPointerDown(
    event: PointerEvent
  ): void {
    if (event.button !== 0) {
      return;
    }

    const rect = canvas.getBoundingClientRect();

    // Left screen area is reserved for the joystick.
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

    // One finger: camera rotation.
    if (cameraPointers.size === 1) {
      cameraYaw -= dx * 0.006;

      cameraPitch = clamp(
        cameraPitch + dy * 0.004,
        0.12,
        0.75
      );

      return;
    }

    // Two fingers: camera zoom.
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
    const targetY = position.y + 1.2;
    const targetZ = position.z;

    const horizontalDistance =
      Math.cos(cameraPitch) * cameraDistance;

    const desiredX =
      targetX - Math.sin(cameraYaw) * horizontalDistance;

    const desiredY =
      targetY + Math.sin(cameraPitch) * cameraDistance;

    const desiredZ =
      targetZ - Math.cos(cameraYaw) * horizontalDistance;

    const current = camera.getPosition();

    const alpha = smoothFactor(9, dt);

    camera.setPosition(
      current.x + (desiredX - current.x) * alpha,
      current.y + (desiredY - current.y) * alpha,
      current.z + (desiredZ - current.z) * alpha
    );

    camera.lookAt(targetX, targetY, targetZ);
  }

  function update(dt: number): void {
    dt = Math.min(dt, 0.05);

    const input = getMovementInput();

    // Camera-relative movement.
    // Camera right and forward vectors are calculated
    // using the camera's current orbit angle.
    const sinYaw = Math.sin(cameraYaw);
    const cosYaw = Math.cos(cameraYaw);

    let directionX =
      -input.x * cosYaw +
      input.z * sinYaw;

    let directionZ =
      input.x * sinYaw +
      input.z * cosYaw;

    const directionLength = Math.hypot(
      directionX,
      directionZ
    );

    if (directionLength > 1) {
      directionX /= directionLength;
      directionZ /= directionLength;
    }

    const moving = directionLength > 0.05;

    const sprinting =
      sprintToggled ||
      keys.has('ShiftLeft') ||
      keys.has('ShiftRight');

    const speed = sprinting
      ? SPRINT_SPEED
      : WALK_SPEED;

    const targetVelocityX = moving
      ? directionX * speed
      : 0;

    const targetVelocityZ = moving
      ? directionZ * speed
      : 0;

    const acceleration = moving
      ? ACCELERATION
      : DECELERATION;

    const velocityAlpha = smoothFactor(
      acceleration,
      dt
    );

    velocityX +=
      (targetVelocityX - velocityX) * velocityAlpha;

    velocityZ +=
      (targetVelocityZ - velocityZ) * velocityAlpha;

    const position = player.getPosition();

    let nextX = position.x + velocityX * dt;
    let nextZ = position.z + velocityZ * dt;

    // Temporary boundaries for the test floor.
    if (
      nextX < -GROUND_LIMIT ||
      nextX > GROUND_LIMIT
    ) {
      velocityX = 0;
      nextX = clamp(
        nextX,
        -GROUND_LIMIT,
        GROUND_LIMIT
      );
    }

    if (
      nextZ < -GROUND_LIMIT ||
      nextZ > GROUND_LIMIT
    ) {
      velocityZ = 0;
      nextZ = clamp(
        nextZ,
        -GROUND_LIMIT,
        GROUND_LIMIT
      );
    }

    player.setPosition(
      nextX,
      position.y,
      nextZ
    );

    // Rotate the player toward the actual movement direction.
    // PlayCanvas character forward is negative Z.
    if (moving) {
      const targetYaw =
        Math.atan2(-directionX, -directionZ) *
        (180 / Math.PI);

      const difference =
        ((targetYaw - playerYaw + 540) % 360) - 180;

      playerYaw += difference * smoothFactor(
        TURN_SPEED,
        dt
      );

      player.setEulerAngles(
        0,
        playerYaw,
        0
      );
    }

    movementState!.textContent = !moving
      ? 'STANDING'
      : sprinting
        ? 'SPRINTING'
        : 'WALKING';

    updateCamera(dt);
  }

  stick.addEventListener('pointerdown', onStickDown);
  stick.addEventListener('pointermove', onStickMove);
  stick.addEventListener('pointerup', onStickUp);
  stick.addEventListener('pointercancel', onStickUp);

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
