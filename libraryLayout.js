export function resolveLayoutMode(viewportWidth, config) {
  if (typeof viewportWidth !== 'number' || !Number.isFinite(viewportWidth) || viewportWidth < 0) {
    throw new RangeError(`Invalid viewportWidth: expected a non-negative finite number, got ${viewportWidth}`);
  }
  if (!config?.breakpoints) {
    throw new TypeError('Valid config object with breakpoints is required.');
  }

  if (viewportWidth >= config.breakpoints.desktop) {
    return { mode: 'desktop', columns: 3, itemsPerPage: config.library.itemsPerPageDesktop };
  }
  if (viewportWidth >= config.breakpoints.tablet) {
    return { mode: 'tablet', columns: 2, itemsPerPage: config.library.itemsPerPageMobile * 2 };
  }
  return { mode: 'mobile', columns: 1, itemsPerPage: config.library.itemsPerPageMobile };
}

export function resolveInteractionMode({ supportsHover, pointerType }) {
  if (typeof supportsHover !== 'boolean') {
    throw new TypeError('supportsHover must be a boolean.');
  }
  const validPointers = new Set(['fine', 'coarse', 'none']);
  if (!validPointers.has(pointerType)) {
    throw new RangeError(`Invalid pointerType "${pointerType}". Expected "fine", "coarse", or "none".`);
  }

  if (supportsHover && pointerType === 'fine') {
    return { hoverReveal: true, persistentActions: false, gestureSwipeEnabled: false };
  }
  return { hoverReveal: false, persistentActions: true, gestureSwipeEnabled: true };
}

export function evaluateSwipeAction(startX, endX, book, config) {
  if (typeof startX !== 'number' || typeof endX !== 'number' || !Number.isFinite(startX) || !Number.isFinite(endX)) {
    throw new TypeError('Swipe coordinates must be finite numbers.');
  }
  if (!book || typeof book.id !== 'string' || book.id.trim() === '') {
    throw new TypeError('Book must include a non-empty string id.');
  }

  const deltaX = endX - startX;
  const threshold = config.touch.swipeThresholdPx;

  if (deltaX >= threshold) {
    return book.available
      ? { action: 'borrow', bookId: book.id, maxLoanDays: config.library.maxLoanDays }
      : { action: 'none', reason: 'Book is currently checked out.' };
  }
  if (deltaX <= -threshold) {
    return !book.available
      ? { action: 'return', bookId: book.id }
      : { action: 'none', reason: 'Book is already in the library.' };
  }
  return { action: 'none', reason: 'Swipe distance below threshold.' };
}
