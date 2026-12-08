import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { loadConfig } from '../src/config.js';
import { resolveLayoutMode, resolveInteractionMode, evaluateSwipeAction } from '../src/libraryLayout.js';

const writeTempConfig = (obj) => {
  const filePath = path.join(os.tmpdir(), `lms-config-${Date.now()}-${Math.random()}.json`);
  fs.writeFileSync(filePath, JSON.stringify(obj), 'utf-8');
  return filePath;
};

const baseConfigData = {
  breakpoints: { tablet: 768, desktop: 1024 },
  touch: { minTargetPx: 44, swipeThresholdPx: 50 },
  library: { maxLoanDays: 14, itemsPerPageMobile: 6, itemsPerPageDesktop: 18 },
};

test('Config loads from file and allows env overrides', () => {
  const cfgPath = writeTempConfig(baseConfigData);
  const cfg = loadConfig(cfgPath, { BREAKPOINT_TABLET_PX: '800', MAX_LOAN_DAYS: '21' });
  assert.equal(cfg.breakpoints.tablet, 800);
  assert.equal(cfg.breakpoints.desktop, 1024);
  assert.equal(cfg.library.maxLoanDays, 21);
});

test('Edge case: config rejects invalid or inverted breakpoints', () => {
  const cfgPath = writeTempConfig(baseConfigData);
  assert.throws(() => loadConfig(cfgPath, { BREAKPOINT_TABLET_PX: '1200', BREAKPOINT_DESKTOP_PX: '1024' }), RangeError);
  assert.throws(() => loadConfig(cfgPath, { SWIPE_THRESHOLD_PX: '-10' }), RangeError);
  assert.throws(() => loadConfig('/nonexistent/path.json', {}), /Failed to load config file/);
});

test('Mobile-first breakpoint boundaries', () => {
  const cfg = loadConfig(writeTempConfig(baseConfigData), {});
  assert.equal(resolveLayoutMode(0, cfg).mode, 'mobile');
  assert.equal(resolveLayoutMode(767, cfg).mode, 'mobile');
  assert.equal(resolveLayoutMode(768, cfg).mode, 'tablet');
  assert.equal(resolveLayoutMode(1023, cfg).mode, 'tablet');
  assert.equal(resolveLayoutMode(1024, cfg).mode, 'desktop');
});

test('Edge case: invalid viewport widths throw RangeError', () => {
  const cfg = loadConfig(writeTempConfig(baseConfigData), {});
  assert.throws(() => resolveLayoutMode(-1, cfg), RangeError);
  assert.throws(() => resolveLayoutMode(NaN, cfg), RangeError);
  assert.throws(() => resolveLayoutMode(Infinity, cfg), RangeError);
});

test('Touch vs mouse hover adaptation', () => {
  assert.deepEqual(resolveInteractionMode({ supportsHover: true, pointerType: 'fine' }), {
    hoverReveal: true,
    persistentActions: false,
    gestureSwipeEnabled: false,
  });
  assert.deepEqual(resolveInteractionMode({ supportsHover: false, pointerType: 'coarse' }), {
    hoverReveal: false,
    persistentActions: true,
    gestureSwipeEnabled: true,
  });
  assert.throws(() => resolveInteractionMode({ supportsHover: false, pointerType: 'stylus' }), RangeError);
});

test('Swipe gesture actions and edge cases', () => {
  const cfg = loadConfig(writeTempConfig(baseConfigData), {});
  const availableBook = { id: 'BK-101', available: true };
  const checkedOutBook = { id: 'BK-102', available: false };

  // Exact threshold boundary
  assert.equal(evaluateSwipeAction(100, 150, availableBook, cfg).action, 'borrow');
  assert.equal(evaluateSwipeAction(100, 50, checkedOutBook, cfg).action, 'return');

  // Below threshold
  assert.equal(evaluateSwipeAction(100, 149, availableBook, cfg).action, 'none');

  // Invalid state transitions
  assert.equal(evaluateSwipeAction(100, 200, checkedOutBook, cfg).action, 'none');
  assert.equal(evaluateSwipeAction(200, 100, availableBook, cfg).action, 'none');

  // Malformed inputs
  assert.throws(() => evaluateSwipeAction(NaN, 100, availableBook, cfg), TypeError);
  assert.throws(() => evaluateSwipeAction(0, 100, { id: '   ', available: true }, cfg), TypeError);
});
