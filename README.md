# Lokesh Rawat — Portfolio

Portfolio of Lokesh Rawat, a 3D artist in Hyderabad. It covers 2 years of in-house product animation and renders at Keus, plus personal work with Gaussian splatting, Unreal Engine and AI.

**Live site:** https://blueend07.github.io/portfolio/

## What's on the site

| Section | What it shows |
| --- | --- |
| **Work** | The Keus case study (consoles, wireless, spaces) and personal projects: Blender Pills and Pixel-Art Game House |
| **Splats** | Three Gaussian splats you can fly through right on the homepage (Keus Office, Game Area, Night Ride) |
| **Renders** | Personal render studies. Each one opens its own project page |
| **AI corner** | A separate card for the hidden "NSFC" page of AI experiments |
| **About / Contact** | A short bio and how to get in touch |

## How it's built

It's a plain static site: HTML, CSS and a little JavaScript, with no framework and no build step. GitHub Pages serves it straight from the `main` branch.

```
index.html                  homepage (Work, Splats, Renders, AI corner, About, Contact)
projects/
  keus.html                 Keus case study (consoles · wireless · spaces)
  splats.html               all Gaussian splats on one page
  night-ride-splat.html     Night Ride behind the scenes
  game-area-splat.html      Game Area (ping-pong deck) behind the scenes
  not-safe-for-creatives.html   AI experiments (NSFC)
  <id>.html                 one page per render / ArtStation project
assets/
  case.css                  shared styles for project pages
  motion.js                 lazy-loads and plays looping videos
  lightbox.js               click-to-zoom for images
  work/   lab/   nsfc/   artstation/   images and videos
```

## Viewing it locally

Open `index.html` in a browser. You don't need a server.

## Adding things

Most homepage content comes from short lists at the bottom of `index.html`.

- **A personal render:** add a line to `RENDERS`, e.g. `{img:"assets/artstation/ID_0.jpg", title:"Name"}`, and create a matching `projects/ID.html`.
- **A new splat:** publish it in SuperSplat. The scene page is `https://superspl.at/scene/XXXX` and the embed is `https://superspl.at/s?id=XXXX`. Add a line to `SPLATS` in `index.html` (id, title, poster), save the poster in `assets/lab/`, and copy one of the sections in `projects/splats.html` too.
- **Looping video:** use `<video class="loop" data-src="clip.mp4" poster="clip.jpg" muted loop playsinline preload="none">`. `motion.js` loads it only when it scrolls into view.

### Preparing media

Keep files small so the site stays fast:

```bash
# video: no audio, 1280 wide (720 for portrait), web-friendly
ffmpeg -i in.mp4 -an -vf scale=1280:-2 -c:v libx264 -crf 26 -preset slow -pix_fmt yuv420p -movflags +faststart out.mp4
# poster frame
ffmpeg -ss 2 -i out.mp4 -frames:v 1 -q:v 3 out.jpg
# image
magick in.png -resize 1600x -strip -quality 84 out.jpg
```

## Publishing

Push to `main`. GitHub Pages redeploys in about a minute. Browsers can keep an old copy for up to 10 minutes, so use **Ctrl + Shift + R** to see changes right away.

---

© 2026 Lokesh Rawat. All artwork is my own unless marked otherwise. The AI experiments are on the NSFC page.
