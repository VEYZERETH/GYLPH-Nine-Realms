import {
  AnimComponentSystem,
  AppBase,
  AppOptions,
  CameraComponentSystem,
  ContainerHandler,
  createGraphicsDevice,
  DEVICETYPE_WEBGL2,
  Entity,
  FILLMODE_FILL_WINDOW,
  LightComponentSystem,
  RenderComponentSystem,
  RESOLUTION_AUTO,
  TextureHandler
} from 'playcanvas';

import {
  loadCharacter
} from './character/loadCharacter';

import type {
  LoadedCharacter
} from './character/loadCharacter';

import type {
  SkeletonInspection
} from './character/inspectSkeleton';

import {
  createFoundationScene
} from './scene/createFoundationScene';

import {
  createPlayerController
} from './player/createPlayerController';

import { createCombatEffects } from './fx/createCombatEffects';
import { inspectCoreRig } from './character/characterProfiles';

import './styles.css';

const ENGINE_VERSION = '2.25.0';
const MAX_PIXEL_RATIO = 1.5;
const REFERENCE_TRANSITION_SECONDS = 0.35;

const canvas = document.querySelector<HTMLCanvasElement>(
  '#application'
);

const engineStatus = document.querySelector<HTMLElement>(
  '#engine-status'
);

const engineValue = document.querySelector<HTMLElement>(
  '#engine-value'
);

const rendererValue = document.querySelector<HTMLElement>(
  '#renderer-value'
);

const fpsValue = document.querySelector<HTMLElement>(
  '#fps-value'
);

const canvasValue = document.querySelector<HTMLElement>(
  '#canvas-value'
);

const dprValue = document.querySelector<HTMLElement>(
  '#dpr-value'
);

const sceneValue = document.querySelector<HTMLElement>(
  '#scene-value'
);

const skeletonSummary = document.querySelector<HTMLElement>(
  '#skeleton-summary'
);

const skeletonBoneList = document.querySelector<HTMLOListElement>(
  '#skeleton-bone-list'
);

const referenceClipSelect = document.querySelector<HTMLSelectElement>(
  '#reference-clip-select'
);

const referencePlayButton = document.querySelector<HTMLButtonElement>(
  '#reference-play-button'
);

const referencePauseButton = document.querySelector<HTMLButtonElement>(
  '#reference-pause-button'
);

const referenceClipSummary = document.querySelector<HTMLElement>(
  '#reference-clip-summary'
);

const referenceClipStatus = document.querySelector<HTMLElement>(
  '#reference-clip-status'
);

const bootError = document.querySelector<HTMLElement>(
  '#boot-error'
);

function requireElement<T extends HTMLElement>(
  value: T | null,
  name: string
): T {
  if (!value) {
    throw new Error(`Missing required page element: ${name}`);
  }

  return value;
}

function formatVector(
  value: { x: number; y: number; z: number }
): string {
  return (
    `(${value.x.toFixed(3)}, ` +
    `${value.y.toFixed(3)}, ` +
    `${value.z.toFixed(3)})`
  );
}

function renderSkeletonReport(
  inspection: SkeletonInspection,
  summary: HTMLElement,
  list: HTMLOListElement
): void {
  summary.textContent =
    `${inspection.uniqueBoneCount} unique bones · ` +
    `${inspection.boneCount} total`;

  const entries = inspection.bones.map((bone) => {
    const item = document.createElement('li');
    item.className = 'bone-entry';

    const heading = document.createElement('div');
    heading.className = 'bone-row-top';

    const index = document.createElement('span');
    index.className = 'bone-index';
    index.textContent = String(bone.index).padStart(2, '0');

    const name = document.createElement('strong');
    name.className = 'bone-name';
    name.textContent = bone.name;

    const depth = document.createElement('span');
    depth.className = 'bone-depth';
    depth.textContent = `DEPTH ${bone.depth}`;

    heading.append(index, name, depth);

    const parent = document.createElement('div');
    parent.className = 'bone-row-meta';
    parent.textContent =
      `Parent: ${bone.parentName ?? 'None'}`;

    const localPosition = document.createElement('div');
    localPosition.className = 'bone-row-meta';
    localPosition.textContent =
      `Local position: ${formatVector(bone.localPosition)}`;

    const worldPosition = document.createElement('div');
    worldPosition.className = 'bone-row-meta';
    worldPosition.textContent =
      `World position: ${formatVector(bone.worldPosition)}`;

    const localRotation = document.createElement('div');
    localRotation.className = 'bone-row-meta';
    localRotation.textContent =
      `Local rotation: ${formatVector(bone.localRotation)}°`;

    item.append(
      heading,
      parent,
      localPosition,
      worldPosition,
      localRotation
    );

    return item;
  });

  list.replaceChildren(...entries);
}

