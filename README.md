[![Rang Lab · a live color contrast tool](assets/cover.svg)](https://ghorror664-crypto.github.io/rang-lab/)

# Rang Lab

[Open the studio](https://ghorror664-crypto.github.io/rang-lab/) · [Read the math](colors.js) · [Run history](https://github.com/ghorror664-crypto/rang-lab/actions)

Preview a color pair on editable type, swap foreground and background, share the pair by URL or export CSS variables. The studio runs entirely in your browser.

## Try two neighboring grays

Pick a pair to see how a small change crosses the normal-text AA threshold.

| Text on white | Contrast | Normal text |
| --- | --- | --- |
| [#767676](https://ghorror664-crypto.github.io/rang-lab/#767676-ffffff) | 4.54 to 1 | Pass |
| [#777777](https://ghorror664-crypto.github.io/rang-lab/#777777-ffffff) | 4.48 to 1 | Fail |

The tool converts opaque sRGB values to relative luminance. It uses the unrounded ratio for the verdict and rounds only the displayed number. It does not evaluate gradients, transparency or the accessibility of an entire page.

## Local development

Open `index.html` directly or serve this folder with `python -m http.server 8000 --bind 127.0.0.1`. Use the hosted version to share links with other people. The URL fragment contains only the two colors.

```sh
node test.js
node --check ui.js
```

The tests use Node 22 and cover symmetry, black and white, boundary values and malformed links.
