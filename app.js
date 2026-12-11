import { recipes, ingredients, ingredientName, matchRecipes } from './recipes.js?v=mostmatched';
import { unlockSuggestion } from './assets/kitchen/pantry.js?v=cookroom';
import { startCooking } from './assets/kitchen/cookroom.js?v=cookroom';
import { mountConveyor } from './assets/kitchen/conveyor.js?v=beltgrain';

const $ = selector => document.querySelector(selector);
const known = new Set(ingredients.map(i => i.id));
const storageKey = 'pantri.pantry.v1';
function loadPantry() {
  let saved;
  try { saved = JSON.parse(localStorage.getItem(storageKey)); } catch { /* Start with an empty pantry. */ }
  // Earlier versions stored only the list of checked ingredients.
  const ids = Array.isArray(saved) ? saved : saved?.ingredients;
  const selected = new Set(Array.isArray(ids) ? ids.filter(id => known.has(id)) : []);
  return { selected, priority: selected.has(saved?.priority) ? saved.priority : null };
}
const savedPantry = loadPantry();
const selected = savedPantry.selected;
let priority = savedPantry.priority;
const pantry = $('#ingredients');
pantry.innerHTML = ingredients.map(({ id, name, icon }) =>
  `<div class="ingredient-row"><label class="ingredient-tick"><input type="checkbox" value="${id}" ${selected.has(id) ? 'checked' : ''}><span aria-hidden="true">${icon}</span>${name}</label>
    <button type="button" class="ingredient-star" data-star="${id}" aria-label="Use ${name.toLowerCase()} first" hidden></button></div>`
).join('');
function focusPantry() { pantry.querySelector('input').focus(); }

let readyIds = new Set();
const status = recipe => recipe.ready ? '✓ Ready to cook' : 'Missing ' + recipe.missing.map(ingredientName).join(' & ').toLowerCase();
function render(announce = false) {
  const matches = matchRecipes(selected, priority);
  for (const star of pantry.querySelectorAll('[data-star]')) {
    const id = star.dataset.star;
    star.hidden = !selected.has(id);
    star.setAttribute('aria-pressed', String(id === priority));
    star.textContent = id === priority ? '★' : '☆';
  }
  const priorityNote = $('#priority-note');
  priorityNote.hidden = !priority;
  if (priority) {
    const count = matches.filter(recipe => recipe.useFirst).length;
    const name = ingredientName(priority).toLowerCase();
    priorityNote.textContent = count
      ? '★ Use ' + name + ' first · ' + count + (count === 1 ? ' ready recipe' : ' ready recipes')
      : '★ Use ' + name + ' first · No ready recipes with ' + name + ' yet';
  }
  const readyRecipes = matches.filter(recipe => recipe.ready);
  const newlyReady = announce ? readyRecipes.filter(recipe => !readyIds.has(recipe.id)) : [];
  readyIds = new Set(readyRecipes.map(recipe => recipe.id));
  updateConveyor(readyIds);
  $('#selection-count').textContent = selected.size + ' selected';
  $('#clear').disabled = !selected.size;
  $('#ready-count').textContent = readyIds.size + ' ready to cook';
  const unlock = unlockSuggestion(matches);
  $('#unlock').hidden = !unlock;
  if (unlock) $('#unlock').innerHTML = `<strong>What can I unlock?</strong> Add <b>${ingredientName(unlock[0]).toLowerCase()}</b> to make ${unlock[1].join(' and ').toLowerCase()}.`;
  $('#recipes').innerHTML = matches.map(recipe => {
    const action = recipe.ready ? 'Start cooking' : 'View recipe';
    return `<article data-recipe="${recipe.id}">
      <button type="button" class="card ${recipe.ready ? 'is-ready' : ''}" data-open="${recipe.id}" aria-label="${action}: ${recipe.shortName}" aria-description="${status(recipe)}">
        <div class="image-box"><img class="food-photo" loading="lazy" decoding="async" src="./assets/photos/previews/${recipe.id}.webp" alt="">
          ${recipe.ready ? '' : '<span class="lock-badge" aria-hidden="true"></span>'}
          <span class="time">${recipe.minutes} min</span></div>
        <div class="card-body"><small class="status ${recipe.ready?'ready':''}">${status(recipe)}</small>
          <h3>${recipe.shortName}</h3><span class="pair">${recipe.ingredients.map(ingredientName).join(' + ')}</span>
          <span class="view">${action}<span aria-hidden="true">${recipe.ready ? '→' : '＋'}</span></span></div>
      </button></article>`;
  }).join('');
  if (announce) {
    const names = newlyReady.map(recipe => recipe.shortName).join(', ');
    $('#announcement').textContent = (names ? 'Ready to cook: ' + names + '. ' : '') +
      selected.size + ' selected. ' + readyIds.size + ' recipes ready.' + (priority ? ' ' + priorityNote.textContent : '');
  }
}
function changed() {
  try { localStorage.setItem(storageKey, JSON.stringify({ ingredients: [...selected], priority })); } catch { /* Continue without storage. */ }
  render(true);
}
pantry.onchange = event => {
  const input = event.target;
  if (input.checked) selected.add(input.value);
  else {
    selected.delete(input.value);
    if (priority === input.value) priority = null;
  }
  changed();
};
pantry.onclick = event => {
  const star = event.target.closest('[data-star]');
  if (!star || !selected.has(star.dataset.star)) return;
  priority = priority === star.dataset.star ? null : star.dataset.star;
  changed();
};
$('#clear').onclick = () => {
  selected.clear();
  priority = null;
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
