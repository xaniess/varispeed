# varispeed design decisions

Inherits [the shared lūtera product guidelines](lutera_product_guidelines.md) and the approved [xmvolta v0.2.0 glass treatment and typography](https://github.com/xaniess/xmvolta/blob/main/DESIGN_DECISIONS.md).

## 0.4.0 material and layout

- Keep varispeed’s established warm ivory, parchment, champagne, silver and graphite palette. Use a single light acrylic enclosure with cool silver edges and restrained amber illumination. Native Windows Acrylic is configured; an opaque ivory browser fallback is used for visual review. Do not import xmvolta’s dark palette. Actual translucency, native resizing and compositor performance need Windows testing.
- Bundle EB Garamond for display, Space Grotesk for interface text and DM Mono for measurements, using the same roles as xmvolta. No remote fonts.
- Retain the two-tone `varispeed.` title, full doorway crown and one centered lowercase `lūtera` wordmark. Put Updates beside the native window controls in the header.
- Keep the transport, collection, Add tracks rail and header fixed while the studio scrolls independently. Use fine separators instead of a stack of floating cards.
- Treat the two actual audio envelopes as the main visual subject. Use muted silver-green for A, deeper graphite-green for B and an explicit active listening outline. Keep amber reserved for ambient light. Preserve the shared time scale, end alignment, timestamps, Detail and Natural views.
- Use a circular illuminated playback control, accessible icons, explicit A/B and monitoring state, and consistent input geometry. Respect reduced motion. No horizontal overscroll.
- Keep exact-cent resampling, reference estimation, preview caching, audio crossfades, pan cue, local-only processing, export naming and signed updater behavior unchanged.
- Keep screenshots labeled as simulated frontend states until tested on Windows. No private audio or filenames in documentation.
