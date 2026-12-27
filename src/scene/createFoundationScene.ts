
import {
  AppBase,
  Color,
  Entity,
  StandardMaterial
} from 'playcanvas';

export interface FoundationScene {
  animatedMarker: Entity;
}

/**
 * Creates a deliberately tiny diagnostic scene.
 * This is not the Realm I map or a gameplay level.
 */
export function createFoundationScene(
  app: AppBase
): FoundationScene {
  app.scene.ambientLight = new Color(0.19, 0.22, 0.28);

  // Camera
  const camera = new Entity('Foundation Camera');

  camera.addComponent('camera', {
    clearColor: new Color(0.035, 0.055, 0.085),
    fov: 55,
    nearClip: 0.1,
    farClip: 100
  });

  camera.setPosition(3.7, 3.2, 6.8);
  camera.lookAt(0, 0.65, 0);

  app.root.addChild(camera);

  // Directional lighting
  const keyLight = new Entity('Foundation Key Light');

  keyLight.addComponent('light', {
    type: 'directional',
    color: new Color(1, 0.91, 0.76),
    intensity: 1.25,
    castShadows: false
  });

  keyLight.setEulerAngles(42, 28, 0);

  app.root.addChild(keyLight);

  // Diagnostic floor
  const floorMaterial = new StandardMaterial();

  floorMaterial.diffuse = new Color(0.075, 0.105, 0.15);
  floorMaterial.metalness = 0.12;
  floorMaterial.gloss = 0.28;
  floorMaterial.update();

  const floor = new Entity('Diagnostic Floor');

  floor.addComponent('render', {
    type: 'plane',
    material: floorMaterial
  });

  floor.setLocalScale(12, 1, 12);
  floor.setPosition(0, -0.04, 0);

  app.root.addChild(floor);

  // Animated diagnostic marker
  const markerMaterial = new StandardMaterial();

  markerMaterial.diffuse = new Color(0.78, 0.56, 0.25);
  markerMaterial.metalness = 0.28;
  markerMaterial.gloss = 0.52;
  markerMaterial.update();

  const animatedMarker = new Entity(
    'Engine Diagnostic Marker'
  );

  animatedMarker.addComponent('render', {
    type: 'box',
    material: markerMaterial
  });

  animatedMarker.setPosition(0, 0.72, 0);
  animatedMarker.setLocalScale(1.15, 1.15, 1.15);

  app.root.addChild(animatedMarker);

  return { animatedMarker };
}
