export type Vec3 = readonly [number, number, number];
export type Rng = () => number;
export type Sampler = (rng: Rng) => Vec3;
export type Part = { weight: number; sample: Sampler };
