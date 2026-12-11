import { portionAmounts } from '../../recipes.js?v=cookroom';
import { cookingSteps } from './guides.js?v=cookroom';
import { sceneArt } from './scenes.js?v=cookroom';

const dialog = document.querySelector('#recipe-dialog');
const content = dialog.querySelector('#dialog-content');
let recipe, readiness, people, steps, stepIndex, timers, interval;

function peopleLabel() {
  return people === 1 ? '1 person' : people + ' people';
}
function weights() {
  return portionAmounts(recipe, people).map(({ label, note, grams }) =>
    `<li><span>${label}${note ? ` <small>(${note})</small>` : ''}</span><b>${grams} g</b></li>`
  ).join('');
}
function photo() {
  return `<div class="cook-photo"><img src="./assets/photos/${recipe.id}.jpg" alt="${recipe.shortName}" decoding="async"></div>`;
}
function show(html) {
  content.innerHTML = html;
  dialog.scrollTop = 0;
  if (dialog.open) content.querySelector('#dialog-title').focus({preventScroll:true});
}
function heading(text) {
  return `<h2 id="dialog-title" tabindex="-1">${text}</h2>`;
}
function overview() {
  stepIndex = -1;
  const options = Array.from({length:12}, (_, i) =>
    `<option value="${i+1}" ${people===i+1?'selected':''}>${i+1}</option>`).join('');
  show(`${photo()}<div class="cook-copy"><p class="kicker">${recipe.minutes} minutes</p>
    ${heading(recipe.shortName)}
    <div class="serving-picker"><label for="people">How many people are eating?</label>
    <select id="people">${options}</select></div>
    <h3>Ingredients</h3><ul class="weights" aria-live="polite">${weights()}</ul>
    <p class="status">${readiness}</p><p class="tip">${recipe.tip}</p>
    <button class="primary cook-start" data-action="start">Got it, let’s cook →</button></div>`);
}
function formatTime(seconds) {
  return Math.floor(seconds/60) + ':' + String(seconds%60).padStart(2,'0');
}
function clockMarkup() {
  const timer = timers[stepIndex];
  return `<div class="step-timer"><div class="timer-dial" aria-hidden="true"><i></i></div>
    <div><h3>Step timer</h3><span id="clock" role="timer">${formatTime(timer.remaining)}</span></div>
    <div class="timer-controls">
    ${steps[stepIndex].seconds ? '' : '<label>Minutes <input id="minutes" type="number" required min="1" max="120" step="1" value="'+timer.total/60+'"></label>'}
    <button class="quiet" data-action="timer"></button></div></div>`;
}
function drawClock() {
  const timer = timers[stepIndex];
  const clock = content.querySelector('#clock');
  if (!clock || !timer) return;
  clock.textContent = formatTime(timer.remaining);
  const fraction = timer.remaining / timer.total;
  content.querySelector('.timer-dial').style.setProperty('--sweep', (fraction*360)+'deg');
  content.querySelector('.step-timer').classList.toggle('running', Boolean(timer.ends));
  content.querySelector('[data-action="timer"]').textContent = timer.ends ? 'Pause timer' :
    timer.remaining === 0 ? 'Restart timer' : timer.remaining < timer.total ? 'Resume timer' : 'Start timer';
  const input = content.querySelector('#minutes');
  if (input) input.disabled = Boolean(timer.ends);
}
function advanceClocks() {
  const now = Date.now();
  timers.forEach((timer, i) => {
    if (!timer.ends) return;
    timer.remaining = Math.max(0, Math.ceil((timer.ends - now)/1000));
    if (timer.remaining === 0) {
      timer.ends = 0;
      dialog.querySelector('#clock-alert').textContent = steps[i].title + ' timer finished. Check your food.';
    }
  });
  drawClock();
  if (!timers.some(timer => timer.ends)) {
    clearInterval(interval);
    interval = undefined;
  }
}
function toggleTimer() {
  const timer = timers[stepIndex];
  if (timer.ends) {
    advanceClocks();
    timer.ends = 0;
  } else {
    const input = content.querySelector('#minutes');
    if (input && !input.reportValidity()) return;
    if (!timer.remaining) timer.remaining = timer.total;
    timer.ends = Date.now() + timer.remaining * 1000;
    dialog.querySelector('#clock-alert').textContent = '';
    interval ??= setInterval(advanceClocks, 250);
  }
  advanceClocks();
}
function showStep(index) {
  stepIndex = index;
  const step = steps[index];
  show(`<div class="step-visual"><div class="scene">${sceneArt(step.scene)}</div>
    <div class="visual-controls"><button class="quiet" data-action="visual">Show dish photo</button><button class="quiet" data-action="replay">↻ Replay step</button></div></div>
    <div class="cook-copy"><p class="kicker">${recipe.shortName} · ${peopleLabel()}</p>
    <div class="step-counter">Step ${index+1} of ${steps.length}</div>
    <div class="progress" aria-hidden="true">${steps.map((_,i)=>`<i class="${i<=index?'done':''}"></i>`).join('')}</div>
    ${heading(step.title)}<p class="instruction">${step.text}</p>
    <details class="step-weights"><summary>Ingredient weights for ${peopleLabel()}</summary><ul class="weights">${weights()}</ul></details>
    ${clockMarkup()}<div class="actions"><button class="quiet" data-action="back">Back</button>
    <button class="primary" data-action="next">${index===steps.length-1?'Finish cooking':'Next step →'}</button></div></div>`);
  drawClock();
}
function finish() {
  stopClocks();
  stepIndex = -1;
  show(`${photo()}<div class="cook-copy"><p class="kicker">Ready to serve · ${peopleLabel()}</p>
    ${heading(recipe.shortName)}<p>Enjoy your meal!</p><div class="actions"><button class="quiet" data-action="last">Back to last step</button>
    <button class="primary" data-action="close">Back to cookbook</button></div></div>`);
}
function stopClocks() {
  clearInterval(interval);
  interval = undefined;
  timers?.forEach(timer => {timer.ends=0;});
  dialog.querySelector('#clock-alert').textContent = '';
}
export function startCooking(match, status) {
  recipe = match;
  readiness = status;
  people = 2;
  steps = cookingSteps(recipe);
  timers = steps.map(step => ({total:step.seconds || 300, remaining:step.seconds || 300, ends:0}));
  overview();
  dialog.showModal();
  document.body.classList.add('modal-open');
  content.querySelector('#people').focus({preventScroll:true});
}
content.onchange = event => {
  if (event.target.id === 'people') {
    people = Number(event.target.value);
    content.querySelector('.weights').innerHTML = weights();
  }
  if (event.target.id === 'minutes' && event.target.validity.valid) {
    const timer = timers[stepIndex];
    timer.total = timer.remaining = event.target.valueAsNumber*60;
    drawClock();
  }
};
content.onclick = event => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  switch (button.dataset.action) {
    case 'start': showStep(0); break;
    case 'last': showStep(steps.length-1); break;
    case 'next': stepIndex===steps.length-1 ? finish() : showStep(stepIndex+1); break;
    case 'back': stepIndex===0 ? overview() : showStep(stepIndex-1); break;
    case 'close': dialog.close(); break;
    case 'timer': toggleTimer(); break;
    case 'replay': content.querySelector('.scene').innerHTML=sceneArt(steps[stepIndex].scene); break;
    case 'visual': {
      const area = content.querySelector('.step-visual');
      const showingPhoto = Boolean(area.querySelector('.cook-photo'));
      area.firstElementChild.outerHTML = showingPhoto ? '<div class="scene">'+sceneArt(steps[stepIndex].scene)+'</div>' : photo();
      button.textContent = showingPhoto ? 'Show dish photo' : 'Show step animation';
      area.querySelector('[data-action="replay"]').hidden = !showingPhoto;
      break;
    }
  }
};
dialog.querySelector('#close').onclick = () => dialog.close();
dialog.addEventListener('close', () => {
  stopClocks();
  document.body.classList.remove('modal-open');
});
