# Nova Book — 3D Product Showcase

An original, scroll-driven 3D product page for **Nova Book**, a fictional laptop from the fictional brand **Nova**. Built as a portfolio piece to show 3D web graphics, scroll-linked animation, and careful asset loading.

> **Fictional product.** Nova and Nova Book are made up for this demo. This project is not affiliated with or endorsed by Apple Inc. or any other company. The page layout follows the style of the big-tech product launch pages that inspired it, but all branding, copy and icons here are original.

## Tech stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/), [Geist](https://vercel.com/font) via `next/font`
- **3D:** [Three.js](https://threejs.org/), [React Three Fiber](https://docs.pmnd.rs/react-three-fiber), [Drei](https://docs.pmnd.rs/react-three-drei)
- **Animation:** [GSAP](https://gsap.com/) and ScrollTrigger
- **State:** [Zustand](https://zustand-demo.pmnd.rs/)

## Features

- **Interactive 3D model:** a GLB laptop you can spin, recolor and resize (14" / 16"), lit with drei `Environment` and `Lightformer`s.
- **Scroll-driven storytelling:** GSAP timelines pin sections and sync the laptop's on-screen video to the scroll position.
- **Masked video reveal:** a full-screen video zooms out through a star-shaped mask.
- **Typed components:** typed props, store and animation hooks.

## Getting started

```bash
git clone https://github.com/greg-motion-dev/3d-showcase-website.git
cd 3d-showcase-website
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Assets

- Source and original media live in `/raw-assets`, which is git-ignored and never deployed.
- Only optimized files go in `public/`.

## Credits

- **3D laptop model:** “macbook pro M3 16 inch 2024” by [jackbaeten](https://sketchfab.com/jackbaeten) on [Sketchfab](https://sketchfab.com/3d-models/macbook-pro-m3-16-inch-2024-8e34fc2b303144f78490007d91ff57c4), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). **Modified:** the manufacturer logo geometry and the screen wallpaper texture were removed. The file was renamed `laptop.glb`, and it is shown with original fictional branding.
- **Showcase video:** from [Pexels](https://www.pexels.com/) ([Pexels license](https://www.pexels.com/license/)).
- **Technique:** this project follows a GSAP + React Three Fiber 3D product-page tutorial. The branding, copy and icons were rewritten as original work.

---

_Portfolio demo by [Greg T.](https://greg-t-portfolio.vercel.app) · [GitHub](https://github.com/greg-motion-dev)_
