import { Color, Entity, StandardMaterial } from 'playcanvas';
import type { CharacterSocketName } from './characterSockets';

export type FaceExpression = 'neutral' | 'determined' | 'hurt' | 'surprised';

function material(color: Color): StandardMaterial {
  const value = new StandardMaterial();
  value.diffuse = color;
  value.emissive = new Color(color.r * 0.08, color.g * 0.08, color.b * 0.08);
  value.update();
  return value;
}

function addFacePart(
  root: Entity,
  name: string,
  type: 'box' | 'sphere',
  scale: [number, number, number],
  position: [number, number, number],
  color: Color,
  rotation: [number, number, number] = [0, 0, 0]
): Entity {
  const part = new Entity(name);
  part.addComponent('render', { type, material: material(color) });
  part.setLocalScale(scale[0], scale[1], scale[2]);
  part.setLocalPosition(position[0], position[1], position[2]);
  part.setLocalEulerAngles(rotation[0], rotation[1], rotation[2]);
  root.addChild(part);
  return part;
}

/**
 * Creates an inexpensive original block-character face from primitive meshes.
 * The face points toward local +Z and is intended to be placed on the Head
 * bone's face socket. Dimensions are starting values; scale for each head.
 */
export function createSimpleFaceVariant(expression: FaceExpression = 'neutral'): Entity {
  const face = new Entity(`Face_${expression}`);
  const dark = new Color(0.035, 0.045, 0.065);
  const white = new Color(0.96, 0.97, 1);
  const accent = new Color(0.38, 0.11, 0.16);

  const eyeScale: [number, number, number] = expression === 'surprised'
    ? [0.075, 0.09, 0.035]
    : expression === 'hurt' ? [0.09, 0.035, 0.035] : [0.085, 0.055, 0.035];
  const eyeRotation = expression === 'determined' ? 0.16 : expression === 'hurt' ? -0.12 : 0;
  addFacePart(face, 'Eye_Left', 'box', eyeScale, [-0.105, 0.055, 0.035], dark, [0, 0, eyeRotation]);
  addFacePart(face, 'Eye_Right', 'box', eyeScale, [0.105, 0.055, 0.035], dark, [0, 0, -eyeRotation]);

  if (expression === 'determined') {
    addFacePart(face, 'Brow_Left', 'box', [0.105, 0.018, 0.025], [-0.105, 0.125, 0.04], dark, [0, 0, -0.16]);
    addFacePart(face, 'Brow_Right', 'box', [0.105, 0.018, 0.025], [0.105, 0.125, 0.04], dark, [0, 0, 0.16]);
    addFacePart(face, 'Mouth', 'box', [0.15, 0.018, 0.025], [0, -0.095, 0.04], dark);
  } else if (expression === 'hurt') {
    addFacePart(face, 'Brow_Left', 'box', [0.095, 0.016, 0.025], [-0.105, 0.115, 0.04], dark, [0, 0, 0.22]);
    addFacePart(face, 'Brow_Right', 'box', [0.095, 0.016, 0.025], [0.105, 0.115, 0.04], dark, [0, 0, -0.22]);
    addFacePart(face, 'Mouth', 'box', [0.115, 0.035, 0.03], [0, -0.095, 0.04], accent);
  } else if (expression === 'surprised') {
    addFacePart(face, 'Mouth', 'sphere', [0.075, 0.09, 0.035], [0, -0.095, 0.04], dark);
  } else {
    addFacePart(face, 'Mouth', 'box', [0.14, 0.022, 0.025], [0, -0.095, 0.04], dark);
  }

  // Tiny highlights keep the simple eyes readable without using textures.
  if (expression === 'neutral' || expression === 'surprised') {
    addFacePart(face, 'EyeHighlight_Left', 'sphere', [0.022, 0.022, 0.012], [-0.125, 0.07, 0.057], white);
    addFacePart(face, 'EyeHighlight_Right', 'sphere', [0.022, 0.022, 0.012], [0.085, 0.07, 0.057], white);
  }
  return face;
}

/** Attach a face variant to a previously-created Head face socket. */
export function setCharacterFaceVariant(
  sockets: Map<CharacterSocketName, Entity>,
  expression: FaceExpression
): Entity | null {
  const socket = sockets.get('face');
  if (!socket) return null;
  for (const child of [...socket.children] as unknown as Entity[]) {
    if (child.name.startsWith('Face_')) child.destroy();
  }
  const face = createSimpleFaceVariant(expression);
  socket.addChild(face);
  return face;
}
