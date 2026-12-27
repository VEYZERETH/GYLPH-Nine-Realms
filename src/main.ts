
import {
  AppBase,
  AppOptions,
  CameraComponentSystem,
  createGraphicsDevice,
  DEVICETYPE_WEBGL2,
  FILLMODE_FILL_WINDOW,
  LightComponentSystem,
  RenderComponentSystem,
  RESOLUTION_AUTO
} from 'playcanvas';

import { createFoundationScene } from './scene/createFoundationScene';
import './styles.css';

const ENGINE_VERSION = '2.25.0';
const MAX_PIXEL_RATIO = 1.5;

const canvas = document.querySelector<HTMLCanvasElement>('#application');
const engineStatus = document.querySelector<HTMLElement>('#engine-status');
const rendererValue = document.querySelector<HTMLElement>('#renderer-value');
const fpsValue = document.querySelector<HTMLElement>('#fps-value');
const canvasValue = document.querySelector<HTMLElement>('#canvas-value');
const dprValue = document.querySelector<HTMLElement>('#dpr-value');
const sceneValue = document.querySelector<HTMLElement>('#scene-value');
const bootError = document.querySelector<HTMLElement>('#boot-error');

function requireElement<T extends HTMLElement>(
  value: T | null,
  name: string
): T {
  if (!value) {
    throw new Error(`Missing required page element: ${name}`);
  }

  return value;
}

function showBootError(error: unknown): void {
  const message =
    error instanceof Error ? error.message : String(error);

  console.error('[GYLPH foundation] Startup failed:', error);

  if (engineStatus) {
    engineStatus.textContent = 'Engine startup failed';
  }

  if (bootError) {
    bootError.hidden = false;
    bootError.textContent =
      `GYLPH could not start the 3D engine. ${message}`;
  }

  if (sceneValue) {
    sceneValue.textContent = 'Failed';
  }
}

async function startFoundation(): Promise<void> {
  const targetCanvas = requireElement(canvas, '#application');
  const status = requireElement(engineStatus, '#engine-status');
  const renderer = requireElement(rendererValue, '#renderer-value');
  const fps = requireElement(fpsValue, '#fps-value');
  const canvasSize = requireElement(canvasValue, '#canvas-value');
  const pixelRatio = requireElement(dprValue, '#dpr-value');
  const scene = requireElement(sceneValue, '#scene-value');

  status.textContent = 'Creating WebGL 2 graphics device…';

  // WebGL 2 is the initial compatibility baseline.
  // WebGPU can be evaluated separately after the first
  // stable mobile build; it is not required here.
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
    LightComponentSystem
  ];

  const app = new AppBase(targetCanvas);

  app.init(options);

  app.setCanvasFillMode(FILLMODE_FILL_WINDOW);
  app.setCanvasResolution(RESOLUTION_AUTO);

  const { animatedMarker } = createFoundationScene(app);

  let elapsed = 0;
  let frameCount = 0;

  app.on('update', (dt: number) => {
    animatedMarker.rotate(12 * dt, 24 * dt, 0);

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

  const updateDiagnostics = (): void => {
    canvasSize.textContent =
      `${targetCanvas.width} × ${targetCanvas.height}`;

    pixelRatio.textContent =
      (window.devicePixelRatio || 1).toFixed(2);

    renderer.textContent =
      device.deviceType.toUpperCase();
  };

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
    `PlayCanvas ${ENGINE_VERSION} initialised successfully.`;

  scene.textContent = 'Running';
}

void startFoundation().catch(showBootError);
