import { expect, test } from 'bun:test';

import { resolveHomeActionSize } from '../home-action-sizes.js';

test('responsive action sizes merge each dimension and fit narrow rows proportionally', () => {
  const sizes = { 'home.reply.artwork': {
    width: 200, height: 80, compact: { width: 160 }, regular: { height: 100 },
  } };
  const before = structuredClone(sizes);
  expect(resolveHomeActionSize(sizes, 'home.reply.artwork', 'compact', { width: 64, height: 64 }, 80))
    .toEqual({ width: 80, height: 40 });
  expect(resolveHomeActionSize(sizes, 'home.reply.artwork', 'regular', { width: 64, height: 64 }, 240))
    .toEqual({ width: 200, height: 100 });
  expect(sizes).toEqual(before);
});

test('management inherits shared sizing only when its whole size profile is absent', () => {
  const shared = { 'home.bots.artwork': { width: 96, height: 60, compact: { width: 80 } } };
  const engine = { width: 44, height: 44 };
  expect(resolveHomeActionSize(shared, 'home.bot-manage.artwork', 'compact', engine))
    .toEqual({ width: 80, height: 60 });
  expect(resolveHomeActionSize({ ...shared, 'home.bot-manage.artwork': {} }, 'home.bot-manage.artwork', 'compact', engine))
    .toEqual(engine);
  expect(resolveHomeActionSize({ ...shared, 'home.bot-manage.artwork': { height: 30 } }, 'home.bot-manage.artwork', 'compact', engine))
    .toEqual({ width: 44, height: 30 });
  expect(resolveHomeActionSize(shared, 'home.session-create.artwork', 'compact', engine))
    .toEqual(engine);
});
