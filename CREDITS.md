# Credits

Procedural 3D geometry, screen textures, SVG illustrations, and UI components in this project are generated in code for Devendra Sahu's portfolio.

- **3D body model** (`src/assets/devendra-body.glb`): generated with the **Tripo API** from Devendra Sahu's supplied photo (`Young Man in White Dress Shirt.png`, transparent cutout). A reference-guided image step completed the unseen lower body (trousers and shoes) before Tripo image-to-3D generation, followed by local Blender mesh decimation and texture resizing for web delivery. `src/assets/devendra-cutout.png` is a resized transparent-background cutout of the original uploaded photo.

- **Fonts** (self-hosted in `public/fonts/`): Space Grotesk (Florian Karsten), Inter (Rasmus Andersson), JetBrains Mono (JetBrains) — SIL Open Font License 1.1.
- **Libraries**: React (MIT), Three.js and its official `RoundedBoxGeometry` / `RoomEnvironment` / `GLTFLoader` addons (MIT), Framer Motion (MIT), Lucide React icons (ISC/MIT), Tailwind CSS (MIT).
