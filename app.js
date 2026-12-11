import { recipes, ingredients, ingredientName, matchRecipes } from './recipes.js?v=cookroom';
import { unlockSuggestion } from './assets/kitchen/pantry.js?v=cookroom';
import { startCooking } from './assets/kitchen/cookroom.js?v=cookroom';
import { mountConveyor } from './assets/kitchen/conveyor.js?v=spotlight';

const $ = selector => document.querySelector(selector);
const known = new Set(ingredients.map(i => i.id));
const storageKey = 'pantri.pantry.v1';
function loadPantry() {
  try {
    const value = JSON.parse(localStorage.getItem(storageKey));
    return new Set(Array.isArray(value) ? value.filter(id => known.has(id)) : []);
  } catch { return new Set(); }
}
const selected = loadPantry();
const pantry = $('#ingredients');
pantry.innerHTML = ingredients.map(({ id, name, icon }) =>
  `<label class="ingredient-tick"><input type="checkbox" value="${id}" ${selected.has(id) ? 'checked' : ''}><span aria-hidden="true">${icon}</span>${name}</label>`
).join('');
function focusPantry() { pantry.querySelector('input').focus(); }

let readyIds = new Set();
const status = recipe => recipe.ready ? '✓ Ready to cook' : 'Missing ' + recipe.missing.map(ingredientName).join(' & ').toLowerCase();
function render(announce = false) {
  const matches = matchRecipes(selected);
  const readyRecipes = matches.filter(recipe => recipe.ready);
  const newlyReady = announce ? readyRecipes.filter(recipe => !readyIds.has(recipe.id)) : [];
  const newlyReadyIds = new Set(newlyReady.map(recipe => recipe.id));
  readyIds = new Set(readyRecipes.map(recipe => recipe.id));
  updateConveyor(readyIds, newlyReadyIds);
  $('#selection-count').textContent = selected.size + ' selected';
  $('#clear').disabled = !selected.size;
  $('#ready-count').textContent = readyIds.size + ' ready to cook';
  const unlock = unlockSuggestion(matches);
  $('#unlock').hidden = !unlock;
  if (unlock) $('#unlock').innerHTML = `<strong>What can I unlock?</strong> Add <b>${ingredientName(unlock[0]).toLowerCase()}</b> to make ${unlock[1].join(' and ').toLowerCase()}.`;
  $('#recipes').innerHTML = matches.map(recipe => {
    const action = recipe.ready ? 'Start cooking' : 'View recipe';
    const light = newlyReadyIds.has(recipe.id) ? ' just-ready' : '';
    return `<article data-recipe="${recipe.id}">
      <button type="button" class="card ${recipe.ready ? 'is-ready' : ''}${light}" data-open="${recipe.id}" aria-label="${action}: ${recipe.shortName}">
        <div class="image-box"><img class="food-photo" loading="lazy" decoding="async" src="./assets/photos/previews/${recipe.id}.webp" alt="">
          <span class="time">${recipe.minutes} min</span></div>
        <div class="card-body"><small class="status ${recipe.ready?'ready':''}">${status(recipe)}</small>
          <h3>${recipe.shortName}</h3><span class="pair">${recipe.ingredients.map(ingredientName).join(' + ')}</span>
          <span class="view">${action}<span aria-hidden="true">${recipe.ready ? '→' : '＋'}</span></span></div>
      </button></article>`;
  }).join('');
  if (announce) {
    const names = newlyReady.map(recipe => recipe.shortName).join(', ');
    $('#announcement').textContent = (names ? 'Ready to cook: ' + names + '. ' : '') +
      selected.size + ' selected. ' + readyIds.size + ' recipes ready.';
  }
}
function changed() {
  try { localStorage.setItem(storageKey, JSON.stringify([...selected])); } catch { /* Continue without storage. */ }
  render(true);
}
pantry.onchange = event => {
  const input = event.target;
  if (input.checked) selected.add(input.value);
  else selected.delete(input.value);
  changed();
};
$('#clear').onclick = () => {
  selected.clear();
  pantry.querySelectorAll('input').forEach(input => {input.checked=false;});
  changed(); focusPantry();
};

function openRecipe(id) {
  const match = matchRecipes(selected).find(recipe => recipe.id === id);
  startCooking(match, status(match));
}
$('#recipes').onclick = event => {
  const id = event.target.closest('[data-open]')?.dataset.open;
  if (id) openRecipe(id);
};
const featured = recipes.filter(recipe => recipe.id !== 'egg-fried-rice' && recipe.id !== 'garlic-pasta');
const updateConveyor = mountConveyor($('.conveyor'), featured, ingredientName, openRecipe);
render();
