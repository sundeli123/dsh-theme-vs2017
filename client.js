/**
 * VS2017 Dark (Visual Studio - C/C++) palette for the Harness dark theme.
 *
 * Two layers, on purpose:
 *
 * 1. SURFACE — the semantic alias tokens that actually paint the window
 *    (`--dsw-alias-bg-base`, `--dsw-specific-sidebar-fill`, …), pinned to
 *    literal greys. `ctx.theme.exportInspectTokens()` publishes these as a
 *    fixed contract with a description and a CSS variable, while the raw
 *    `--dsw-static-*` scale is reported as "registered by the current Client
 *    composition" — i.e. the scale is an implementation detail that a DSH
 *    upgrade may renumber, but the aliases are the contract. Pinning the
 *    aliases is what keeps the window looking the same across upgrades.
 *
 * 2. SCALE — `--dsw-static-neutral-bluish-*` remapped as well, so every
 *    surface the alias layer does not name follows along instead of
 *    clashing.
 *
 * Light values repeat Harness' own resolved values, so switching to the light
 * theme looks exactly like stock Harness.
 *
 * Colour intent (the accepted look): one uniform #252526 sheet across the
 * sidebar, the conversation column, the right panel and the status row;
 * #2d2d30 for the composer and bubbles; #37373d for hover/selection; the VS
 * editor black #1e1e1e kept only for reading surfaces (code blocks, document
 * preview); text #d4d4d4 / #a6a6a6 / #8e8e8e.
 */
const SOURCE = 'dsh-theme-vs2017';

/**
 * Layer 1 — semantic surfaces. These are the tokens a DSH upgrade is least
 * likely to rename, and the ones that decide what the window looks like.
 */
const SURFACE = {
  // The uniform sheet: sidebar, conversation column, right panel, status row.
  '--dsw-alias-bg-base': { light: '#ffffff', dark: '#252526' },
  '--dsw-specific-sidebar-fill': { light: '#f9fafb', dark: '#252526' },
  // Stacked surfaces above that sheet.
  '--dsw-alias-bg-layer-1': { light: '#ffffff', dark: '#2a2a2c' },
  '--dsw-alias-bg-layer-2': { light: '#ffffff', dark: '#2d2d30' },
  '--dsw-alias-bg-layer-3': { light: '#ffffff', dark: '#37373d' },
  '--dsw-alias-bg-overlay': { light: '#e9ecf2', dark: '#4e4e4e' },
  // Reading surfaces stay VS editor black so they read as documents, not page.
  '--dsw-alias-bg-document-preview': { light: '#ebeef2', dark: '#1e1e1e' },
  '--dsw-alias-markdown-code-block': { light: '#f9fafb', dark: '#1e1e1e' },
  '--dsw-alias-markdown-code-segment-unselected': { light: '#f1f3f5', dark: '#1e1e1e' },
  // Inline code and cards resolve to the *plain* neutral ramp, which is darker
  // than this page: unpinned they read as a smudge (1.05) or a hole.
  '--dsw-alias-markdown-inline-code': { light: '#fafafa', dark: '#37373d' },
  '--dsw-alias-card-fill': { light: '#fafafa', dark: '#2f2f31' },
  '--dsw-alias-card-fill-hover': { light: '#f5f5f5', dark: '#353537' },
  // Composer / bubbles / selectors.
  '--dsw-specific-bubble': { light: '#edf3fe', dark: '#2d2d30' },
  '--dsw-specific-bubble-highlight': { light: '#d3e2ff', dark: '#3c3c3c' },
  '--dsw-specific-input-major': { light: '#ffffff', dark: '#2d2d30' },
  '--dsw-specific-selector': { light: '#f5f6f7', dark: '#37373d' },
  '--dsw-specific-tip': { light: '#f5f6f7', dark: '#37373d' },
  '--dsw-specific-login-input': { light: '#f9fafb', dark: '#2d2d30' },
  // Floating layers. Nearly opaque on purpose: a dropdown 1.11 away from the
  // page it floats on is invisible, so these lean on their shadow instead.
  '--dsw-alias-hovercard-bg': { light: '#2c2c2e', dark: '#2d2d30' },
  '--dsw-alias-toast-bg': { light: '#353638', dark: '#3c3c3c' },
  '--dsw-alias-tooltip-bg': { light: '#2c2c2e', dark: '#3c3c3c' },
  // Text ladder.
  '--dsw-alias-label-primary': { light: '#0f1115', dark: '#d4d4d4' },
  '--dsw-alias-label-secondary': { light: '#61666b', dark: '#a6a6a6' },
  '--dsw-alias-label-tertiary': { light: '#81858c', dark: '#8e8e8e' },
};

/** Layer 2 — the raw grey scale, so unnamed surfaces follow instead of clash. */
const SCALE = {
  '--dsw-static-neutral-bluish-50': { light: '#f9fafb', dark: '#d4d4d4' },
  '--dsw-static-neutral-bluish-60': { light: '#f5f6f7', dark: '#d4d4d4' },
  '--dsw-static-neutral-bluish-75': { light: '#f1f3f5', dark: '#cdcdcd' },
  '--dsw-static-neutral-bluish-100': { light: '#ebeef2', dark: '#c6c6c6' },
  '--dsw-static-neutral-bluish-150': { light: '#e9ecf2', dark: '#bfbfbf' },
  '--dsw-static-neutral-bluish-200': { light: '#e1e5ee', dark: '#b8b8b8' },
  '--dsw-static-neutral-bluish-300': { light: '#cfd3d6', dark: '#a6a6a6' },
  '--dsw-static-neutral-bluish-400': { light: '#adb2b8', dark: '#8e8e8e' },
  '--dsw-static-neutral-bluish-500': { light: '#979da6', dark: '#7c7c7c' },
  '--dsw-static-neutral-bluish-600': { light: '#81858c', dark: '#626262' },
  '--dsw-static-neutral-bluish-700': { light: '#61666b', dark: '#4e4e4e' },
  '--dsw-static-neutral-bluish-750': { light: '#43454a', dark: '#3c3c3c' },
  '--dsw-static-neutral-bluish-800': { light: '#353638', dark: '#37373d' },
  '--dsw-static-neutral-bluish-850': { light: '#2c2c2e', dark: '#2d2d30' },
  '--dsw-static-neutral-bluish-875': { light: '#232324', dark: '#2a2a2c' },
  '--dsw-static-neutral-bluish-900': { light: '#1b1b1c', dark: '#252526' },
  // Equal to `-900` on purpose: sidebar and reading area share one grey sheet
  // instead of the content column stepping down to editor black.
  '--dsw-static-neutral-bluish-950': { light: '#151517', dark: '#252526' },
  '--dsw-static-neutral-bluish-1000': { light: '#0f1115', dark: '#141414' },
};

const TOKENS = { ...SCALE, ...SURFACE };

/** Surfaces whose dark value must survive even if the theme service is late. */
export const EXPECTED = {
  bgBase: SURFACE['--dsw-alias-bg-base'].dark,
  sidebar: SURFACE['--dsw-specific-sidebar-fill'].dark,
  label: SURFACE['--dsw-alias-label-primary'].dark,
};

window.__ModuleLoader__.load({
  id: SOURCE,
  factory() {
    return {
      inject: ['theme'],
      apply(ctx) {
        const theme = ctx.get !== undefined ? ctx.get('theme') : ctx.theme;
        if (theme === undefined || theme === null) {
          throw new Error('theme-vs2017: the theme service is unavailable');
        }
        ctx.effect(() => theme.overrideTokens(SOURCE, TOKENS), 'theme-vs2017: dark palette');
      },
    };
  },
});
