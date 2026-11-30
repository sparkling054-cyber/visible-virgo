# Web font setup

The site now uses these font families:

- **Klee One** — soft handwritten accent text
- **Sawarabi Gothic** — Japanese reading/body text
- **LINE Seed JP** — navigation, controls, and UI
- **Motoya Aporo** — configured as the preferred display-heading family, with Klee One as the current fallback

Klee One, Sawarabi Gothic, and LINE Seed JP are loaded from Google Fonts.

No Motoya Aporo font file was included in the uploaded archives. The CSS therefore names `Motoya Aporo` first, but visitors will see the fallback until a properly licensed web-use method/file is provided. Please do not copy a desktop font file into `public/` without confirming that the license permits website font delivery. Motoya's published license distinguishes image-rendered web use from web/server-font delivery; confirm the specific intended implementation with Motoya.

When a licensed web font is available, add the approved font asset under `public/fonts/` and configure its exact `@font-face` declaration in `src/styles/global.css`.
