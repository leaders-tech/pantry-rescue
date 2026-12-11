// The plates and the moving seams follow the same stadium-shaped path.
const straight = 520;
const radius = 71;
const length = 2 * straight + 2 * Math.PI * radius;
const wrap = value => ((value % length) + length) % length;

function track(distance, rail = 0) {
  let u = wrap(distance);
  const half = straight / 2, arc = Math.PI * radius;
  let x, z, nx, nz;
  if (u < straight) {
    x = half - u; z = radius; nx = 0; nz = 1;
  } else if ((u -= straight) < arc) {
    const angle = u / radius;
    nx = -Math.sin(angle); nz = Math.cos(angle);
    x = -half + radius * nx; z = radius * nz;
  } else if ((u -= arc) < straight) {
    x = -half + u; z = -radius; nx = 0; nz = -1;
  } else {
    const angle = (u - straight) / radius;
    nx = Math.sin(angle); nz = -Math.cos(angle);
    x = half + radius * nx; z = radius * nz;
  }
  z += nz * rail;
  const scale = .87 + .0013 * z;
  return { x: 380 + (x + nx * rail) * scale, y: 111 + .73 * z, scale };
}

function rim(rail) {
  return Array.from({length:120}, (_,i) => {
    const p = track(length * i / 120, rail);
    return (i ? 'L' : 'M') + p.x.toFixed(2) + ' ' + p.y.toFixed(2);
  }).join('') + 'Z';
}