function setupReferenceClipPlayer(
  character: LoadedCharacter,
  select: HTMLSelectElement,
  playButton: HTMLButtonElement,
  pauseButton: HTMLButtonElement,
  summary: HTMLElement,
  status: HTMLElement
): void {
  const clips = character.referenceClips;

  select.replaceChildren();

  const animation = character.entity.anim;
  const layer = animation?.baseLayer;

  if (!animation || !layer) {
    throw new Error(
      'The reference animation component is unavailable.'
    );
  }

  if (clips.length === 0) {
    const option = document.createElement('option');
    option.value = '';
    option.textContent = 'No reference clips found';

    select.append(option);
    select.disabled = true;

    playButton.disabled = true;
    pauseButton.disabled = true;

    summary.textContent = 'No clips available';
    status.textContent =
      'No embedded animation tracks were found.';

    return;
  }

  for (const clip of clips) {
    const option = document.createElement('option');

    option.value = clip.stateName;

    option.textContent =
      `${clip.displayName} · ${clip.durationSeconds.toFixed(2)}s`;

    select.append(option);
  }

  select.disabled = false;
  playButton.disabled = false;
  pauseButton.disabled = true;

  summary.textContent =
    `${clips.length} references · paused`;

  status.textContent =
    'Choose a reference clip to preview it.';

  let activeStateName: string | null = null;

  playButton.addEventListener('click', () => {
    const selected = clips.find(
      (clip) => clip.stateName === select.value
    );

    if (!selected) {
      status.textContent = 'Select a valid reference clip.';
      return;
    }

    const currentAnimation = character.entity.anim;
    const currentLayer = currentAnimation?.baseLayer;

    if (!currentAnimation || !currentLayer) {
      status.textContent =
        'The animation component is unavailable.';

      return;
    }

    currentAnimation.playing = true;

    if (
      activeStateName === null ||
      activeStateName === selected.stateName
    ) {
      currentLayer.play(selected.stateName);
    } else {
      currentLayer.transition(
        selected.stateName,
        REFERENCE_TRANSITION_SECONDS
      );
    }

    activeStateName = selected.stateName;
    pauseButton.disabled = false;

    summary.textContent =
      `${clips.length} references · playing`;

    status.textContent =
      `Previewing: ${selected.displayName}`;
  });

  pauseButton.addEventListener('click', () => {
    const currentAnimation = character.entity.anim;

    if (!currentAnimation) {
      return;
    }

    currentAnimation.playing = false;
    pauseButton.disabled = true;

    summary.textContent =
      `${clips.length} references · paused`;

    const activeClip = clips.find(
      (clip) => clip.stateName === activeStateName
    );

    status.textContent = activeClip
      ? `Paused: ${activeClip.displayName}`
      : 'Animation preview paused.';
  });
}

function showBootError(error: unknown): void {
  const message =
    error instanceof Error ? error.message : String(error);

  console.error('[GYLPH Stage 2]', error);

  if (engineStatus) {
    engineStatus.textContent = 'Startup failed';
  }

  if (bootError) {
    bootError.hidden = false;
    bootError.textContent =
      `GYLPH could not start. ${message}`;
  }

  if (sceneValue) {
    sceneValue.textContent = 'Failed';
  }
}

