import test from 'node:test';
import assert from 'node:assert/strict';
import { buildMoodboardSummary, buildMoodboardSvgMarkup, kelvinToHex } from './moodboard';
import { computeFloorPlanPhase, interpolateWalkthroughState } from './walkthroughMath';
import { validateEnquiryForm } from './enquiryValidation';
import { WALKTHROUGH_ROOMS } from '../data/studioData';

test('kelvinToHex interpolates warm dusk to crisp daylight', () => {
  const warm = kelvinToHex(2700);
  const cool = kelvinToHex(5600);
  assert.match(warm, /^#[0-9a-f]{6}$/i);
  assert.match(cool, /^#[0-9a-f]{6}$/i);
  assert.notEqual(warm, cool);
});

test('buildMoodboardSummary and SVG markup include selected materials', () => {
  const summary = buildMoodboardSummary(
    {
      wallId: 'muted-olive',
      floorId: 'terrazzo',
      fabricId: 'olive-velvet',
      tempId: '2700k',
    },
    new Date('2026-06-15T12:00:00Z'),
  );
  assert.equal(summary.wall.name, 'Muted Sage Olive');
  assert.equal(summary.floor.name, 'Venetian Terrazzo');
  assert.equal(summary.temperature.label, '2700K');
  const svg = buildMoodboardSvgMarkup(summary);
  assert.ok(svg.includes('<svg'));
  assert.ok(svg.includes('Muted Sage Olive'));
  assert.ok(svg.includes('Venetian Terrazzo'));
});

test('interpolateWalkthroughState progresses smoothly across rooms', () => {
  const start = interpolateWalkthroughState(0, WALKTHROUGH_ROOMS);
  const end = interpolateWalkthroughState(1, WALKTHROUGH_ROOMS);
  assert.equal(start.activeRoomIndex, 0);
  assert.equal(start.hotspotOpacity, 1);
  assert.equal(end.activeRoomIndex, WALKTHROUGH_ROOMS.length - 1);
  assert.ok(end.cameraPosition[0] > start.cameraPosition[0]);
});

test('computeFloorPlanPhase reveals perimeter, partitions, furniture, and lights sequentially', () => {
  const s0 = computeFloorPlanPhase(0);
  const s2 = computeFloorPlanPhase(2);
  const s4 = computeFloorPlanPhase(4);
  assert.equal(s0.furnitureProgress, 0);
  assert.equal(s0.lightsActive, false);
  assert.equal(s2.perimeterScaleY, 1);
  assert.equal(s2.partitionsScaleY, 1);
  assert.equal(s2.furnitureProgress, 0);
  assert.equal(s4.furnitureProgress, 1);
  assert.equal(s4.lightsActive, true);
});

test('validateEnquiryForm enforces required fields and accepts valid submissions', () => {
  const invalid = validateEnquiryForm({
    name: '',
    email: 'not-an-email',
    phone: '123',
    projectType: '',
    budget: '',
    areaSqFt: '-50',
    message: 'Hi',
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.projectType);
  assert.ok(invalid.errors.budget);
  assert.ok(invalid.errors.areaSqFt);
  assert.ok(invalid.errors.message);

  const valid = validateEnquiryForm({
    name: 'Sofia Bernardi',
    email: 'sofia@bernardi.it',
    phone: '+39 02 555 0194',
    projectType: 'Residential',
    budget: '$250k – $500k',
    areaSqFt: '3200',
    message: 'Renovating a historic apartment in Brera with travertine and oak.',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});
