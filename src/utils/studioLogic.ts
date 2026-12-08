import type { ProjectCategory, ProjectItem } from '../data/studioData';
import type {
  CreativeDirection,
  DirectionId,
  ReferenceConcept,
  VerdictType,
} from '../data/explorationData';

export type ProjectFilter = 'All' | ProjectCategory;
export type VerdictFilter = 'all' | VerdictType;

export function filterConceptsByVerdict(
  concepts: ReferenceConcept[],
  verdict: VerdictFilter
): ReferenceConcept[] {
  if (verdict === 'all') return concepts;
  return concepts.filter((c) => c.verdict === verdict);
}

export function getDirectionById(
  directions: CreativeDirection[],
  id: DirectionId
): CreativeDirection {
  return directions.find((d) => d.id === id) ?? directions[0];
}

export function resolveServiceById<T extends { id: string }>(
  services: T[],
  id: string
): T | undefined {
  return services.find((service) => service.id === id);
}

export function resolveItemByIdOrFirst<T extends { id: string }>(
  items: T[],
  id: string
): T {
  return items.find((item) => item.id === id) ?? items[0];
}

export interface ContactFormValues {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  message: string;
}

export interface ContactValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof ContactFormValues, string>>;
}

export function filterProjects(
  projects: ProjectItem[],
  filter: ProjectFilter,
  showAllArchive: boolean
): ProjectItem[] {
  const pool = showAllArchive ? projects : projects.filter((p) => p.featured);
  if (filter === 'All') {
    return pool;
  }
  return pool.filter((p) => p.category === filter);
}

export function validateContactForm(values: ContactFormValues): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Tell us who we are talking to (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!trimmedEmail || !emailPattern.test(trimmedEmail)) {
    errors.email = 'Drop a valid email address so we can reply.';
  }

  if (!values.service.trim()) {
    errors.service = 'Pick at least one discipline so we route this right.';
  }

  if (trimmedMessage.length < 12) {
    errors.message = 'Give us a little more spark (at least 12 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function computeTiltTransform(
  relX: number,
  relY: number,
  maxDeg = 6
): { rotateX: number; rotateY: number } {
  const clampedX = Math.max(-0.5, Math.min(0.5, relX));
  const clampedY = Math.max(-0.5, Math.min(0.5, relY));
  return {
    rotateX: Number((-clampedY * 2 * maxDeg).toFixed(2)),
    rotateY: Number((clampedX * 2 * maxDeg).toFixed(2)),
  };
}

export function computeMagneticOffset(
  relX: number,
  relY: number,
  strength = 14
): { x: number; y: number } {
  const clampedX = Math.max(-0.5, Math.min(0.5, relX));
  const clampedY = Math.max(-0.5, Math.min(0.5, relY));
  return {
    x: Number((clampedX * 2 * strength).toFixed(2)),
    y: Number((clampedY * 2 * strength).toFixed(2)),
  };
}

export function formatCounterValue(progress: number, target: number, suffix: string): string {
  const clamped = Math.max(0, Math.min(1, progress));
  const eased = 1 - Math.pow(1 - clamped, 3);
  const current = Math.round(eased * target);
  return `${current}${suffix}`;
}

/**
 * Pure outer-border BFS chroma-key background removal with soft 1px edge feathering.
 * Removes only pixels connected to the image edges whose RGB color stays within
 * `tolerance` of the sampled corner background color, preserving interior matching tones.
 */
