# Project Notes & Guidelines

## UI / Card guidelines

- **Card sizing:** Do not adjust the *width* of cards (on the events pages and on this site's pages). If more space is needed, increase the card *height* instead — that is fine.
- **Image fallback:** When an image is not available, show a styled placeholder — NOT the plain `no-image.png`. That asset is white-on-white against white cards (disappears) and, when rendered with `resizeMode="cover"` to fill a card, its small glyph blows up and gets cropped into a corner. Use the shared `ImagePlaceholder` component (brand ocean gradient + a configurable Ionicons icon) at `tourkokan-v2/src/Components/Common/ImagePlaceholder.js`. Pass `icon="calendar-outline"` for events, `icon="image-outline"` (default) for places/sites, and size it via the container `style` you pass (not `resizeMode`).
