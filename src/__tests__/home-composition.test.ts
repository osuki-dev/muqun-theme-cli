import { expect, test } from 'bun:test';

import { homeCompositionFrame, resolveHomeComposition } from '../home-composition.js';

test('layout and device profiles override shared placement without losing shared fields', () => {
  const composition = {
    default: {
      width: 0.8, height: 0.6, offsetX: 0.1,
      compact: { width: 0.7, offsetY: -0.1 },
      regular: { width: 0.9 },
    },
    classic: {
      width: 0.6, anchor: 'left' as const,
      compact: { width: 0.5, fade: 'right' as const },
    },
    desktop: { width: 0.4, regular: { offsetX: -0.2 } },
  };
  const before = structuredClone(composition);
  expect(resolveHomeComposition(composition, 'classic', 'compact')).toEqual({
    anchor: 'left', width: 0.5, height: 0.6, offsetX: 0.1, offsetY: -0.1,
    fade: 'right', fadeStrength: 0.8,
  });
  expect(resolveHomeComposition(composition, 'classic', 'regular')?.width).toBe(0.6);
  expect(resolveHomeComposition(composition, 'editorial', 'regular')?.width).toBe(0.9);
  expect(resolveHomeComposition(composition, 'desktop', 'regular')).toMatchObject({
    width: 0.4, height: 0.6, offsetX: -0.2, offsetY: 0,
  });
  expect(composition).toEqual(before);
});

test('an unrelated profile preserves the legacy layout while explicit opt-in uses defaults', () => {
  expect(resolveHomeComposition(undefined, 'classic', 'compact')).toBeNull();
  expect(resolveHomeComposition({ desktop: { width: 0.4 } }, 'classic', 'regular')).toBeNull();
  expect(resolveHomeComposition({ classic: {} }, 'classic', 'compact')).not.toBeNull();
});

test('artwork frames scale with the viewport and apply offsets after anchoring', () => {
  const placement = resolveHomeComposition({ default: {
    anchor: 'bottom-right', width: 0.5, height: 0.75, offsetX: -0.1, offsetY: 0.1,
  } }, 'classic', 'compact')!;
  expect(homeCompositionFrame(placement, { width: 400, height: 800 })).toEqual({
    left: 160, top: 280, width: 200, height: 600,
  });
  expect(homeCompositionFrame({ ...placement, anchor: 'center', offsetX: 0, offsetY: 0 },
    { width: 1200, height: 800 })).toEqual({ left: 300, top: 100, width: 600, height: 600 });
});
