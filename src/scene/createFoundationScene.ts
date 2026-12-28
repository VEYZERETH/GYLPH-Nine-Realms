
import {
  AppBase,
  Color,
  Entity,
  StandardMaterial
} from 'playcanvas';

export function createFoundationScene(
  app: AppBase
): Entity {
  // Scene lighting
  app.scene.ambientLight = new Color(
    0.24,
    0.26,
    0.32
  );

  // Third-person inspection camera
  const camera = new Entity('Character Inspection Camera');

  camera.addComponent('camera', {
    clearColor: new Color(0.035, 0.055, 0.085),
    fov: 42,
    nearClip: 0.05,
    farClip: 100
  });

  camera.setPosition(3.6, 2.3, 5.2);
  camera.lookAt(0, 1.05, 0);

  app.root.addChild(camera);

  // Main directional light
  const keyLight = new Entity('Character Key Light');

  keyLight.addComponent('light', {
    type: 'directional',
    color: new Color(1, 0.92, 0.8),
    intensity: 1.45,
    castShadows: false
  });

  keyLight.setEulerAngles(42, 28, 0);

  app.root.addChild(keyLight);

  // Secondary fill light
  const fillLight = new Entity('Character Fill Light');

  fillLight.addComponent('light', {
    type: 'directional',
    color: new Color(0.55, 0.68, 1),
    intensity: 0.55,
    castShadows: false
  });

  fillLight.setEulerAngles(155, -35, 0);

  app.root.addChild(fillLight);

  // Neutral inspection floor
  const floorMaterial = new StandardMaterial();

  floorMaterial.diffuse = new Color(
    0.075,
    0.105,
    0.15
  );

  floorMaterial.metalness = 0.08;
  floorMaterial.gloss = 0.3;
  floorMaterial.update();

  const floor = new Entity('Character Inspection Floor');

  floor.addComponent('render', {
    type: 'plane',
    material: floorMaterial
  });

  floor.setLocalScale(12, 1, 12);
  floor.setPosition(0, -0.025, 0);

  app.root.addChild(floor);
}
