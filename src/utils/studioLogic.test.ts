import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS, SERVICES } from '../data/studioData';
import { CREATIVE_DIRECTIONS, REFERENCE_CONCEPTS } from '../data/explorationData';
import { ANTI_AGENCY_MANIFESTO, HERO_SERVICE_HOTSPOTS } from '../data/antiAgencyData';
import {
  filterProjects,
  filterConceptsByVerdict,
  getDirectionById,
  resolveServiceById,
  resolveItemByIdOrFirst,
  validateContactForm,
  computeTiltTransform,
  computeMagneticOffset,
  formatCounterValue,
  removeConnectedOuterBackground,
  removeChromaBackground,
} from './studioLogic';

test('filterProjects returns 3 featured projects by default and full archive when expanded', () => {
  const featured = filterProjects(PROJECTS, 'All', false);
  assert.equal(featured.length, 3);
  assert.deepEqual(
    featured.map((p) => p.id),
    ['offscript', 'playmode', 'good-juice']
  );

  const fullArchive = filterProjects(PROJECTS, 'All', true);
  assert.equal(fullArchive.length, 6);

  const campaignsOnly = filterProjects(PROJECTS, 'Campaign', true);
  assert.equal(campaignsOnly.length, 2);
  assert.ok(campaignsOnly.every((p) => p.category === 'Campaign'));
});

test('validateContactForm rejects empty/invalid inputs and accepts valid briefs', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'not-an-email',
    company: '',
    service: '',
    budget: '$30K to $60K',
    message: 'Too short',
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.service);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Maya Chen',
    email: 'maya@offscript.co',
    company: 'Offscript',
    service: 'BRAND STRATEGY',
    budget: '$30K to $60K',
    message: 'We are launching a new streetwear line this fall and want a bold identity.',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('computeTiltTransform and computeMagneticOffset clamp bounds safely', () => {
  assert.deepEqual(computeTiltTransform(0, 0, 8), { rotateX: 0, rotateY: 0 });
  assert.deepEqual(computeTiltTransform(2, -2, 6), { rotateX: 6, rotateY: 6 });
  assert.deepEqual(computeMagneticOffset(-1, 1, 12), { x: -12, y: 12 });
});

test('formatCounterValue eases cleanly from 0 to target with suffix', () => {
  assert.equal(formatCounterValue(0, 120, '+'), '0+');
  assert.equal(formatCounterValue(1, 120, '+'), '120+');
  assert.equal(formatCounterValue(1.5, 100, '%'), '100%');
});

test('removeConnectedOuterBackground clears connected outer background while preserving interior matching pixels', () => {
  // 5x5 image: outer ring is cream (247,242,232), middle ring is blue (51,77,255), center pixel (2,2) is cream (247,242,232)
  const w = 5;
  const h = 5;
  const rgba = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4;
      const isOuter = x === 0 || y === 0 || x === w - 1 || y === h - 1;
      const isCenter = x === 2 && y === 2;
      if (isOuter || isCenter) {
        rgba[idx] = 247;
        rgba[idx + 1] = 242;
        rgba[idx + 2] = 232;
        rgba[idx + 3] = 255;
      } else {
        rgba[idx] = 51;
        rgba[idx + 1] = 77;
        rgba[idx + 2] = 255;
        rgba[idx + 3] = 255;
      }
    }
  }

  const processed = removeConnectedOuterBackground(rgba, w, h, 35);
  // Outer corner should be fully transparent
  assert.equal(processed[3], 0);
  // Blue border pixel should remain opaque
  assert.equal(processed[(1 * w + 1) * 4 + 3], 255);
  // Interior center cream pixel (like mascot eye) MUST remain opaque
  assert.equal(processed[(2 * w + 2) * 4 + 3], 255);
});

test('filterConceptsByVerdict returns all 8 concepts and accurate verdict subsets', () => {
  assert.equal(filterConceptsByVerdict(REFERENCE_CONCEPTS, 'all').length, 8);
  const retained = filterConceptsByVerdict(REFERENCE_CONCEPTS, 'retain');
  assert.equal(retained.length, 1);
  assert.equal(retained[0].id, 'digital-playground');

  const combined = filterConceptsByVerdict(REFERENCE_CONCEPTS, 'combine');
  assert.equal(combined.length, 4);

  const rejected = filterConceptsByVerdict(REFERENCE_CONCEPTS, 'reject');
  assert.equal(rejected.length, 3);
});

test('getDirectionById resolves Direction A, B, and C cleanly', () => {
  const dirA = getDirectionById(CREATIVE_DIRECTIONS, 'direction-a');
  assert.equal(dirA.name, 'Digital Playground');
  assert.equal(dirA.recommended, true);

  const dirC = getDirectionById(CREATIVE_DIRECTIONS, 'direction-c');
  assert.equal(dirC.name, 'Future Culture');
});

test('Anti-Agency hero service hotspots resolve cleanly to studio services', () => {
  assert.equal(HERO_SERVICE_HOTSPOTS.length, 4);
  for (const hotspot of HERO_SERVICE_HOTSPOTS) {
    const resolved = resolveServiceById(SERVICES, hotspot.id);
    assert.ok(resolved, `Expected service for hotspot ${hotspot.id}`);
    assert.equal(resolved.title, hotspot.serviceTitle);
  }
  assert.equal(resolveServiceById(SERVICES, 'non-existent'), undefined);
});

test('removeChromaBackground clears exterior and enclosed interior cyan pockets while protecting subject hues', () => {
  // 4x1 row: [0]=cyan backdrop, [1]=hot pink TV plastic, [2]=enclosed cyan handle pocket, [3]=cyan top-right corner
  const w = 4;
  const h = 1;
  const rgba = new Uint8ClampedArray([
    0, 229, 255, 255, // top-left cyan
    255, 32, 144, 255, // hot pink subject
    4, 224, 252, 255, // enclosed cyan pocket
    0, 229, 255, 255, // top-right cyan
  ]);

  const cleaned = removeChromaBackground(rgba, w, h, 72);
  assert.equal(cleaned[3], 0); // outer cyan transparent
  assert.equal(cleaned[4 + 3], 255); // hot pink fully preserved
  assert.equal(cleaned[8 + 3], 0); // interior cyan pocket cleared
  assert.equal(cleaned[12 + 3], 0); // top-right cyan transparent
});

test('resolveItemByIdOrFirst selects matching manifesto rule or falls back to first rule', () => {
  assert.equal(ANTI_AGENCY_MANIFESTO.length, 4);
  const matched = resolveItemByIdOrFirst(ANTI_AGENCY_MANIFESTO, 'motion-native');
  assert.equal(matched?.number, '03');
  assert.equal(matched?.title, 'MOTION IS THE LOGO.');

  const fallback = resolveItemByIdOrFirst(ANTI_AGENCY_MANIFESTO, 'unknown-rule');
  assert.equal(fallback?.id, 'kill-safe');
});

