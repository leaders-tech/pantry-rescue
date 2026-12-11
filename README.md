# Pantri

**Good food. Already in your kitchen.**

**Live app:** https://leaders-tech.github.io/pantry-rescue/

A responsive dinner finder for the Pantry Rescue school project. Tick ingredients you have and see what you can cook, or exactly what is missing. All seven recipes and every feature work without signing in.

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
- Original leaf-and-bowl logo, seven locally hosted photorealistic AI-generated meal images, and a rotating recipe conveyor with ingredient previews.
- Seven recipes: egg fried rice, tomato scrambled eggs, tomato rice, cheesy pasta, garlic pasta, tomato pasta, and bonus nori rice rolls.
- Each recipe requires only its two named main ingredients. Water, oil, salt, and other seasonings do not affect matching; oil and seasonings are optional.
- Matches sort by fewest missing ingredients, keeping the original recipe order for ties.
- Accessible ingredient controls, live result announcements, keyboard-friendly native recipe dialogs, and reduced-motion support.

The searchable pantry contains 78 ingredients in six categories. Extras customize the cooking steps, and the unlock suggestion shows which single ingredient would complete the most meals. Selections are saved in this browser. Each dish has a four-step animated guide, replay and reduced-motion support. Timed steps offer an optional countdown.

## School quick check

1. Select **Eggs** and **Rice**. Golden egg fried rice is ready.
2. Deselect **Rice**. That recipe now lists only **rice** as missing.
3. Select all seven recipe essentials. All seven recipes are ready.
4. Clear the selection. Each recipe lists its two missing ingredients.

## Deployment

Source repository: https://github.com/leaders-tech/pantry-rescue

GitHub Pages is configured to publish from `main`, root directory, using the included `.nojekyll` file. Pushing changes to `main` triggers deployment. All asset paths are relative, supporting the `/pantry-rescue/` project path as well as a custom domain.

The [school site](https://pantry-rescue.tlfedu.tech/) uses tlfpaas. Its GitHub integration builds the root Compose project and routes HTTPS to the `web` service on port 8080. The container serves the same static build as the cookbook. Check deployment status in the [school dashboard](https://deploy.tlfedu.tech/my/projects).

The repository includes a check workflow that runs the matching tests and verifies the production build on pushes and pull requests.
