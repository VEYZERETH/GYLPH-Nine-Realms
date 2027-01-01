import {
  AppBase,
  Color,
  Entity,
  StandardMaterial
} from 'playcanvas';

import {
  STAGE2_COLLIDERS,
  STAGE2_GROUND_Y
} from '../player/kinematicCollision';

function createMaterial(color: Color, metalness = 0.04, gloss = 0.28): StandardMaterial {
  const material = new StandardMaterial();
  material.diffuse = color;
  material.metalness = metalness;
  material.gloss = gloss;
  material.update();
  return material;
}

function addTrainingBlock(
  app: AppBase,
  collider: (typeof STAGE2_COLLIDERS)[number],
  material: StandardMaterial
): void {
  const block = new Entity(collider.id);
  block.addComponent('render', { type: 'box', material });
  block.setLocalScale(
    collider.maxX - collider.minX,
    collider.maxY - collider.minY,
    collider.maxZ - collider.minZ
  );
  block.setPosition(
    (collider.minX + collider.maxX) / 2,
    (collider.minY + collider.maxY) / 2,
    (collider.minZ + collider.maxZ) / 2
  );
  app.root.addChild(block);
}

export function createFoundationScene(
  app: AppBase
): Entity {
  app.scene.ambientLight = new Color(
    0.24,
    0.26,
    0.32
  );

  // Main third-person camera.
  const camera = new Entity('Player Camera');

  camera.addComponent('camera', {
    clearColor: new Color(0.035, 0.055, 0.085),
    fov: 55,
    nearClip: 0.05,
    farClip: 100
  });

  camera.setPosition(0, 2.8, -4.6);
  camera.lookAt(0, 1.2, 0);

  app.root.addChild(camera);

  // Main directional light.
  const keyLight = new Entity('Character Key Light');

  keyLight.addComponent('light', {
    type: 'directional',
    color: new Color(1, 0.92, 0.8),
    intensity: 1.45,
    castShadows: false
  });

  keyLight.setEulerAngles(42, 28, 0);
  app.root.addChild(keyLight);

  // Secondary fill light.
  const fillLight = new Entity('Character Fill Light');

  fillLight.addComponent('light', {
    type: 'directional',
    color: new Color(0.55, 0.68, 1),
    intensity: 0.55,
    castShadows: false
  });

  fillLight.setEulerAngles(155, -35, 0);
  app.root.addChild(fillLight);

  // Temporary movement test floor.
  const floorMaterial = new StandardMaterial();

  floorMaterial.diffuse = new Color(
    0.075,
    0.105,
    0.15
  );

  floorMaterial.metalness = 0.08;
  floorMaterial.gloss = 0.3;
  floorMaterial.update();

  const floor = new Entity('Player Test Floor');

  floor.addComponent('render', {
    type: 'plane',
    material: floorMaterial
  });

  floor.setLocalScale(12, 1, 12);
  floor.setPosition(0, STAGE2_GROUND_Y - 0.025, 0);
  app.root.addChild(floor);

  // Temporary visible geometry mirrors the controller's collision data.
  addTrainingBlock(
    app,
    STAGE2_COLLIDERS[0],
    createMaterial(new Color(0.34, 0.24, 0.16), 0.02, 0.2)
  );
  addTrainingBlock(
    app,
    STAGE2_COLLIDERS[1],
    createMaterial(new Color(0.18, 0.28, 0.37), 0.06, 0.24)
  );

  return camera;
}
