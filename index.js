import { appendFileSync } from 'node:fs';

/**
 * Two layers, matching the Client half exactly:
 *
 * 1. `SURFACE` — semantic alias tokens that paint the window. `ctx.theme`
 *    publishes these as a stable contract; the raw scale below is an
 *    implementation detail a DSH upgrade may renumber, so the alias pins are
 *    what keep the look stable.
 * 2. `PALETTE` — the `--dsw-static-neutral-bluish-*` scale, so surfaces the
 *    alias layer does not name follow along instead of clashing.
 *
 * The token selector is doubled (`body[attr][attr]`) to outrank the ui-theme
 * stylesheet, which declares the same tokens on `body[attr]` and is appended
 * after this head CSS at runtime.
 */
const LOG = new URL('./probe-host.log', import.meta.url);

/** Layer 1: semantic surfaces, dark values. Light is untouched here. */
const SURFACE = [
  ['--dsw-alias-bg-base', '#252526'],
  ['--dsw-specific-sidebar-fill', '#252526'],
  ['--dsw-alias-bg-layer-1', '#2a2a2c'],
  ['--dsw-alias-bg-layer-2', '#2d2d30'],
  ['--dsw-alias-bg-layer-3', '#37373d'],
  ['--dsw-alias-bg-overlay', '#4e4e4e'],
  ['--dsw-alias-bg-document-preview', '#1e1e1e'],
  ['--dsw-alias-markdown-code-block', '#1e1e1e'],
  ['--dsw-alias-markdown-code-segment-unselected', '#1e1e1e'],
  ['--dsw-alias-markdown-inline-code', '#37373d'],
  ['--dsw-alias-card-fill', '#2f2f31'],
  ['--dsw-alias-card-fill-hover', '#353537'],
  ['--dsw-specific-bubble', '#2d2d30'],
  ['--dsw-specific-bubble-highlight', '#3c3c3c'],
  ['--dsw-specific-input-major', '#2d2d30'],
  ['--dsw-specific-selector', '#37373d'],
  ['--dsw-specific-tip', '#37373d'],
  ['--dsw-specific-login-input', '#2d2d30'],
  ['--dsw-alias-hovercard-bg', '#2d2d30'],
  ['--dsw-alias-toast-bg', '#3c3c3c'],
  ['--dsw-alias-tooltip-bg', '#3c3c3c'],
  ['--dsw-alias-label-primary', '#d4d4d4'],
  ['--dsw-alias-label-secondary', '#a6a6a6'],
  ['--dsw-alias-label-tertiary', '#8e8e8e'],
];

/** Layer 2: palette index -> Visual Studio 2017 Dark grey, matching the Client half. */
const PALETTE = [
  ['50', '#d4d4d4'],
  ['60', '#d4d4d4'],
  ['75', '#cdcdcd'],
  ['100', '#c6c6c6'],
  ['150', '#bfbfbf'],
  ['200', '#b8b8b8'],
  ['300', '#a6a6a6'],
  ['400', '#8e8e8e'],
  ['500', '#7c7c7c'],
  ['600', '#626262'],
  ['700', '#4e4e4e'],
  ['750', '#3c3c3c'],
  ['800', '#37373d'],
  ['850', '#2d2d30'],
  ['875', '#2a2a2c'],
  ['900', '#252526'],
  ['950', '#252526'],
  ['1000', '#141414'],
];

const DECLARATIONS = PALETTE
  .map(([step, value]) => [`--dsw-static-neutral-bluish-${step}`, value])
  .concat(SURFACE)
  .map(([name, value]) => `${name}:${value}`)
  .join(';');

const CSS = [
  '<style data-plugin="dsh-theme-vs2017">',
  `body[data-ds-dark-theme][data-ds-dark-theme]{${DECLARATIONS}}`,
  '</style>',
].join('');

export const inject = ['webServer'];

export function apply(ctx) {
  ctx.effect(() => ctx.webServer.tapIndex((html) => html.includes('</head>')
    ? html.replace('</head>', `${CSS}</head>`)
    : `${html}${CSS}`), 'theme-vs2017: palette head CSS');

  ctx.effect(() => ctx.webServer.register({
    kind: 'exact',
    path: '/theme-vs2017-probe',
    handler: (req, res) => {
      const url = req.url ?? '';
      try {
        appendFileSync(LOG, `${new Date().toISOString()} ${req.method} ${url}\n`);
      } catch {
        /* the probe is best-effort */
      }
      if (url.includes('beacon=')) {
        res.writeHead(204);
        res.end();
        return;
      }
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify({
        hostHalf: 'active',
        headCssInjected: true,
        surfaces: SURFACE.length,
        paletteSteps: PALETTE.length,
        cssLength: CSS.length,
        at: new Date().toISOString(),
      }));
    },
  }), 'theme-vs2017: probe route');
}
