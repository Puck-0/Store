# ASport Arabic Display

Condensed, ultra-heavy Arabic display face made to sit next to Anton (the Latin headline font).
Built from Cairo (SIL Open Font License 1.1, Copyright 2016 The Cairo Project Authors): Black weight
(wght 1000), outlines condensed to 74% in width and stretched 112% in height, all OpenType Arabic
shaping (GSUB/GPOS) kept and rescaled. Renamed, as the OFL asks for modified versions.

    python3 build.py 0.74 out.ttf 1.12      # width factor, output, height factor

Output goes to `public/fonts/asport-arabic-display.woff2` (convert the TTF with fontTools, flavor woff2).
Used only for Arabic `.display` headlines and h1/h2 (see `globals.css`).
