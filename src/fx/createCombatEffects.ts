import { AppBase, Color, Entity, StandardMaterial } from 'playcanvas';

export type CombatEffectKind = 'bladeSlash' | 'impactBurst' | 'groundSlam';

interface EffectPart {
  entity: Entity;
  start: { x: number; y: number; z: number };
  velocity: { x: number; y: number; z: number };
  spin: number;
  baseScale: { x: number; y: number; z: number };
}

interface EffectInstance {
  root: Entity;
  kind: CombatEffectKind;
  age: number;
  duration: number;
  parts: EffectPart[];
}

function material(color: Color): StandardMaterial {
  const result = new StandardMaterial();
  result.diffuse = color;
  result.emissive = new Color(color.r * 0.42, color.g * 0.42, color.b * 0.42);
  result.metalness = 0.08;
  result.gloss = 0.9;
  result.update();
  return result;
}

/**
 * Lightweight procedural combat VFX preview. Uses a capped number of
 * primitive meshes instead of a GPU particle system, so it is suitable for
 * low-cost mobile prototype effects.
 */
export function createCombatEffects(app: AppBase) {
  const red = material(new Color(0.95, 0.055, 0.16));
  const violet = material(new Color(0.48, 0.12, 0.92));
  const pink = material(new Color(0.95, 0.2, 0.48));
  const white = material(new Color(0.85, 0.92, 1));

  let active: EffectInstance[] = [];

  function addPart(
    root: Entity,
    type: 'box' | 'sphere' | 'cylinder' | 'cone',
    name: string,
    scale: { x: number; y: number; z: number },
    position: { x: number; y: number; z: number },
    rotation: { x: number; y: number; z: number },
    mat: StandardMaterial,
    velocity = { x: 0, y: 0, z: 0 },
    spin = 0
  ): EffectPart {
    const entity = new Entity(name);
    entity.addComponent('render', { type, material: mat });
    entity.setLocalScale(scale.x, scale.y, scale.z);
    entity.setLocalPosition(position.x, position.y, position.z);
    entity.setLocalEulerAngles(rotation.x, rotation.y, rotation.z);
    root.addChild(entity);
    return {
      entity,
      start: { ...position },
      velocity: { ...velocity },
      spin,
      baseScale: { ...scale }
    };
  }

  function trigger(kind: CombatEffectKind, player: Entity): void {
    const playerPosition = player.getPosition();
    const playerRotation = player.getEulerAngles();
    const yaw = playerRotation.y * Math.PI / 180;
    const root = new Entity(`FX_${kind}`);
    app.root.addChild(root);

    if (kind === 'bladeSlash') {
      root.setPosition(
        playerPosition.x + Math.sin(yaw) * 0.72,
        playerPosition.y + 1.12,
        playerPosition.z + Math.cos(yaw) * 0.72
      );
      root.setEulerAngles(0, playerRotation.y, 0);
      for (let i = 0; i < 5; i++) {
        const t = i / 4;
        addPart(
          root,
          'box',
          `SlashBlade_${i + 1}`,
          { x: 0.46 - t * 0.12, y: 0.035, z: 0.075 },
          { x: (t - 0.5) * 0.78, y: Math.sin(t * Math.PI) * 0.17, z: 0 },
          { x: 0, y: 0, z: (t - 0.5) * 0.8 },
          i % 2 ? violet : red,
          { x: (t - 0.5) * 0.3, y: 0.04 + t * 0.05, z: 0 },
          (t - 0.5) * 2.2
        );
      }
      addPart(root, 'sphere', 'SlashCore', { x: 0.12, y: 0.12, z: 0.12 }, { x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 0 }, white);
    } else if (kind === 'impactBurst') {
      root.setPosition(playerPosition.x, playerPosition.y + 0.95, playerPosition.z);
      addPart(root, 'sphere', 'ImpactFlash', { x: 0.2, y: 0.2, z: 0.2 }, { x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 0 }, white);
      for (let i = 0; i < 10; i++) {
        const angle = i / 10 * Math.PI * 2;
        const speed = 0.8 + (i % 3) * 0.22;
        addPart(
          root,
          'box',
          `ImpactShard_${i + 1}`,
          { x: 0.08, y: 0.3 + (i % 2) * 0.1, z: 0.08 },
          { x: 0, y: 0, z: 0 },
          { x: 0, y: 0, z: angle },
          i % 2 ? pink : violet,
          { x: Math.cos(angle) * speed, y: 0.35 + (i % 3) * 0.12, z: Math.sin(angle) * speed },
          (i % 2 ? 1 : -1) * 7
        );
      }
    } else {
      root.setPosition(playerPosition.x, playerPosition.y + 0.06, playerPosition.z);
      addPart(root, 'cylinder', 'GroundShockwave', { x: 0.6, y: 0.025, z: 0.6 }, { x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 0 }, violet);
      for (let i = 0; i < 8; i++) {
        const angle = i / 8 * Math.PI * 2;
        addPart(
          root,
          'cone',
          `GroundShard_${i + 1}`,
          { x: 0.12, y: 0.42 + (i % 2) * 0.18, z: 0.12 },
          { x: Math.cos(angle) * 0.35, y: 0.12, z: Math.sin(angle) * 0.35 },
          { x: 0, y: 0, z: -angle },
          i % 2 ? red : violet,
          { x: Math.cos(angle) * 1.05, y: 0.55 + (i % 3) * 0.12, z: Math.sin(angle) * 1.05 },
          (i % 2 ? 1 : -1) * 5
        );
      }
    }

    const childEntities = root.children as unknown as Entity[];
    active.push({ root, kind, age: 0, duration: kind === 'bladeSlash' ? 0.48 : 0.82, parts: childEntities.map((entity): EffectPart => ({ entity, start: { x: entity.getLocalPosition().x, y: entity.getLocalPosition().y, z: entity.getLocalPosition().z }, velocity: { x: 0, y: 0, z: 0 }, spin: 0, baseScale: { x: entity.getLocalScale().x, y: entity.getLocalScale().y, z: entity.getLocalScale().z } })) });
    // Keep the actual per-piece velocities created by the builder.
    const parts = active[active.length - 1].parts;
    for (let i = 0; i < parts.length; i++) {
      const built = kind === 'bladeSlash' ? (i < 5 ? { velocity: { x: ((i / 4) - 0.5) * 0.3, y: 0.04 + (i / 4) * 0.05, z: 0 }, spin: ((i / 4) - 0.5) * 2.2 } : { velocity: { x: 0, y: 0, z: 0 }, spin: 0 })
        : kind === 'impactBurst' ? (i === 0 ? { velocity: { x: 0, y: 0, z: 0 }, spin: 0 } : { velocity: { x: Math.cos((i - 1) / 10 * Math.PI * 2) * (0.8 + ((i - 1) % 3) * 0.22), y: 0.35 + ((i - 1) % 3) * 0.12, z: Math.sin((i - 1) / 10 * Math.PI * 2) * (0.8 + ((i - 1) % 3) * 0.22) }, spin: ((i - 1) % 2 ? 1 : -1) * 7 })
        : { velocity: { x: Math.cos((i - 1) / 8 * Math.PI * 2) * 1.05, y: 0.55 + ((i - 1) % 3) * 0.12, z: Math.sin((i - 1) / 8 * Math.PI * 2) * 1.05 }, spin: ((i - 1) % 2 ? 1 : -1) * 5 };
      parts[i].velocity = built.velocity;
      parts[i].spin = built.spin;
    }
    if (active.length > 6) {
      const removed = active.shift();
      removed?.root.destroy();
    }
  }

  function update(dt: number): void {
    const next: EffectInstance[] = [];
    for (const effect of active) {
      effect.age += Math.min(dt, 0.05);
      const t = Math.min(1, effect.age / effect.duration);
      const remaining = Math.max(0.015, 1 - t);
      for (const part of effect.parts) {
        if (effect.kind === 'bladeSlash') {
          const p = part.start;
          part.entity.setLocalPosition(p.x + part.velocity.x * t, p.y + part.velocity.y * t, p.z);
          part.entity.setLocalEulerAngles(0, 0, part.spin * t);
          const scale = remaining;
          part.entity.setLocalScale(part.baseScale.x * scale, part.baseScale.y * scale, part.baseScale.z * scale);
        } else {
          const p = part.start;
          part.entity.setLocalPosition(
            p.x + part.velocity.x * t * 0.42,
            p.y + part.velocity.y * t * 0.42 - 0.55 * t * t,
            p.z + part.velocity.z * t * 0.42
          );
          part.entity.setLocalEulerAngles(0, 0, part.spin * t * 0.12);
          const scale = remaining;
          part.entity.setLocalScale(part.baseScale.x * scale, part.baseScale.y * scale, part.baseScale.z * scale);
        }
      }
      if (effect.kind === 'groundSlam' && effect.parts[0]) {
        const ring = effect.parts[0];
        const radius = 0.6 + t * 1.5;
        ring.entity.setLocalScale(radius, 0.025, radius);
        ring.entity.setLocalPosition(0, 0, 0);
      }
      if (effect.age < effect.duration) next.push(effect);
      else effect.root.destroy();
    }
    active = next;
  }

  return {
    trigger,
    update,
    destroy(): void {
      for (const effect of active) effect.root.destroy();
      active = [];
    }
  };
}
