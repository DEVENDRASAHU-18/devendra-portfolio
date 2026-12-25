# Devendra Sahu — Data Science Portfolio

A dark, interactive 3D portfolio for **Devendra Sahu** (BCA Hons. Data Science, Chandigarh University, 2025–2029), built with React, TypeScript, Tailwind CSS, Framer Motion, Three.js, and Lucide icons.

## Run & build

```bash
npm install
npm run dev      # local dev server (port 3000)
npm run build    # production bundle in dist/
npm run preview  # serve production build locally
```

## Where to edit personal details

Almost all content lives in **`src/data/portfolio.ts`**:

- **Email, degree, batch, location** — `SITE_CONFIG` (email also appears in structured metadata in `index.html`).
- **LinkedIn / GitHub** — pre-configured with your real profile URLs in `SITE_CONFIG.linkedinUrl` and `SITE_CONFIG.githubUrl` (edit them there if they ever change). Set either to to full `https://` profile URLs. Leave them as `''` to keep the honest placeholder cards. Visitors can also preview links locally in the browser via the placeholder card buttons (saved only in that browser's `localStorage`).
- **3D body model** — the About section shows an interactive 3D body model (`src/assets/devendra-body.glb`) generated from Devendra's photo, rendered with a transparent background (no backdrop geometry). Visitors can drag horizontally to rotate 360° or use the Front / Left 3/4 / Right 3/4 / Back view buttons. Replace `src/assets/devendra-body.glb` and the `modelUrl` import in `src/sections/About.tsx` to swap it. The hero section plays the default 3D Data Universe animation without formation or pause controls.
- **Skills** — edit `SKILLS` and `SKILL_CATEGORIES`. There are intentionally no proficiency percentages.
- **Projects** — `SITE_CONFIG.projects` is intentionally `[]` so the section renders the designed empty state. Add real project objects (`title`, `description`, `technologies`, optional `githubUrl`, `liveUrl`, `imageUrl`) to switch automatically to the project grid without redesigning the section.
- **Learning & interests** — `LEARNING_TOPICS` and `INTERESTS` arrays.

## Contact form behavior

The site is a static frontend with no mail server. The form validates Name, Email, Subject, and Message inline, then prepares an explicit `mailto:` draft to `devsahu3415@gmail.com` plus a "Copy message" action. It never claims a message was sent automatically.

## 3D architecture & performance

- Procedural, seeded Three.js hero geometry: custom laptop with a procedural analytics `CanvasTexture` screen, holographic Fresnel sphere, network graph, orbital data bars, Python/math/SQL sprites, voxel-lattice cube, and orbital sculptures. The About body model is a Tripo-generated GLB loaded via `GLTFLoader` in a dedicated `AvatarModel3D` viewer.
- Transparent per-anchor canvases render above card surfaces with **one shared page-level `requestAnimationFrame` scheduler**, `IntersectionObserver` off-screen pausing, capped DPR (`<= 1.5`), `prefers-reduced-motion` support, static CSS poster fallbacks before first frame or on WebGL failure, and full GPU disposal on unmount.
- A seamless 16-second loop (`DURATION = 16`) supports `window.__seek(t)` and `?t=` deterministic capture. Fonts (Space Grotesk, Inter, JetBrains Mono) are self-hosted in `public/fonts/` for zero third-party font requests.
