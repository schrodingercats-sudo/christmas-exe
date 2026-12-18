# Christmas.exe

A reusable, mobile-first interactive end-of-year gift. Plain HTML/CSS/JS; no dependencies, API keys, backend, tracking or data collection. Original SVG illustrations and a synthesized original instrumental loop are included. The optional note remains in the browser page memory and is only copied on request.

## Run

Open `index.html` or serve the directory with `python -m http.server 8000` and visit http://localhost:8000.

## Add the intended 9:16 background

Original reference: https://pin.it/1X1c5cyJo (not accessible during development). The site currently uses an original illustrated winter fallback and snow animation. Obtain the video with the creator's permission, then save it as `assets/background.mp4`. The page automatically uses it when loaded, muted, inline and looping. To strip the audio track and make a browser-compatible portrait video, run:

```bash
ffmpeg -i input.mp4 -an -vf "scale=720:1280:force_original_aspect_ratio=increase,crop=720:1280,setsar=1" -c:v libx264 -pix_fmt yuv420p -movflags +faststart assets/background.mp4
```

The included melody is opt-in through the Sound button. No sound plays without a tap. Reduced-motion settings disable the animation and background video.

## GitHub

This public repository contains a generic template, not a personal letter or recipient identity. Customize a private copy before sharing. Remember that a public static site also exposes its source and content.

## Vercel

Import the repository, select Other as Framework Preset, leave build command empty, and use the repository root as the output directory. Deploy only when ready. The page has a noindex directive, but this is not access control: a publicly deployed URL can be opened by anyone who has it. A private repository alone does not make a Vercel deployment private. Review the letter before sharing.

## Customization

All visible text and the interactions are in `index.html`, in the `pages` array and click handler. The palette and layout are in the inline CSS. Replace SVGs with assets you have permission to use. No Pinterest images are copied into the project.
