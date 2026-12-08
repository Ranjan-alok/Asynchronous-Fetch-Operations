import fs from 'node:fs';
import path from 'node:path';

export function loadConfig(configPath = path.resolve('config.json'), env = process.env) {
  let fileConfig = {};
  try {
    const raw = fs.readFileSync(configPath, 'utf-8');
    fileConfig = JSON.parse(raw);
  } catch (err) {
    throw new Error(`Failed to load config file at "${configPath}": ${err.message}`);
  }

  const parsePositiveInt = (val, fallback, name) => {
    const raw = val !== undefined && val !== '' ? Number(val) : fallback;
    if (!Number.isInteger(raw) || raw <= 0) {
      throw new RangeError(`Config "${name}" must be a positive integer. Received: ${raw}`);
    }
    return raw;
  };

  const tablet = parsePositiveInt(env.BREAKPOINT_TABLET_PX, fileConfig.breakpoints?.tablet, 'breakpoints.tablet');
  const desktop = parsePositiveInt(env.BREAKPOINT_DESKTOP_PX, fileConfig.breakpoints?.desktop, 'breakpoints.desktop');

  if (tablet >= desktop) {
    throw new RangeError(`Config "breakpoints.tablet" (${tablet}) must be less than "breakpoints.desktop" (${desktop}).`);
  }

  return Object.freeze({
    breakpoints: Object.freeze({ tablet, desktop }),
    touch: Object.freeze({
      minTargetPx: parsePositiveInt(env.TOUCH_TARGET_MIN_PX, fileConfig.touch?.minTargetPx, 'touch.minTargetPx'),
      swipeThresholdPx: parsePositiveInt(env.SWIPE_THRESHOLD_PX, fileConfig.touch?.swipeThresholdPx, 'touch.swipeThresholdPx'),
    }),
    library: Object.freeze({
      maxLoanDays: parsePositiveInt(env.MAX_LOAN_DAYS, fileConfig.library?.maxLoanDays, 'library.maxLoanDays'),
      itemsPerPageMobile: parsePositiveInt(undefined, fileConfig.library?.itemsPerPageMobile, 'library.itemsPerPageMobile'),
      itemsPerPageDesktop: parsePositiveInt(undefined, fileConfig.library?.itemsPerPageDesktop, 'library.itemsPerPageDesktop'),
    }),
  });
}
