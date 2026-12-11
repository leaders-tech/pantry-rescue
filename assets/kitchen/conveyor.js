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
  stage.querySelector('.belt-track').innerHTML = `<defs><linearGradient id="belt-rim" x2="0%" y2="100%"><stop stop-color="#f6eee1"/><stop offset="1" stop-color="#ae9b7c"/></linearGradient></defs>
    <path d="${rim(43)}" transform="translate(0 13)" fill="#b9ac91" stroke="#998e75"/>
    <path d="${rim(43)}" fill="url(#belt-rim)" stroke="#d7ccb7"/>
    <path d="${rim(38)}" fill="#466359"/>
    <path class="seams" stroke="#29483d" stroke-width="2" fill="none"/>
    <path d="${rim(-37)}" fill="#bbb59b" stroke="#dfd5ba" stroke-width="3"/>
    <path d="${rim(-37)}" transform="translate(0 -5)" fill="#e8e5ce" stroke="#ddd9bf"/>
    <text x="380" y="112" text-anchor="middle" fill="#81856c" font-family="Georgia,serif" font-size="21" font-style="italic">pantri.</text>`;
  wheel.innerHTML = dishes.map((d,i)=>`<button type="button" class="belt-plate" aria-label="View ${d.shortName}: ${names[i]}"><span class="porcelain"><img src="./assets/photos/previews/${d.id}.webp" alt="" draggable="false"><span class="lock-badge" aria-hidden="true"></span></span></button>`).join('');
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
