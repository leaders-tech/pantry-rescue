import { recipes, ingredients, ingredientName, matchRecipes } from './recipes.js?v=cookroom';
import { unlockSuggestion } from './assets/kitchen/pantry.js?v=cookroom';
import { startCooking } from './assets/kitchen/cookroom.js?v=cookroom';
import { mountConveyor } from './assets/kitchen/conveyor.js?v=cookroom';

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

const pageSize = 4;
let cookbookPage = 0;
const status = recipe => recipe.ready ? '✓ Ready to cook' : 'Missing ' + recipe.missing.map(ingredientName).join(' & ').toLowerCase();
function render(announce = false) {
  const matches = matchRecipes(selected);
  const ready = matches.filter(r => r.ready).length;
  $('#selection-count').textContent = selected.size + ' selected';
  $('#clear').disabled = !selected.size;
  $('#ready-count').textContent = ready + ' ready to cook';
  const unlock = unlockSuggestion(matches);
  $('#unlock').hidden = !unlock;
  if (unlock) $('#unlock').innerHTML = `<strong>What can I unlock?</strong> Add <b>${ingredientName(unlock[0]).toLowerCase()}</b> to make ${unlock[1].join(' and ').toLowerCase()}.`;
  const pages = Math.ceil(matches.length / pageSize);
  $('#prev-page').disabled = cookbookPage === 0;
  $('#next-page').disabled = cookbookPage === pages - 1;
  $('#page-count').textContent = 'Page ' + (cookbookPage + 1) + ' of ' + pages;
  const start = cookbookPage * pageSize;
  $('#recipes').innerHTML = matches.slice(start, start + pageSize).map(recipe => {
    return `<article data-recipe="${recipe.id}"><button type="button" class="card" data-open="${recipe.id}" aria-label="View recipe: ${recipe.shortName}"><div class="image-box"><img class="food-photo" loading="lazy" decoding="async" src="./assets/photos/previews/${recipe.id}.webp" alt="${recipe.shortName}"><span class="time">${recipe.minutes} min</span></div><div class="card-body"><small class="status ${recipe.ready?'ready':''}">${status(recipe)}</small><h3>${recipe.shortName}</h3><span class="pair">${recipe.ingredients.map(ingredientName).join(' + ')}</span><span class="view">View recipe <span aria-hidden="true">＋</span></span></div></button></article>`;
  }).join('');
  if (announce) $('#announcement').textContent = `${selected.size} selected. ${ready} recipes ready to cook.`;
}
function changed() {
  cookbookPage = 0;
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

function changePage(direction) {
  cookbookPage += direction;
  render();
  $('#recipes .card').focus({ preventScroll:true });
  $('#cookbook').scrollIntoView({block:'start'});
}
$('#prev-page').onclick = () => changePage(-1);
$('#next-page').onclick = () => changePage(1);

function openRecipe(id) {
  const match = matchRecipes(selected).find(recipe => recipe.id === id);
  startCooking(match, status(match));
}
$('#recipes').onclick = event => {
  const id = event.target.closest('[data-open]')?.dataset.open;
  if (id) openRecipe(id);
};
const featured = ['california-rolls', 'cheese-pizza', 'tomato-eggs', 'apple-hand-pies', 'nori-rolls']
  .map(id => recipes.find(recipe => recipe.id === id));
mountConveyor($('.conveyor'), featured, ingredientName, openRecipe);
render();
