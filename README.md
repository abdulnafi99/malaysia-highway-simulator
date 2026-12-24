# Malaysia Highway Simulator — Starter 0.1

A Three.js + Vite browser/PWA driving prototype. The current world is a **procedural demo road**, not a surveyed Taiping–Kuala Lumpur map. The vehicle is a generic hatchback proxy with approximate compact-car proportions, not an official Perodua Axia model.

## Requirements
- Node.js 20+
- npm
- Modern browser with WebGL2

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Production build
```bash
npm run build
npm run preview
```
Deploy the generated `dist/` folder to Vercel or another static host.

## Controls
- W / Up: accelerate
- S / Down: brake
- A,D / Left,Right: steer
- C: switch follow-camera distance
- Touch controls appear on narrow screens

## Project map
- `src/main.js`: renderer, game loop and vehicle movement
- `src/world/createWorld.js`: procedural demo environment
- `src/vehicles/axiaProxy.js`: temporary procedural hatchback
- `src/systems/input.js`: keyboard and touch input
- `src/systems/followCamera.js`: third-person camera
- `src/map/loadGeoJSON.js`: basic local GeoJSON road loader
- `data/roads.geojson`: placeholder data file

## Next: real Taiping–Kuala Lumpur geography
1. Obtain an OpenStreetMap Malaysia extract from Geofabrik:
   https://download.geofabrik.de/asia/malaysia-singapore-brunei.html
2. Use QGIS or `osmium-tool` to clip the extract to the Taiping–Kuala Lumpur corridor and export the selected road features as GeoJSON.
3. Preserve OSM attribution and comply with ODbL. Review the OSM copyright page:
   https://www.openstreetmap.org/copyright
4. Use a local projected coordinate reference system (for example a suitable UTM zone) for processing and convert coordinates into a local game origin.
5. Replace the simple tube-based road loader with a road-mesh builder that calculates road width, lane count, junctions, ramps, bridges, elevation and banking from OSM tags and elevation data.
6. Partition the route into streamed world chunks. Do not load the entire corridor into one Three.js scene.
7. Add terrain elevation from a properly licensed DEM source; OSM road geometry alone does not provide accurate terrain height.

## Important engineering gaps (intentional)
This starter is a playable movement/rendering foundation, not a finished driving simulator:
- No realistic vehicle dynamics, collision response or suspension yet.
- Rapier is included as a dependency for the next physics milestone but is not wired into the prototype.
- No real map data is bundled. `roads.geojson` is an empty template.
- No official Perodua model, logos, textures or branded assets are bundled.
- No toll pricing, traffic feed, live CCTV or official PLUS API integration.
- Service worker caches the app shell and same-origin GET responses; it does not make the full world available offline.
- Firebase is not configured. Add it only when accounts and cloud saves are implemented.

## Data and licensing
OpenStreetMap data is licensed under ODbL. Include visible attribution in-game and review obligations before distributing a derived database. Check licenses for every 3D model, texture, sound and elevation dataset. Do not scrape or redistribute proprietary map tiles.
