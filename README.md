# OurCity — The Directorate

An interactive, gamified 3D city for personal organization, productivity and long-term planning.

**Version 0.15 | Assignment snapshot**

![OurCity civic square](assets/square.webp)

OurCity turns a personal organizer into a fictional city. Buildings and elevator floors lead to different workspaces; the map is optional, and all departments are accessible through the navigation menu.

## Run the project

No build tools or installation are required.

1. Download the repository using **Code → Download ZIP** and extract it.
2. Open `index.html` in a modern browser, or run a local HTTP server from the project folder for a more stable browser storage origin:
   ```sh
   python -m http.server 8000
   ```
   Open http://localhost:8000.
3. Use the city, department menu and elevators to explore. Internet access is optional for the offline map; the enhanced WebGL renderer loads Three.js from a CDN.

## Features

- Interactive 3D city with aerial and street-level camera controls, civic square, railway, river and bridges.
- Four selectable seasonal landscapes, day/night sky and configurable sunrise and sunset.
- Custom buildings, architecture, exterior colors, orientations, floors, room images and workspaces.
- Task management, weekday routines, calendar, long-term sticky-note boards and rewards.
- Editable personnel profiles, notebooks, resources, inventory and custom databases.
- Local persistence through localStorage and IndexedDB, plus JSON backup and restore.

## Technology

HTML, CSS and vanilla JavaScript. The city uses original procedural geometry shared by an offline Canvas 2D perspective renderer and an optional Three.js WebGL renderer. See `BLUEPRINT.md` for the design and `ASSET_CREDITS.md` for asset provenance.

## Controls

- Click the map to focus; right-click and drag to look around.
- Use the mouse wheel to zoom and WASD or arrow keys to move.
- Choose **Square** or **Railway** for direct views of those districts.
- Expand **Landscape & seasons** or **Sky & time settings** to change the atmosphere.
- Open a building and use its elevator to access rooms and workspaces.

## Privacy and limitations

The application starts with empty records. No personal backup, profile information, notes, uploaded images or credentials are included in this repository. Data remains in the browser rather than being uploaded by the application; storage is not encrypted, and cross-device sync is not implemented. Third-party CDN resources and optional external news links require internet access. Export a backup before changing browsers, folders or versions, and keep private JSON backups out of GitHub.

The city is stylized procedural 3D, not photorealistic. The train is stationary, seasons are manually selected, and the welcome version does not include actual push notifications, live weather or verified embedded news feeds. JavaScript syntax and simulated browser storage, camera, editor and offline render tests were checked. Live browser/WebGL testing remains outstanding.

This project was designed and developed with AI assistance. The assignment snapshot preserves v0.15; future improvements can be committed to the main development branch.
