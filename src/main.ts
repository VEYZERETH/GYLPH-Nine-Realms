import {
  AppBase,
  AppOptions,
  CameraComponentSystem,
  ContainerHandler,
  createGraphicsDevice,
  DEVICETYPE_WEBGL2,
  FILLMODE_FILL_WINDOW,
  LightComponentSystem,
  RenderComponentSystem,
  RESOLUTION_AUTO,
  TextureHandler
} from 'playcanvas';

import { loadCharacter } from './character/loadCharacter';
import type { SkeletonInspection } from './character/inspectSkeleton';
import { createFoundationScene } from './scene/createFoundationScene';
import './styles.css';

const ENGINE_VERSION = '2.25.0';
const MAX_PIXEL_RATIO = 1.5;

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

function showBootError(error: unknown): void {
  const message =
    error instanceof Error ? error.message : String(error);

  console.error('[GYLPH character foundation]', error);

  if (engineStatus) {
    engineStatus.textContent = 'Character startup failed';
  }

  if (bootError) {
    bootError.hidden = false;
    bootError.textContent =
      `GYLPH could not load the v6 character. ${message}`;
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

  status.textContent = 'Creating WebGL 2 graphics device…';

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

  // Register only the systems and asset handlers
  // required by the current character inspection stage.
  const options = new AppOptions();

  options.graphicsDevice = device;

  options.componentSystems = [
    RenderComponentSystem,
    CameraComponentSystem,
    LightComponentSystem
  ];

  options.resourceHandlers = [
    TextureHandler,
    ContainerHandler
  ];

  const app = new AppBase(targetCanvas);

  app.init(options);

  app.setCanvasFillMode(FILLMODE_FILL_WINDOW);
  app.setCanvasResolution(RESOLUTION_AUTO);

  // Create the character inspection environment.
  // The previous rotating diagnostic cube is removed.
  createFoundationScene(app);

  const updateDiagnostics = (): void => {
    engine.textContent = `PlayCanvas ${ENGINE_VERSION}`;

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
    'Loading approved GYLPH v6 character asset…';

  scene.textContent = 'Loading character';

  // Load and inspect the approved v6 GLB.
  // Embedded animation clips are not assigned or played.
  const loadedCharacter = await loadCharacter(app);

  const metrics = loadedCharacter.metrics;
  const skeletonInspection =
    loadedCharacter.skeletonInspection;

  // Populate the visible skeleton inspection report.
  renderSkeletonReport(
    skeletonInspection,
    reportSummary,
    reportList
  );

  // Print the complete skeleton report to the browser console too.
  console.group('[GYLPH] Skeleton inspection');

  console.info(
    'Skeleton summary:',
    {
      boneCount: skeletonInspection.boneCount,
      uniqueBoneCount: skeletonInspection.uniqueBoneCount
    }
  );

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

  console.info(
    '[GYLPH] Character inspection complete',
    metrics,
    loadedCharacter.referenceClips
  );

  status.textContent =
    `V6 character loaded · ${metrics.boneCount} bones · ` +
    `${metrics.referenceClipCount} reference clips`;

  scene.textContent = 'Character loaded';
  fps.textContent = 'Measuring…';

  console.info(
    '[GYLPH] Original embedded animations retained as reference data only.'
  );
}

void startFoundation().catch(showBootError);
