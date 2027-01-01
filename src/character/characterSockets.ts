import { Entity } from 'playcanvas';

export type CharacterSocketName =
  | 'head'
  | 'back'
  | 'chest'
  | 'hips'
  | 'leftHand'
  | 'rightHand'
  | 'leftFoot'
  | 'rightFoot';

export interface SocketOffset {
  position?: { x: number; y: number; z: number };
  euler?: { x: number; y: number; z: number };
  scale?: number;
}

const SOCKET_DEFINITIONS: Array<{
  name: CharacterSocketName;
  bone: string;
  offset: SocketOffset;
}> = [
  { name: 'head', bone: 'Head', offset: { position: { x: 0, y: 0.08, z: 0 } } },
  { name: 'back', bone: 'UpperChest', offset: { position: { x: 0, y: 0.02, z: -0.18 }, euler: { x: 0, y: 180, z: 0 } } },
  { name: 'chest', bone: 'Chest', offset: { position: { x: 0, y: 0, z: 0.1 } } },
  { name: 'hips', bone: 'Hips', offset: {} },
  { name: 'leftHand', bone: 'LeftHand', offset: {} },
  { name: 'rightHand', bone: 'RightHand', offset: {} },
  { name: 'leftFoot', bone: 'LeftFoot', offset: {} },
  { name: 'rightFoot', bone: 'RightFoot', offset: {} }
];

function findDescendant(root: Entity, name: string): Entity | null {
  if (root.name === name) return root;
  for (const child of root.children as unknown as Entity[]) {
    const found = findDescendant(child, name);
    if (found) return found;
  }
  return null;
}

/**
 * Creates empty attachment points on the actual character bones.
 * Outfit meshes that are skinned to the same skeleton should be loaded as
 * skinned meshes; rigid props (weapons, packs, helmets) can use these sockets.
 */
export function createCharacterSockets(character: Entity): Map<CharacterSocketName, Entity> {
  const sockets = new Map<CharacterSocketName, Entity>();
  for (const definition of SOCKET_DEFINITIONS) {
    const bone = findDescendant(character, definition.bone);
    if (!bone) continue;

    const socket = new Entity(`Socket_${definition.name}`);
    bone.addChild(socket);

    const p = definition.offset.position;
    if (p) socket.setLocalPosition(p.x, p.y, p.z);

    const r = definition.offset.euler;
    if (r) socket.setLocalEulerAngles(r.x, r.y, r.z);

    const scale = definition.offset.scale;
    if (scale !== undefined) socket.setLocalScale(scale, scale, scale);

    sockets.set(definition.name, socket);
  }
  return sockets;
}

export function attachRigidEquipment(
  sockets: Map<CharacterSocketName, Entity>,
  socketName: CharacterSocketName,
  item: Entity,
  offset: SocketOffset = {}
): boolean {
  const socket = sockets.get(socketName);
  if (!socket) return false;

  socket.addChild(item);
  const p = offset.position;
  item.setLocalPosition(p?.x ?? 0, p?.y ?? 0, p?.z ?? 0);
  const r = offset.euler;
  item.setLocalEulerAngles(r?.x ?? 0, r?.y ?? 0, r?.z ?? 0);
  const scale = offset.scale ?? 1;
  item.setLocalScale(scale, scale, scale);
  return true;
}
