export interface AabbCollider {
  id: string; minX: number; maxX: number; minY: number; maxY: number;
  minZ: number; maxZ: number; walkable: boolean;
}
export interface MovementBounds { minX: number; maxX: number; minZ: number; maxZ: number; }
export interface Point3 { x: number; y: number; z: number; }
export const STAGE2_GROUND_Y = 0;
export const STAGE2_BOUNDS: MovementBounds = { minX: -5.45, maxX: 5.45, minZ: -5.45, maxZ: 5.45 };
export const STAGE2_COLLIDERS: AabbCollider[] = [
  { id: 'Training Barrier', minX: -0.68, maxX: 0.68, minY: 0, maxY: 0.95, minZ: 2.55, maxZ: 3.35, walkable: true },
  { id: 'Low Training Step', minX: -2.72, maxX: -1.72, minY: 0, maxY: 0.48, minZ: 1.05, maxZ: 2.05, walkable: true }
];
const clamp = (v: number, min: number, max: number): number => Math.max(min, Math.min(max, v));
export function circleOverlapsAabbFootprint(x: number, z: number, radius: number, c: AabbCollider): boolean {
  const cx = clamp(x, c.minX, c.maxX), cz = clamp(z, c.minZ, c.maxZ);
  const dx = x - cx, dz = z - cz;
  return dx * dx + dz * dz <= radius * radius;
}
export function capsuleIntersectsAabb(x: number, z: number, feetY: number, radius: number, height: number, c: AabbCollider): boolean {
  if (feetY >= c.maxY - 0.0001 || feetY + height <= c.minY + 0.0001) return false;
  return circleOverlapsAabbFootprint(x, z, radius, c);
}
export function getGroundSurfaceAt(x: number, z: number, feetY: number, radius: number, groundY: number, colliders: readonly AabbCollider[]): number {
  let highest = groundY;
  for (const c of colliders) {
    if (!c.walkable || c.maxY > feetY + 0.05) continue;
    if (circleOverlapsAabbFootprint(x, z, radius, c)) highest = Math.max(highest, c.maxY);
  }
  return highest;
}
export function segmentAabbIntersectionT(start: Point3, end: Point3, c: AabbCollider, padding = 0): number | null {
  const min = [c.minX-padding, c.minY-padding, c.minZ-padding];
  const max = [c.maxX+padding, c.maxY+padding, c.maxZ+padding];
  const origin = [start.x, start.y, start.z];
  const delta = [end.x-start.x, end.y-start.y, end.z-start.z];
  let near = 0, far = 1;
  for (let axis = 0; axis < 3; axis++) {
    const d = delta[axis], o = origin[axis];
    if (Math.abs(d) < 0.000001) { if (o < min[axis] || o > max[axis]) return null; continue; }
    let a = (min[axis]-o)/d, b = (max[axis]-o)/d;
    if (a > b) [a,b] = [b,a];
    near = Math.max(near,a); far = Math.min(far,b);
    if (near > far) return null;
  }
  if (far < 0 || near > 1) return null;
  return Math.max(0,near);
}
