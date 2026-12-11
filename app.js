import { recipes, ingredients, ingredientName, matchRecipes } from './recipes.js?v=menu10';
import { unlockSuggestion } from './assets/kitchen/pantry.js?v=menu10';
import { cookingSteps } from './assets/kitchen/guides.js?v=menu10';
import { sceneArt } from './assets/kitchen/scenes.js?v=menu10';

import { mountConveyor } from './assets/kitchen/conveyor.js?v=menu10';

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

const photo = (recipe, lazy = false) => `<img class="food-photo" src="./assets/photos/${recipe.id}.jpg" alt="${recipe.shortName}" ${lazy ? 'loading="lazy"' : ''}>`;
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
  $('#recipes').innerHTML = matches.map(recipe => {
    return `<article data-recipe="${recipe.id}"><button type="button" class="card" data-open="${recipe.id}" aria-label="View recipe: ${recipe.shortName}"><div class="image-box">${photo(recipe,true)}<span class="time">${recipe.minutes} min</span></div><div class="card-body"><small class="status ${recipe.ready?'ready':''}">${status(recipe)}</small><h3>${recipe.shortName}</h3><span class="pair">${recipe.ingredients.map(ingredientName).join(' + ')}</span><span class="view">View recipe <span aria-hidden="true">＋</span></span></div></button></article>`;
  }).join('');
  if (announce) $('#announcement').textContent = `${selected.size} selected. ${ready} recipes ready to cook.`;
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

const dialog = $('#recipe-dialog'), content = $('#dialog-content');
let current, steps, stepIndex, tick, timerEnd;
function stopTimer() { clearInterval(tick); tick = undefined; timerEnd = 0; }
function formatTime(seconds) { return Math.floor(seconds/60) + ':' + String(seconds%60).padStart(2,'0'); }
function updateTimer() {
  const remaining = Math.max(0, Math.ceil((timerEnd - Date.now())/1000));
  const btn = $('#timer');
  if (btn) btn.textContent = remaining ? formatTime(remaining) + ' · Cancel timer' : 'Restart timer';
  if (!remaining) { stopTimer(); $('#timer-status').textContent = 'Time is up. Check your food.'; }
}
function page(html, focus = true) {
  stopTimer();
  content.innerHTML = html;
  dialog.scrollTop = 0;
  if (focus) $('#dialog-title').focus({preventScroll:true});
}
function overview(focus = true) {
  page(`${photo(current)}<div class="dialog-copy"><p class="kicker">${current.minutes} minutes · Serves 1–2</p><h2 tabindex="-1" id="dialog-title">${current.shortName}</h2><p class="status">${status(current)}</p><h3>Ingredients</h3><ul>${current.amounts.map(a=>'<li>'+a+'</li>').join('')}</ul><p class="tip">${current.tip}</p><button class="primary" data-action="start">Got it, let’s cook</button></div>`,focus);
}
function showStep(index) {
  stepIndex = index;
  const step = steps[index];
  page(`<div class="scene">${sceneArt(step.scene)}</div><div class="dialog-copy"><p class="kicker">${current.shortName} · Step ${index+1} of ${steps.length}</p><div class="progress" aria-hidden="true">${steps.map((_,i)=>`<i class="${i<=index?'done':''}"></i>`).join('')}</div><h2 tabindex="-1" id="dialog-title">${step.title}</h2><p>${step.text}</p><div class="tools"><button class="quiet" data-action="replay">↻ Replay step</button>${step.seconds?`<button class="quiet" id="timer" data-action="timer">Start ${formatTime(step.seconds)} timer</button>`:''}</div><span id="timer-status" role="status"></span><div class="actions"><button class="quiet" data-action="back">Back</button><button class="primary" data-action="next">${index===steps.length-1?'Finish cooking':'Next step'}</button></div></div>`);
}
function finish() {
  page(`${photo(current)}<div class="dialog-copy"><p class="kicker">Ready to serve</p><h2 tabindex="-1" id="dialog-title">${current.shortName}</h2><p>Enjoy your meal!</p><div class="actions"><button class="quiet" data-action="last">Back to last step</button><button class="primary" data-action="return">Return to pantry</button></div></div>`);
}
function openRecipe(id) {
  current = matchRecipes(selected).find(r=>r.id===id);
  steps = cookingSteps(current);
  overview(false); dialog.showModal(); document.body.classList.add('modal-open');
}
$('#recipes').onclick = event => {
  const id = event.target.closest('[data-open]')?.dataset.open;
  if (id) openRecipe(id);
};
content.onclick = event => {
  const action = event.target.closest('[data-action]')?.dataset.action;
  switch (action) {
    case 'start': showStep(0); break;
    case 'last': showStep(steps.length-1); break;
    case 'back': stepIndex ? showStep(stepIndex-1) : overview(); break;
    case 'next': stepIndex < steps.length-1 ? showStep(stepIndex+1) : finish(); break;
    case 'return': dialog.close(); focusPantry(); break;
    case 'replay': content.querySelector('.scene').innerHTML = sceneArt(steps[stepIndex].scene); break;
    case 'timer':
      $('#timer-status').textContent='';
      if (tick) { stopTimer(); $('#timer').textContent='Start '+formatTime(steps[stepIndex].seconds)+' timer'; }
      else { timerEnd=Date.now()+steps[stepIndex].seconds*1000; tick=setInterval(updateTimer,250); updateTimer(); }
      break;
  }
};
$('#close').onclick = () => dialog.close();
dialog.onclose = () => {stopTimer();document.body.classList.remove('modal-open');};

mountConveyor($('.conveyor'), recipes, ingredientName, openRecipe);
render();
