# Rang Lab
Open **index.html** in a browser. Pick two colors, edit the headline, swap the pair or download CSS custom properties. No build step or external requests.

The tool converts opaque sRGB inputs to relative luminance and compares the unrounded ratio with text contrast thresholds. It does not assess gradients, transparency or overall page accessibility.

Run `node test.js` with Node 22 to check symmetry, extremes and adjacent gray values near the normal-text AA cutoff.