async function startFoundation(): Promise<void> {
  const targetCanvas = requireElement(
    canvas,
    '#application'
  );

  const status = requireElement(
    engineStatus,
    '#engine-status'
  );

  const engine = requireElement(
    engineValue,
    '#engine-value'
  );

  const renderer = requireElement(
    rendererValue,
    '#renderer-value'
  );

  const fps = requireElement(
    fpsValue,
    '#fps-value'
  );

  const canvasSize = requireElement(
    canvasValue,
    '#canvas-value'
  );

  const pixelRatio = requireElement(
    dprValue,
    '#dpr-value'
  );

  const scene = requireElement(
    sceneValue,
    '#scene-value'
  );

  const reportSummary = requireElement(
    skeletonSummary,
    '#skeleton-summary'
  );

  const reportList = requireElement(
    skeletonBoneList,
    '#skeleton-bone-list'
  );

  const clipSelect = requireElement(
    referenceClipSelect,
    '#reference-clip-select'
  );

  const clipPlayButton = requireElement(
    referencePlayButton,
    '#reference-play-button'
  );

  const clipPauseButton = requireElement(
    referencePauseButton,
    '#reference-pause-button'
  );

  const clipSummary = requireElement(
    referenceClipSummary,
    '#reference-clip-summary'
  );

  const clipStatus = requireElement(
    referenceClipStatus,
    '#reference-clip-status'
  );

  status.textContent =
    'Creating WebGL 2 graphics device…';

  const device = await createGraphicsDevice(targetCanvas, {
    deviceTypes: [DEVICETYPE_WEBGL2],
    antialias: false,
    powerPreference: 'high-performance',
    depth: true,
    stencil: false
  });

  device.maxPixelRatio = Math.min(
    window.devicePixelRatio || 1,
    MAX_PIXEL_RATIO
  );

  const options = new AppOptions();

  options.graphicsDevice = device;

  options.componentSystems = [
    RenderComponentSystem,
    CameraComponentSystem,
    LightComponentSystem,
    AnimComponentSystem
  ];

  options.resourceHandlers = [
    TextureHandler,
    ContainerHandler
  ];

  const app = new AppBase(targetCanvas);

  app.init(options);

  app.setCanvasFillMode(FILLMODE_FILL_WINDOW);
  app.setCanvasResolution(RESOLUTION_AUTO);

  // Create the test environment and receive its camera.
  const foundationCamera = createFoundationScene(app);

  // Player root controls the complete character.
  const playerRoot = new Entity('Player Root');

  app.root.addChild(playerRoot);
  const combatEffects = createCombatEffects(app);

  let playerController: ReturnType<
    typeof createPlayerController
  > | null = null;

  const updateDiagnostics = (): void => {
    engine.textContent =
      `PlayCanvas ${ENGINE_VERSION}`;

    renderer.textContent =
      device.deviceType.toUpperCase();

    canvasSize.textContent =
      `${targetCanvas.width} × ${targetCanvas.height}`;

    pixelRatio.textContent =
      (window.devicePixelRatio || 1).toFixed(2);
  };

  let elapsed = 0;
  let frameCount = 0;

  app.on('update', (dt: number) => {
    // Update player movement every frame.
    playerController?.update(dt);
    combatEffects.update(dt);

    // Display average FPS.
    elapsed += dt;
    frameCount += 1;

    if (elapsed >= 0.5) {
      fps.textContent = String(
        Math.round(frameCount / elapsed)
      );

      elapsed = 0;
      frameCount = 0;
    }
  });

  window.addEventListener(
    'resize',
    () => {
      app.resizeCanvas();
      updateDiagnostics();
    },
    { passive: true }
  );

  app.start();
  updateDiagnostics();

  status.textContent =
    'Loading GYLPH v6 character…';

  scene.textContent = 'Loading character';

  // Load the character under the player root.
  const loadedCharacter = await loadCharacter(
    app,
    playerRoot
  );

  const metrics = loadedCharacter.metrics;

  const skeletonInspection =
    loadedCharacter.skeletonInspection;
  const coreRigCompatibility = inspectCoreRig(
    skeletonInspection.bones.map((bone) => bone.name)
  );

  renderSkeletonReport(
    skeletonInspection,
    reportSummary,
    reportList
  );
  reportSummary.textContent += coreRigCompatibility.compatible
    ? ' · GYLPH core compatible'
    : ` · missing ${coreRigCompatibility.missing.length} core bones`;

  setupReferenceClipPlayer(
    loadedCharacter,
    clipSelect,
    clipPlayButton,
    clipPauseButton,
    clipSummary,
    clipStatus
  );

  // Activate player movement and camera controls.
  playerController = createPlayerController({
  player: playerRoot,
  character: loadedCharacter.entity,
  camera: foundationCamera,
  canvas: targetCanvas,
  referenceClips: loadedCharacter.referenceClips,
  runtime: loadedCharacter.runtime
});

  // These developer-only buttons preview lightweight effects without adding
  // damage, hit detection, networking or permanent combat bindings.
  const effectButtons: Array<[string, 'bladeSlash' | 'impactBurst' | 'groundSlam']> = [
    ['#fx-slash-button', 'bladeSlash'],
    ['#fx-burst-button', 'impactBurst'],
    ['#fx-slam-button', 'groundSlam']
  ];
  for (const [selector, kind] of effectButtons) {
    const button = document.querySelector<HTMLButtonElement>(selector);
    button?.addEventListener('click', () => combatEffects.trigger(kind, playerRoot));
  }

  console.group('[GYLPH] Character foundation');

  console.info('Character metrics:', metrics);
  console.info('GYLPH core rig compatibility:', coreRigCompatibility);
  console.info('Available equipment sockets:', [...loadedCharacter.sockets.keys()]);

  console.table(
    skeletonInspection.bones.map((bone) => ({
      index: bone.index,
      name: bone.name,
      parent: bone.parentName,
      depth: bone.depth,
      localPosition: formatVector(bone.localPosition),
      worldPosition: formatVector(bone.worldPosition),
      localRotation: formatVector(bone.localRotation)
    }))
  );

  console.groupEnd();

  status.textContent =
    'Character ready · use joystick or WASD to move';

  scene.textContent = 'Movement test ready';

  console.info(
    '[GYLPH] Stage 2 movement test started.'
  );
}

void startFoundation().catch(showBootError);
