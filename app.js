import { ingredients, ingredientName, matchRecipes, recipes } from './recipes.js';
import { ingredientArt, dishArt } from './food-art.js';

const selected = new Set();
const ingredientGrid = document.querySelector('#ingredients');
const recipeGrid = document.querySelector('#recipes');
const dialog = document.querySelector('#recipe-dialog');
const closeDialog = document.querySelector('#close-dialog');
const clearButton = document.querySelector('#clear-selection');
const statusIcon = '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M8 4.5V8m0 3h.01" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>';
const checkIcon = '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="currentColor"/><path d="m4.5 8 2.2 2.2 4.8-4.8" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

document.querySelector('#hero-dish').innerHTML = dishArt('egg-fried-rice', true);
ingredientGrid.innerHTML = ingredients.map(({ id, name }) => `<label class="ingredient-option" for="ingredient-${id}"><input type="checkbox" id="ingredient-${id}" name="ingredients" value="${id}">${ingredientArt(id)}<span>${name}</span></label>`).join('');

function renderRecipes(announce = false) {
  const matches = matchRecipes(selected);
  const readyCount = matches.filter(recipe => recipe.ready).length;
  document.querySelector('#selection-count').textContent = `${selected.size} / ${ingredients.length}`;
  const readyBadge = document.querySelector('#ready-count');
  readyBadge.textContent = `${readyCount} ready to cook`;
  readyBadge.classList.toggle('has-ready', readyCount > 0);
  document.querySelector('#results-description').textContent = !selected.size
    ? 'Pick a few ingredients to find your match.'
    : readyCount ? `You've got everything for ${readyCount === 1 ? 'one delicious meal' : `${readyCount} delicious meals`}.`
    : 'A good meal is just an ingredient away.';
  clearButton.disabled = selected.size === 0;
  recipeGrid.innerHTML = matches.map(recipe => `<article class="recipe-card color-${recipe.color}${recipe.ready ? ' is-ready' : ''}" data-recipe="${recipe.id}">
    <div class="recipe-art">${dishArt(recipe.id)}<span class="recipe-time"><span class="clock" aria-hidden="true"></span>${recipe.minutes} min</span></div>
    <div class="recipe-body"><p class="recipe-status">${recipe.ready ? checkIcon : statusIcon}${recipe.ready ? 'Ready to cook' : `Missing ${recipe.missing.map(ingredientName).join(' & ').toLowerCase()}`}</p>
    <h4>${recipe.name}</h4><p class="recipe-description">${recipe.description}</p>
    <div class="ingredient-tags">${recipe.ingredients.map(id => `<span class="ingredient-tag${selected.has(id) ? ' owned' : ''}">${selected.has(id) ? '<span aria-hidden="true">✓</span>' : ''}${ingredientName(id)}</span>`).join('')}</div>
    <button class="recipe-action" type="button" data-open-recipe="${recipe.id}" aria-label="View recipe: ${recipe.name}">View recipe<span class="open-icon" aria-hidden="true">+</span></button></div></article>`).join('');
  if (announce) document.querySelector('#results-announcement').textContent = `${selected.size} ingredient${selected.size === 1 ? '' : 's'} selected. ${readyCount} of ${recipes.length} recipes ready to cook.`;
}

ingredientGrid.addEventListener('change', event => {
  if (!(event.target instanceof HTMLInputElement)) return;
  if (event.target.checked) selected.add(event.target.value);
  else selected.delete(event.target.value);
  renderRecipes(true);
});

clearButton.addEventListener('click', () => {
  selected.clear();
  ingredientGrid.querySelectorAll('input').forEach(input => { input.checked = false; });
  // The clear button becomes disabled; place focus at the first ingredient.
  ingredientGrid.querySelector('input').focus({ preventScroll: true });
  renderRecipes(true);
});

recipeGrid.addEventListener('click', event => {
  const button = event.target.closest('[data-open-recipe]');
  if (!button) return;
  const recipe = matchRecipes(selected).find(item => item.id === button.dataset.openRecipe);
  document.querySelector('#dialog-content').innerHTML = `<div class="dialog-art color-${recipe.color}">${dishArt(recipe.id)}</div><div class="dialog-body">
    <p class="eyebrow">A LITTLE SOMETHING DELICIOUS</p><h2 id="dialog-title">${recipe.name}</h2><p class="recipe-description">${recipe.description}</p>
    <div class="dialog-meta"><span>${recipe.minutes} minutes</span><span aria-hidden="true">·</span><span>2 main ingredients</span><span aria-hidden="true">·</span><span>Serves 1–2</span></div>
    <p class="recipe-status${recipe.ready ? ' is-ready' : ''}">${recipe.ready ? checkIcon : statusIcon}${recipe.ready ? 'Your pantry has everything you need.' : `Still needed: ${recipe.missing.map(ingredientName).join(' and ').toLowerCase()}.`}</p>
    <h3>What you'll need</h3><ul class="amount-list">${recipe.amounts.map((amount,index) => `<li>${amount}<span class="dialog-ingredient-state${selected.has(recipe.ingredients[index]) ? ' owned' : ''}">${selected.has(recipe.ingredients[index]) ? '✓ In your pantry' : 'Missing'}</span></li>`).join('')}</ul>
    <p class="optional-note">Water as needed. Oil, salt, pepper, and any extra seasonings are optional and aren't counted in your pantry match.</p>
    <h3>Let's make it</h3><ol class="method">${recipe.steps.map(step => `<li><span>${step}</span></li>`).join('')}</ol>
    <p class="recipe-tip"><strong>A little kitchen tip</strong><br>${recipe.tip}</p><button class="button dialog-done" type="button" data-close-dialog>Got it, let's cook</button></div>`;
  dialog.showModal();
  document.body.style.overflow = 'hidden';
  closeDialog.focus({ preventScroll: true });
});

function dismissDialog() { dialog.close(); }
closeDialog.addEventListener('click', dismissDialog);
dialog.addEventListener('click', event => {
  if (event.target.closest('[data-close-dialog]')) dismissDialog();
  if (event.target === dialog) {
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dismissDialog();
  }
});
dialog.addEventListener('close', () => { document.body.style.overflow = ''; });
renderRecipes();
