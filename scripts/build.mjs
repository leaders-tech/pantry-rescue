import { mkdir, copyFile, cp, rm, writeFile } from 'node:fs/promises';

await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
for (const file of ['index.html', 'styles.css', 'app.js', 'recipes.js', 'food-art.js']) {
  await copyFile(file, `dist/${file}`);
}
await cp('assets', 'dist/assets', { recursive: true });
await writeFile('dist/.nojekyll', '');
console.log('Pantri built in dist/ — static files, no runtime dependencies.');