export function removeConnectedOuterBackground(
  data: Uint8ClampedArray,
  width: number,
  height: number,
  tolerance = 46
): Uint8ClampedArray {
  const out = new Uint8ClampedArray(data);
  if (width <= 0 || height <= 0) return out;

  // Sample average of 4 corners as background reference
  const corners = [
    0,
    (width - 1) * 4,
    (height - 1) * width * 4,
    ((height - 1) * width + (width - 1)) * 4,
  ];
  let refR = 0;
  let refG = 0;
  let refB = 0;
  for (const idx of corners) {
    refR += out[idx];
    refG += out[idx + 1];
    refB += out[idx + 2];
  }
  refR /= 4;
  refG /= 4;
  refB /= 4;

  const totalPixels = width * height;
  const visited = new Uint8Array(totalPixels);
  const removed = new Uint8Array(totalPixels);
  const queue = new Int32Array(totalPixels);
  let head = 0;
  let tail = 0;

  const tolSq = tolerance * tolerance;
  const softTolSq = (tolerance * 1.45) * (tolerance * 1.45);

  const colorDistSq = (pixelIndex: number) => {
    const i = pixelIndex * 4;
    const dr = out[i] - refR;
    const dg = out[i + 1] - refG;
    const db = out[i + 2] - refB;
    return dr * dr + dg * dg + db * db;
  };

  const tryEnqueue = (p: number) => {
    if (visited[p]) return;
    if (colorDistSq(p) <= tolSq) {
      visited[p] = 1;
      removed[p] = 1;
      queue[tail++] = p;
    }
  };

  // Seed all 4 border edges
  for (let x = 0; x < width; x++) {
    tryEnqueue(x);
    tryEnqueue((height - 1) * width + x);
  }
  for (let y = 1; y < height - 1; y++) {
    tryEnqueue(y * width);
    tryEnqueue(y * width + (width - 1));
  }

  while (head < tail) {
    const p = queue[head++];
    out[p * 4 + 3] = 0;
    const x = p % width;
    const y = (p - x) / width;

    if (x > 0) tryEnqueue(p - 1);
    if (x < width - 1) tryEnqueue(p + 1);
    if (y > 0) tryEnqueue(p - width);
    if (y < height - 1) tryEnqueue(p + width);
  }

  // Soften 1px halo pixels directly touching removed background
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const p = y * width + x;
      if (removed[p]) continue;
      if (removed[p - 1] || removed[p + 1] || removed[p - width] || removed[p + width]) {
        const distSq = colorDistSq(p);
        if (distSq <= softTolSq) {
          const factor = Math.max(0, Math.min(1, (Math.sqrt(distSq) - tolerance * 0.7) / (tolerance * 0.75)));
          out[p * 4 + 3] = Math.round(out[p * 4 + 3] * factor);
        }
      }
    }
  }

  return out;
}

/**
 * Pure studio chroma-key removal for flat saturated backdrops (e.g. cyan #00E5FF).
 * Removes BOTH outer and enclosed interior background pockets (such as inside handles
 * or between loose hair strands) while protecting neutral/subject hues and despilling
 * residual cyan fringe on semi-transparent silhouette edges.
 */
export function removeChromaBackground(
  data: Uint8ClampedArray,
  width: number,
  height: number,
  tolerance = 72
): Uint8ClampedArray {
  const out = new Uint8ClampedArray(data);
  if (width <= 0 || height <= 0) return out;

  // Sample top-left and top-right corners (reliable studio backdrop anchors)
  const topCorners = [0, (width - 1) * 4];
  let refR = 0;
  let refG = 0;
  let refB = 0;
  for (const idx of topCorners) {
    refR += out[idx];
    refG += out[idx + 1];
    refB += out[idx + 2];
  }
  refR /= 2;
  refG /= 2;
  refB /= 2;

  const isCyanBackdrop = refB - refR > 80 && refG - refR > 60;
  const softEnd = tolerance * 1.65;
  const totalPixels = width * height;

  for (let p = 0; p < totalPixels; p++) {
    const i = p * 4;
    const r = out[i];
    const g = out[i + 1];
    const b = out[i + 2];

    if (isCyanBackdrop) {
      // Protect non-cyan pixels (skin, warm hair, neutral grayscale, pink, lime)
      const cyanExcess = Math.min(g - r, b - r);
      if (cyanExcess < 28) continue;

      const dr = r - refR;
      const dg = g - refG;
      const db = b - refB;
      const dist = Math.sqrt(dr * dr + dg * dg + db * db);

      if (dist <= tolerance) {
        out[i + 3] = 0;
      } else if (dist < softEnd) {
        const t = (dist - tolerance) / (softEnd - tolerance);
        out[i + 3] = Math.round(out[i + 3] * t * t);
        // Despill cyan halo on feathered edge pixels
        const despillFactor = 1 - t;
        const cap = r + (1 - despillFactor) * 40;
        if (g > cap) out[i + 1] = Math.round(g - (g - cap) * despillFactor * 0.85);
        if (b > cap) out[i + 2] = Math.round(b - (b - cap) * despillFactor * 0.92);
      } else if (cyanExcess > 48 && b > 140 && g > 130 && r < 110) {
        // Secondary despill for shadowed cyan fringe touching hair/edges
        out[i + 1] = Math.round(r + (g - r) * 0.35);
        out[i + 2] = Math.round(r + (b - r) * 0.35);
      }
    } else {
      const dr = r - refR;
      const dg = g - refG;
      const db = b - refB;
      const dist = Math.sqrt(dr * dr + dg * dg + db * db);
      if (dist <= tolerance) {
        out[i + 3] = 0;
      } else if (dist < softEnd) {
        const t = (dist - tolerance) / (softEnd - tolerance);
        out[i + 3] = Math.round(out[i + 3] * t);
      }
    }
  }

  return out;
}