export function mountConveyor(root, dishes, ingredientName, openRecipe) {
  const pitch = length / dishes.length;
  const names = dishes.map(d => d.ingredients.map(ingredientName).join(' + '));
  const stage = root.querySelector('.belt-stage');
  const wheel = stage.querySelector('.belt-plates');
  const casing = rim(43), runningSurface = rim(38), island = rim(-37);
  stage.querySelector('.belt-track').innerHTML = `<defs>
    <path id="belt-joints" class="seams" fill="none"/>
    <pattern id="belt-grain" width="64" height="42" patternUnits="userSpaceOnUse">
      <image href="./assets/kitchen/belt-grain.png" width="64" height="42" preserveAspectRatio="none"/>
    </pattern>
    <linearGradient id="belt-light" x2="16%" y2="100%">
      <stop stop-color="#132620" stop-opacity=".42"/><stop offset=".25" stop-color="#d8e6d9" stop-opacity=".12"/>
      <stop offset=".67" stop-color="#152a20" stop-opacity=".16"/><stop offset=".92" stop-color="#f2f3dd" stop-opacity=".09"/>
      <stop offset="1" stop-color="#14251d" stop-opacity=".3"/>
    </linearGradient>
    <linearGradient id="belt-metal" x2="12%" y2="100%">
      <stop stop-color="#8f9991"/><stop offset=".22" stop-color="#d3d7cb"/>
      <stop offset=".54" stop-color="#adb5ac"/><stop offset=".78" stop-color="#d7dace"/><stop offset="1" stop-color="#949e96"/>
    </linearGradient>
    <linearGradient id="belt-side" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="192" y2="207">
      <stop stop-color="#818c83"/><stop offset=".46" stop-color="#a1aaa0"/><stop offset="1" stop-color="#66746c"/>
    </linearGradient>
    <pattern id="brushed-lines" width="29" height="3" patternUnits="userSpaceOnUse">
      <path d="M0 .6h18m2 0h9M4 2h13" stroke="#fafdef" stroke-width=".28" opacity=".34"/>
    </pattern>
  </defs>
    <path d="${casing}" transform="translate(0 10)" fill="url(#belt-side)" stroke="#58675f" stroke-width=".65"/>
    <path d="${casing}" fill="url(#belt-metal)" stroke="#a8b1a7" stroke-width=".7"/>
    <path d="${runningSurface}" fill="url(#belt-grain)" stroke="#34453c"/>
    <path d="${runningSurface}" fill="url(#belt-light)"/>
    <use href="#belt-joints" stroke="#192e24" stroke-opacity=".68" stroke-width="1.15"/>
    <use href="#belt-joints" transform="translate(.78 .1)" stroke-width=".45" stroke="#a5b6a4" opacity=".35"/>
    <path d="${island}" fill="#68796d" stroke="#34483c" stroke-width="1.5"/>
    <g transform="translate(0 -3.2)"><path d="${island}" fill="url(#belt-metal)" stroke="#bfc6ba" stroke-width=".7"/>
      <path d="${island}" fill="url(#brushed-lines)"/></g>
    <image href="./assets/pantri-wordmark.webp" x="344" y="97" width="72" height="24"/>`;
  wheel.innerHTML = dishes.map((d,i)=>`<button type="button" class="belt-plate" aria-label="View ${d.shortName}: ${names[i]}"><span class="belt-dish"><img src="./assets/photos/previews/${d.id}.webp" alt="" draggable="false"><span class="lock-badge" aria-hidden="true"></span></span></button>`).join('');
  const plates = [...wheel.children], seams = stage.querySelector('.seams');
  const chip = stage.querySelector('.plate-chip');
  const caption = root.querySelector('.plate-name'), list = root.querySelector('.plate-ingredients');
  const pause = root.querySelector('[data-pause]');
  const view = root.querySelector('[data-view]');
  let readyIds = new Set();
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let offset = straight/2, hovered = null, focused = null, paused = motion.matches;
  let drag = null, momentum = 0, suppressed = false, front = 0, lastShown = -1;
  let visible = true, frame = 0, last = 0;
  function paint() {
    const active = hovered ?? focused;
    // The front centre is half way across the first straight lane.
    front = Math.round(wrap(offset - straight/2) / pitch) % dishes.length;
    const shown = active ?? front;
    plates.forEach((plate,i)=>{
      const p = track(offset - i*pitch);
      plate.style.left = (p.x/760*100)+'%';
      plate.style.top = (p.y/220*100)+'%';
      plate.style.setProperty('--depth',p.scale);
      plate.style.zIndex = i === active ? 300 : Math.round(p.y);
      plate.classList.toggle('lifted', i===active);
      if (i===active) {
        chip.style.left = Math.min(78,Math.max(22,p.x/760*100))+'%';
        chip.style.top = ((p.y-36*p.scale-8)/220*100)+'%';
      }
    });
    let path='';
    for (let i=0;i<52;i++) {
      const t=offset+i*length/52, a=track(t,-37), b=track(t,37), mid=track(t+3);
      path+=`M${a.x.toFixed(1)} ${a.y.toFixed(1)}Q${mid.x.toFixed(1)} ${mid.y.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
    }
    seams.setAttribute('d',path);
    chip.hidden = active===null;
    if (shown!==lastShown) {
      caption.textContent=dishes[shown].shortName;
      list.textContent=names[shown];
      chip.textContent=names[shown];
      const ready = readyIds.has(dishes[shown].id);
      view.textContent = ready ? 'Start cooking' : 'Open recipe';
      view.classList.toggle('ready-action', ready);
      lastShown=shown;
    }
  }
  function moving() {
    return visible && !document.hidden && !document.querySelector('dialog[open]') &&
      !paused && !motion.matches && !drag && hovered===null && focused===null;
  }
  function tick(now) {
    frame=0;
    if (!moving()) {last=0;return;}
    const dt=last ? Math.min((now-last)/1000,.05) : 0;
    last=now;
    offset=wrap(offset+(24+momentum)*dt);
    momentum*=Math.exp(-3.2*dt);
    paint(); frame=requestAnimationFrame(tick);
  }
  function refresh() {
    paint();
    pause.textContent = paused ? 'Play' : 'Pause';
    pause.setAttribute('aria-label',paused?'Play conveyor':'Pause conveyor');
    pause.disabled=motion.matches;
    if (!moving()) {cancelAnimationFrame(frame);frame=0;last=0;}
    else if (!frame) frame=requestAnimationFrame(tick);
  }
  function browse(direction) {
    hovered=null;focused=null;momentum=0;paused=true;
    offset=straight/2+(front+direction)*pitch;refresh();
  }
  plates.forEach((plate,i)=>{
    plate.onpointerenter=e=>{if(e.pointerType==='mouse' && !drag){hovered=i;refresh();}};
    plate.onpointerleave=()=>{hovered=null;refresh();};
    plate.onfocus=()=>{focused=i;refresh();};
    plate.onblur=()=>{focused=null;refresh();};
    plate.onclick=()=>{if(!suppressed)openRecipe(dishes[i].id);};
  });
  root.querySelector('[data-prev]').onclick=()=>browse(-1);
  root.querySelector('[data-next]').onclick=()=>browse(1);
  view.onclick=()=>openRecipe(dishes[hovered??focused??front].id);
  pause.onclick=()=>{paused=!paused;refresh();};
  stage.onpointerdown=e=>{
    if(e.button!==0)return;
    suppressed=false; momentum=0;
    drag={id:e.pointerId,x:e.clientX,lastX:e.clientX,time:e.timeStamp,velocity:0,offset,
      direction:e.clientY-stage.getBoundingClientRect().top>stage.clientHeight*.55?-1:1};
    refresh();
  };
  stage.onpointermove=e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const dx=e.clientX-drag.x;
    if(!suppressed && Math.abs(dx)<6)return;
    if(!suppressed){stage.setPointerCapture(e.pointerId);suppressed=true;hovered=null;focused=null;}
    const factor=drag.direction*760/stage.clientWidth;
    offset=drag.offset+dx*factor;
    drag.velocity=(e.clientX-drag.lastX)*factor*1000/Math.max(8,e.timeStamp-drag.time);
    drag.lastX=e.clientX;drag.time=e.timeStamp;paint();
  };
  function release(e) {
    if(!drag || drag.id!==e.pointerId)return;
    momentum=suppressed ? Math.min(220,Math.max(-220,drag.velocity)) : 0;
    drag=null; refresh();
    setTimeout(()=>{suppressed=false;},0);
  }
  window.addEventListener('pointerup',release);
  window.addEventListener('pointercancel',release);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;refresh();}).observe(root);
  document.addEventListener('visibilitychange',refresh);
  document.querySelector('dialog').addEventListener('close',refresh);
  motion.addEventListener('change',()=>{paused=motion.matches;refresh();});
  refresh();
  return function updateReadiness(currentReady) {
    readyIds = currentReady;
    plates.forEach((plate, i) => {
      const dish = dishes[i];
      const ready = readyIds.has(dish.id);
      plate.querySelector('.lock-badge').hidden = ready;
      plate.setAttribute('aria-description', ready ? 'Ready to cook' : 'Missing ingredients');
      plate.setAttribute('aria-label', (ready ? 'Start cooking ' : 'View ') + dish.shortName + ': ' + names[i]);
    });
    lastShown = -1;
    paint();
  };
}
