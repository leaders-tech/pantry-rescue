# Pantri

**Find recipes with what you have.**

**Live app:** https://leaders-tech.github.io/pantry-rescue/

A responsive dinner finder for the Pantry Rescue school project. Tick ingredients you have and see what you can cook, or exactly what is missing. All ten recipes and every feature work without signing in.

## Run locally

Requires Node.js 22 or later. No dependencies to install.

```sh
npm run dev
```

Open the printed URL, normally http://127.0.0.1:4173. Use an HTTP server rather than opening `index.html` directly, because the app uses JavaScript modules.

```sh
npm run check
npm run build
```

The build produces `dist/` containing only public website files. Serve the production output with `SERVE_DIR=dist npm start`.

## What's inside

- HTML, responsive CSS, and browser JavaScript; no database, sign-in, external API, or paid service.
- Pantri wordmark with a leaf above the i, ten locally hosted AI-generated dish photos, and eight featured dishes on the conveyor. The conveyor and full cookbook load small WebP previews. Opening a recipe loads its full photograph.
- The menu includes egg fried rice, tomato scrambled eggs, tomato rice, cheesy pasta, garlic pasta, tomato pasta, nori rice rolls, California rolls, cheese pizza and apple hand pies.
- All ten recipes appear together. Ready dishes come first. Within each group, dishes using more checked ingredients rank higher, with fewer missing ingredients breaking ties. A starred ingredient takes priority among ready dishes. A lock marks dishes with missing ingredients in the cookbook and on the conveyor. Checking the last ingredient removes the lock and reveals the cooking action.
- Accessible ingredient controls, live result announcements, keyboard-friendly native recipe dialogs, and reduced-motion support.

The pantry has 13 illustrated ingredient checkboxes. Star a checked ingredient to list ready recipes that use it first. The star is saved with the pantry. The unlock suggestion shows which single ingredient would complete the most meals. Selections are saved in this browser. Each dish opens full-screen. Choose 1–12 people to scale the ingredient weights in grams. Each of the four cooking steps has an animation, a photo toggle and an optional countdown that can be paused and resumed.

## School quick check

1. Select **Eggs** and **Rice**. Golden egg fried rice is ready.
2. Deselect **Rice**. That recipe now lists only **rice** as missing.
3. Select all 13 ingredients. All ten recipes are ready.
4. Clear the selection. Each recipe lists its required ingredients.

## Deployment

Source repository: https://github.com/leaders-tech/pantry-rescue

GitHub Pages is configured to publish from `main`, root directory, using the included `.nojekyll` file. Pushing changes to `main` triggers deployment. All asset paths are relative, supporting the `/pantry-rescue/` project path as well as a custom domain.

The [school site](https://pantry-rescue.tlfedu.tech/) uses tlfpaas. Its GitHub integration builds the root Compose project and routes HTTPS to the `web` service on port 8080. The container serves the same static build as the cookbook. Check deployment status in the [school dashboard](https://deploy.tlfedu.tech/my/projects).

The repository includes a check workflow that runs the matching tests and verifies the production build on pushes and pull requests.
