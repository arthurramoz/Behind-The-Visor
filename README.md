<div align="center">
  <img src="public/brand/icon.svg" alt="Behind the Visor logo" width="72" />

# Behind the Visor

An interactive hero that reveals a racing helmet as you move the cursor or your finger.

**[See it live](https://behind-the-visor.vercel.app)**

[![CI](https://github.com/arthurramoz/Behind-The-Visor/actions/workflows/ci.yml/badge.svg)](https://github.com/arthurramoz/Behind-The-Visor/actions/workflows/ci.yml)

</div>

![A pilot whose helmet appears under a moving orange shape, followed by the settings screen with three color scenes](docs/images/demo.webp)

## About

Two photos of the same pilot share one frame. A shape follows the pointer, and inside it the helmet, the background color and the title all change at once.

I built it to practice WebGL, motion and image performance in a real, published page. The interface is in Portuguese.

## Features

- **Fluid reveal** with a crisp, organic edge and a trail that stretches like a drop of liquid, for mouse and touch
- **Parallax** that tilts the pilot as the pointer moves, with the helmet locked to the face
- **A shape that never sits still**: it grows as it nears the pilot's head, shrinks away when the pointer rests, then drifts across the screen until the pointer moves again
- **The real Interlagos circuit behind the pilot**: its asphalt outline is drawn in a loop, braking into the corners and speeding up on the straights while the trail fades. It is always a close shade of the color behind it, in every palette and inside the shape
- **Title that changes color** only where the shape passes over it
- **Settings as scenes**: the screen pours down in liquid layers and shows one panel per palette. The chosen one grows, pushes the others aside and previews every choice with a shape that moves on its own
- **Rounded buttons** that the same fluid shape fills on hover
- **Three palettes**, three reveal sizes and two trail lengths, saved in the browser
- **Responsive layout** for phones, tablets and wide screens

| Settings                                     | Sunset palette                            | Runway palette                            |
| -------------------------------------------- | ----------------------------------------- | ----------------------------------------- |
| ![Settings screen](docs/images/settings.png) | ![Sunset palette](docs/images/sunset.png) | ![Runway palette](docs/images/runway.png) |

<div align="center">
  <img src="docs/images/phone.png" alt="Behind the Visor on a phone" width="260" />
</div>

## Engineering challenges

### The edge broke on phones

On a real phone, the edge of the shape split into squares. The noise that bends it was calculated in the shader, and each GPU rounds those numbers differently. I reproduced the error on a computer by adding a tiny rounding difference, then moved the random values to a small texture that the shader only reads. Neighboring cells now always match.

### The address bar moved the page

Phone browsers can hide the address bar while a full-screen area scrolls, which left the home screen out of place after closing the settings. Now the settings scroll inside their own area, and page heights use `svh` units.

### Sharp photos without a heavy page

Each photo comes in five sizes, from 960 to 3840 pixels wide, and the browser downloads the one that fits the screen. The canvas redraws only the area around the shape.

## Accessibility

- Follows the system setting for reduced motion
- Settings work with the keyboard: `Esc` closes the screen and focus returns to the button that opened it
- Visible keyboard focus, and the page behind the settings is hidden from screen readers
- Without WebGL, the page still shows the pilot and the title

## Tech stack

- [Next.js 15](https://nextjs.org) with the App Router, React 18 and TypeScript
- WebGL with a custom GLSL shader, without a 3D library
- [GSAP](https://gsap.com) for motion
- [styled-components](https://styled-components.com) with a typed theme
- [Vitest](https://vitest.dev) and [Testing Library](https://testing-library.com)
- GitHub Actions for checks on every pull request, and [Vercel](https://vercel.com) for deployment

## Running locally

Requires Node.js 22 and Yarn 1.

```bash
git clone https://github.com/arthurramoz/Behind-The-Visor.git
cd Behind-The-Visor
yarn install
yarn dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command          | What it does                  |
| ---------------- | ----------------------------- |
| `yarn dev`       | Starts the development server |
| `yarn build`     | Creates the production build  |
| `yarn test`      | Runs the automated tests      |
| `yarn typecheck` | Checks the types              |
| `yarn lint`      | Checks the code style         |

## Project structure

```text
src/
├── app/           Page, metadata and layout
├── components/
│   ├── Logo/        Brand
│   ├── RaceTrack/   Interlagos outline, lap timing and drawing
│   ├── RevealHero/  WebGL renderer, shaders, trail and pointer events
│   ├── Settings/    Color scenes, live preview and motion
│   ├── Signature/   Author link
│   └── FluidButton/ Rounded button with the fluid fill
├── data/          Track outline
├── hooks/         Settings state
├── services/      Saves and validates the settings
├── styles/        Theme and global styles
└── utils/         Settings options and site address
```

To adjust the effect, change the values in [`src/components/RevealHero/config.ts`](src/components/RevealHero/config.ts).

## Credits

- The pilot is fictional. The photos were generated and enlarged with AI, then retouched and aligned for the effect.
- The interaction was inspired by the [Lando Norris website](https://landonorris.com). The code, images and brand here are original.
- The Interlagos outline in `src/data/interlagos.json` is derived from [OpenStreetMap](https://www.openstreetmap.org/copyright) data, © OpenStreetMap contributors, and is available under the [ODbL](https://opendatacommons.org/licenses/odbl/1-0/).

## License

Copyright © 2025-2026 Arthur Moreira Ramos. All rights reserved. The code is public for viewing and portfolio purposes only. See [LICENSE](LICENSE).

---

Built by **Arthur Moreira Ramos** · [Portfolio](https://www.arthur-moreira-ramos.com.br) · [LinkedIn](https://www.linkedin.com/in/arthur-moreira-ramos/) · [GitHub](https://github.com/arthurramoz)
