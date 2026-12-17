// Independent, platform-neutral model of the reference surface passes.
// Units: local art pixels for offsets and extents, seconds for input time.
const clamp = (value, low, high) => Math.max(low, Math.min(high, value));

export function referenceSurfacePose({
  centerX = 0.5, parentX = 0, parentY = 0, hasShadow = true,
  heldOver = false, now = 0, activatedAt = -Infinity, travel = 1,
  embossWorld = 0, artPixelsPerWorldUnit = 20, reducedMotion = false,
} = {}) {
  if (!(Number.isFinite(now) && Number.isFinite(centerX) &&
        Number.isFinite(travel) && travel >= 0 &&
        Number.isFinite(artPixelsPerWorldUnit) && artPixelsPerWorldUnit > 0)) {
    throw new RangeError("Invalid surface pose input");
  }
  const pressed = heldOver || (now >= activatedAt && now - activatedAt < 0.1);
  const pX = (2 * clamp(centerX, 0, 1) - 1) * 1.5;
  const pY = -1.5;
  const shift = pressed && !reducedMotion ? 1.5 * travel : 0;
  const anchor = {
    x: parentX + (hasShadow && !reducedMotion ? 0.4 * pX : 0),
    y: parentY + (hasShadow && !reducedMotion ? 0.4 * pY : 0),
  };
  const face = {x: anchor.x - pX * shift, y: anchor.y - pY * shift,
    scale: pressed && !reducedMotion ? 0.985 : 1};
  // The source collapses shadow separation on press. It remains a distinct
  // paint pass, with no blur and no effect on the authoritative input box.
  const projection = pressed && !reducedMotion ? 0 : 1.5;
  const shadow = hasShadow ? {
    x: face.x - (reducedMotion ? 0 : pX) * projection, y: face.y - pY * projection,
    scale: 0.98, alphaMultiplier: 0.3,
  } : null;
  return {
    pressed, face, shadow,
    emboss: {x: face.x, y: face.y + Math.max(0, embossWorld) * artPixelsPerWorldUnit},
    ink: {x: face.x, y: face.y, shadowX: reducedMotion ? 0 : -0.5 * pX,
      shadowY: -0.5 * pY, shadowScale: 0.97, alphaMultiplier: 0.3},
  };
}

export function referenceFocus(secondsSinceFocus, reducedMotion = false) {
  const t = Math.max(0, secondsSinceFocus);
  const flare = reducedMotion ? 0 : 50 * Math.max(0, 0.3 - t) ** 2;
  return {outlineArtPixels: 1.5 + flare, fillAlpha: 0.2 * flare};
}

export function referenceCornerUnit(widthWorld, heightWorld, override) {
  if (override !== undefined) return override;
  const span = Math.min(widthWorld, heightWorld);
  return span > 3.5 ? 0.8 : span > 0.3 ? 0.6 : 0.15;
}

export function progressFill(value, maximum) {
  if (!Number.isFinite(value) || !Number.isFinite(maximum) || maximum <= 0) return 0;
  return clamp(value / maximum, 0, 1);
}
