# Devendra Sahu | Data Science Portfolio

A personal portfolio website for **Devendra Sahu**, a BCA (Honours) Data Science student at Chandigarh University (2025–2029). The site combines a clean, responsive dark interface with interactive 3D visuals and presents education, skills, learning goals, interests, and verified contact links in one place.

## Live Portfolio Website Link

- **Live website:** [https://devendrasahu-18.github.io/devendra-portfolio/](https://devendrasahu-18.github.io/devendra-portfolio/)
- **Source repository:** [https://github.com/DEVENDRASAHU-18/devendra-portfolio](https://github.com/DEVENDRASAHU-18/devendra-portfolio)

The live site is hosted on **GitHub Pages** and automatically deployed from the `main` branch through **GitHub Actions**.

## About the Portfolio

This portfolio is a static single-page React application designed to give recruiters, collaborators, and peers a clear overview of Devendra's academic background, technical skill set, and areas of curiosity.

- **Name:** Devendra Sahu
- **Degree:** BCA (Honours), Data Science
- **University:** Chandigarh University
- **Academic period:** 2025–2029 (expected graduation in 2029)
- **Location:** Odisha, India

LinkedIn and GitHub profile URLs are fixed, read-only values defined in the project's source code (`src/data/portfolio.ts`). Visitors can view and follow these links, but cannot edit or override them through the website interface.

## Technology Stack

| Technology | Role in the project |
| --- | --- |
| **React 19** | Component-based user interface and state management |
| **TypeScript** | Static typing across components and portfolio data |
| **Tailwind CSS** | Utility-first layout, spacing, and responsive styling |
| **Framer Motion** | Scroll-reveal and entrance animations |
| **Three.js** | WebGL 3D hero scenes, procedural sculptures, and 3D model rendering |
| **GLTFLoader** | Loads the interactive 3D body model (`.glb`) in the About section |
| **Lucide React** | Consistent vector icon set |
| **Vite** | Development server and production build tooling |
| **GitHub Actions & GitHub Pages** | Automated build, deployment, and public hosting |

## Key Features

- **3D Data Universe hero:** Procedurally generated Three.js laptop, holographic sphere, network elements, and orbital data bars that respond gently to cursor movement.
- **Interactive 3D body model:** A real-time 3D model in the About section rendered on a transparent canvas. Visitors can drag horizontally to rotate 360 degrees or choose Front, Left 3/4, Right 3/4, and Back presets.
- **Structured academic and skill sections:** Education, categorized skills, learning topics, and personal interests presented with clean cards and subtle tilt interactions.
- **Fixed, read-only social links:** LinkedIn and GitHub cards and footer icons link directly to Devendra's verified profiles. There are no visitor-facing editing dialogs or placeholder buttons.
- **Email card with quick copy:** One-click email link and a Copy button that copies Devendra's email address to the clipboard.
- **Validated contact form:** Client-side validation that prepares an email draft or lets visitors copy their formatted message.
- **Responsive and accessible UI:** Mobile-friendly navigation, keyboard-focus styles, smooth anchor scrolling, and reduced-motion support.

## Installation and Local Setup

### Prerequisites

- **Node.js:** `^20.19.0` or `>=22.12.0` (required by the project's Vite version)
- **npm:** Included with Node.js

### Setup steps

1. Clone the repository:

   ```bash
   git clone https://github.com/DEVENDRASAHU-18/devendra-portfolio.git
   cd devendra-portfolio
   ```

2. Install dependencies (recommended for reproducible installs):

   ```bash
   npm ci
   ```

   You can also use `npm install` for general development.

## Run and Build Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server at `http://localhost:3000` with hot module replacement |
| `npm run build` | Runs TypeScript project checks (`tsc -b`) and builds the production bundle into `dist/` |
| `npm run preview` | Serves the built `dist/` output locally to verify the production build |
| `npm run lint` | Runs ESLint across the project |

To deploy an update, commit and push to the `main` branch. The GitHub Actions workflow in `.github/workflows/deploy.yml` automatically runs `npm ci` and `npm run build` and publishes `dist/` to GitHub Pages.

## Project Structure

```text
devendra-portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml            # GitHub Actions workflow for Pages deployment
├── public/
│   ├── fonts/                    # Self-hosted Space Grotesk, Inter, and JetBrains Mono fonts
│   │   ├── fonts.css             # Local @font-face declarations
│   │   └── *.ttf                 # Local font files
│   ├── .nojekyll                 # Disables Jekyll processing on GitHub Pages
│   └── favicon.svg               # Site favicon
├── src/
│   ├── assets/
│   │   ├── devendra-body.glb      # Interactive 3D body model
│   │   └── devendra-cutout.png    # Transparent fallback poster image
│   ├── components/
│   │   ├── three/
│   │   │   ├── AvatarModel3D.tsx  # 3D body model viewer (GLTFLoader, drag rotation)
│   │   │   └── DataUniverse.tsx   # Procedural Three.js scenes and shared scheduler
│   │   ├── Navbar.tsx            # Responsive navigation bar
│   │   ├── SceneAnchor.tsx       # Reserved canvas region with static poster fallback
│   │   ├── SectionHeader.tsx     # Shared section heading layout
│   │   ├── SkillIcon.tsx         # Skill icon rendering
│   │   └── TiltCard.tsx          # Subtle pointer-responsive card tilt wrapper
│   ├── data/
│   │   └── portfolio.ts          # Centralized site config, links, skills, and projects data
│   ├── lib/
│   │   ├── scroll.ts             # Smooth hash-scroll helper
│   │   └── utils.ts              # Class-name utility helper
│   ├── sections/
│   │   ├── Hero.tsx              # Home section with 3D Data Universe
│   │   ├── About.tsx             # Bio and interactive 3D body model card
│   │   ├── Education.tsx         # Academic background
│   │   ├── Skills.tsx            # Categorized skills showcase
│   │   ├── Projects.tsx          # Projects grid or empty-state showcase
│   │   ├── Learning.tsx          # Current learning topics
│   │   ├── Interests.tsx         # Interests and curiosity areas
│   │   ├── Contact.tsx           # Contact cards and validated message form
│   │   └── Footer.tsx            # Footer navigation and fixed social links
│   ├── App.tsx                   # Top-level section composition
│   ├── index.css                 # Global styles, tokens, and utility classes
│   ├── main.tsx                  # React application entry point
│   └── sceneConfig.ts            # Shared animation constants (DURATION)
├── index.html                    # HTML entry and metadata
├── package.json                  # Dependencies and npm scripts
├── package-lock.json             # Locked dependency versions
├── tailwind.config.js            # Tailwind CSS configuration
├── tsconfig.json                 # TypeScript project references
└── vite.config.ts                # Vite configuration (port, aliases, base path)
```

## Customization Guide

Most personal and content data is centralized in **`src/data/portfolio.ts`**. Edit these values in source code and push to `main` to publish changes:

- **Personal details and contact:** `SITE_CONFIG` fields such as `name`, `location`, `university`, `degree`, `specialization`, `batch`, `graduation`, and `email`. If you change the email address, also check the metadata in `index.html`.
- **Social profile URLs:** `SITE_CONFIG.linkedinUrl` and `SITE_CONFIG.githubUrl`. These are fixed, read-only in the user interface and are not stored in or overridden by browser `localStorage`. Change them only in source code if your profiles ever change.
- **Navigation items:** `NAV_ITEMS` controls the links shown in the navbar and footer.
- **Skills:** `SKILLS` and `SKILL_CATEGORIES` define skill entries and category filters. Proficiency percentages are intentionally not displayed.
- **Learning and interests:** `LEARNING_TOPICS` and `INTERESTS` populate their respective sections.
- **3D body model:** Replace `src/assets/devendra-body.glb` (and update the `modelUrl` import in `src/sections/About.tsx` if the filename changes) to swap the About model.

In `vite.config.ts`, the base path switches automatically to `/devendra-portfolio/` inside GitHub Actions (`process.env.GITHUB_ACTIONS`) and stays relative (`./`) for local builds.

## Projects Section

The Projects section currently displays an honest, designed **empty state** ("In the learning lab") because no project entries have been added yet. No placeholder or fictional projects are shown.

When real projects are ready, add objects to `SITE_CONFIG.projects` in `src/data/portfolio.ts` (typed by `ProjectItem`). Adding one or more entries automatically switches the section from the empty state to a project card grid without a layout redesign.

### Supported project fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `title` | `string` | Yes | Project name |
| `description` | `string` | Yes | Short summary of what the project does |
| `technologies` | `string[]` | Yes | List of technologies used |
| `githubUrl` | `string` | Optional | Link to the source code repository |
| `liveUrl` | `string` | Optional | Link to a live demo |
| `imageUrl` | `string` | Optional | Preview or cover image URL |

Illustrative format (add your own real data):

```ts
projects: [
  {
    title: 'Your Real Project Title',
    description: 'A brief description of your project and what it solves.',
    technologies: ['Python', 'SQL'],
    githubUrl: 'https://github.com/DEVENDRASAHU-18/your-repository',
    // liveUrl: 'https://your-demo-url',
    // imageUrl: 'https://your-image-url',
  },
]
```

## Contact Form Behavior

This portfolio is a **static frontend application** with **no backend email server**.

- The form validates four fields on submit (and on blur once a field has content):
  - **Name:** at least 2 non-whitespace characters
  - **Email:** must match a standard email address format
  - **Subject:** at least 3 non-whitespace characters
  - **Message:** at least 10 non-whitespace characters
- Invalid fields show inline error messages and move keyboard focus to the first invalid input.
- When validation passes, submitting the form **opens a prefilled Gmail Compose window** in a new browser tab addressed to `devsahu3415@gmail.com`. The draft includes the visitor's name, email, subject, and complete message (safely encoded with `URLSearchParams`).
- After validation, two actions remain available:
  - **Open in Gmail:** opens the prefilled Gmail Compose draft in a new browser tab (useful if a browser blocks the tab from opening on submit).
  - **Copy message:** copies the formatted message text to the clipboard.
- **Emails are never sent automatically by the website.** Visitors must review the draft and manually click **Send** in Gmail.

## 3D Architecture and Performance Optimizations

- **Procedural Three.js hero geometry:** `src/components/three/DataUniverse.tsx` generates seeded procedural scenes — a custom laptop with an analytics `CanvasTexture` screen, a holographic Fresnel sphere, network graph clusters, orbital data bars, code/math badge sprites, a voxel-lattice cube, and orbital sculptures. Geometry variation uses a seeded PRNG (`mulberry32`) so scenes render deterministically without relying on unseeded randomness.
- **Interactive 3D body model:** `src/components/three/AvatarModel3D.tsx` loads `src/assets/devendra-body.glb` via Three.js `GLTFLoader` (originally generated from Devendra's photo using the Tripo API, with the unseen lower body reconstructed and meshes decimated for web delivery). It renders on an alpha-transparent WebGL canvas over a circular pedestal with studio lighting from `RoomEnvironment`, soft shadows, smooth drag-to-rotate, and preset view angles. `src/assets/devendra-cutout.png` serves as an instant poster while the model loads and as a non-black fallback if WebGL or model loading fails.
- **Shared animation scheduler:** The `DataUniverse` scenes share a single page-level `requestAnimationFrame` scheduler and a shared pointer state instead of running separate independent loops per canvas. `AvatarModel3D` runs its own viewer loop scoped to its component.
- **IntersectionObserver off-screen pausing:** Both `DataUniverse` and `AvatarModel3D` observe container visibility with `IntersectionObserver` and skip rendering work while off-screen.
- **Capped pixel ratio (DPR):** `DataUniverse` caps `devicePixelRatio` at **1.5** and `AvatarModel3D` caps it at **1.75** to balance sharp rendering and GPU fill-rate cost on high-density screens.
- **Reduced-motion support:** Both 3D components respect `prefers-reduced-motion: reduce` by disabling idle motion and time-stepped animation while still responding to direct user interaction.
- **WebGL fallback:** `SceneAnchor` displays a designed static CSS poster before the first WebGL frame and keeps it on WebGL context failure. The About viewer falls back to the static cutout poster, so sections never render a blank or solid black box.
- **GPU resource cleanup:** On unmount, 3D components cancel animation frames, disconnect observers, dispose geometries, materials, textures, and PMREM environment render targets, dispose the renderer, and remove their canvas elements.
- **Self-hosted fonts:** Space Grotesk, Inter, and JetBrains Mono are served locally from `public/fonts/` via `fonts.css`, avoiding third-party font network requests.
- **16-second animation loop and deterministic capture:** `DURATION` in `src/sceneConfig.ts` is set to **16** seconds and `DataUniverse` loops phases modulo `DURATION` for a seamless cycle. Deterministic inspection is supported via `?t=<seconds>` URL parameters, `window.__seek(t)` (jumps all `DataUniverse` instances to time `t` and draws that frame), and the `window.__SCENE_READY__` readiness flag.

## Connect With Me

- **Email:** [devsahu3415@gmail.com](mailto:devsahu3415@gmail.com)
- **LinkedIn:** [linkedin.com/in/devendra-sahu-29b93b380](https://www.linkedin.com/in/devendra-sahu-29b93b380)
- **GitHub:** [github.com/DEVENDRASAHU-18](https://github.com/DEVENDRASAHU-18)
- **Live Portfolio:** [devendrasahu-18.github.io/devendra-portfolio](https://devendrasahu-18.github.io/devendra-portfolio/)

## Copyright Footer

Copyright © 2026 Devendra Sahu. All rights reserved.

Third-party libraries, fonts, and asset generation credits are listed in [CREDITS.md](./CREDITS.md).
