# ADR-002 — Shadow DOM for Widget Isolation

**Status:** Accepted
**Date:** 2026-05-22
**Deciders:** Rewire Next Innovations

---

## Context

The widget will be embedded on third-party websites with wildly varying CSS frameworks and global styles. We need the widget to be visually stable regardless of the host page's CSS, and we must ensure the widget's own styles do not leak out and break the host page.

---

## Decision

Render the entire widget inside a Shadow DOM root attached to a host `<div>` injected by the script tag. All widget styles are scoped inside the shadow root.

```js
const host = document.createElement('div');
document.currentScript.insertAdjacentElement('afterend', host);
const shadow = host.attachShadow({ mode: 'closed' });
// Mount Preact app into shadow
```

---

## Consequences

- **Positive:** Complete CSS isolation — no bleed in either direction. Works on WordPress, Webflow, React SPAs, plain HTML.
- **Negative:** Shadow DOM `mode: 'closed'` makes browser DevTools inspection harder. Some polyfills may be needed for older browsers if support is required.
- **Neutral:** Third-party scripts that try to inspect the widget DOM (e.g., accessibility auditors) may be unable to reach it.

---

## Alternatives Considered

- `<iframe>` — stronger isolation but cannot resize to content, cross-origin analytics events are complex, and the video URL would need CORS headers.
- CSS Modules / BEM scoping only — rejected; does not protect against aggressive host-page resets (e.g., `* { box-sizing: border-box; color: red; }`).
