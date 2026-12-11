// Original, code-drawn illustrations. No remote images, fonts, or requests.
const leaf = (x, y, angle = 0, scale = 1) => `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})"><path d="M0 0C-30-30-23-51 1-53C24-31 25-11 0 0" fill="#43844b"/><path d="M0-4 0-43M0-21l-10-10M0-15l10-10" fill="none" stroke="#7ba45b" stroke-width="2" stroke-linecap="round"/></g>`;
const tomato = (x, y, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})"><circle r="24" fill="#e86242"/><circle r="18" fill="#ee8161"/><path d="M0 0-14-10M0 0 14-10M0 0v17" stroke="#f6b788" stroke-width="3"/><g fill="#f9d590"><ellipse cx="-9" cy="3" rx="2" ry="4" transform="rotate(-35 -9 3)"/><ellipse cx="8" cy="4" rx="2" ry="4" transform="rotate(35 8 4)"/><ellipse cx="0" cy="-10" rx="4" ry="2"/></g></g>`;
const friedEgg = (x, y, scale = 1, angle = 0) => `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})"><path d="M-48-9C-52-28-30-44-13-37 4-57 29-34 34-22 60-10 48 22 33 26 18 49-7 39-19 31-49 37-64 8-48-9Z" fill="#e4c99c"/><path d="M-46-13C-45-32-26-41-10-33 10-48 27-32 31-18 54-7 43 20 29 23 14 43-6 34-17 27-43 33-58 6-46-13Z" fill="#fffdf1"/><circle cx="1" cy="-1" r="23" fill="#f4ac35"/><circle cx="-4" cy="-7" r="17" fill="#ffc24e"/><path d="M-11-14q9-6 17 0" stroke="#ffda7c" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;

export function ingredientArt(id) {
  const art = {
    eggs: '<ellipse cx="36" cy="42" rx="19" ry="25" transform="rotate(-18 36 42)" fill="#dec6a6"/><path d="M63 39c0 14-8 23-19 23S24 53 24 39 35 9 44 9s19 16 19 30" fill="#f2e7d2"/><path d="M34 34c0-7 4-13 8-16" stroke="#fff9eb" stroke-width="5" fill="none" stroke-linecap="round"/>',
    rice: '<path d="M9 35h62C66 60 56 68 40 68S14 57 9 35" fill="#82a383"/><ellipse cx="40" cy="35" rx="31" ry="9" fill="#d5e0bb"/><path d="M15 34c5-25 46-25 51 0" fill="#f2e5bc"/>' + Array.from({length: 21}, (_,i) => `<ellipse cx="${23 + i*13%37}" cy="${23 + i*7%14}" rx="4" ry="1.7" transform="rotate(${i*47} ${23+i*13%37} ${23+i*7%14})" fill="${i%2?'#fff5dc':'#e0ca93'}"/>`).join(''),
    tomatoes: '<path d="M42 25C21 12 9 30 12 46s17 24 30 18c20 7 33-11 27-27-5-13-15-17-27-12" fill="#e66a4d"/><path d="m41 29-14-9 12 1 4-12 5 13 12-4-10 12" fill="#477e49"/><path d="M23 32q-8 8-4 17" fill="none" stroke="#f28e70" stroke-width="5" stroke-linecap="round"/>',
    pasta: '<g fill="#e9b958" stroke="#ce9439" stroke-width="1.5"><path d="m14 21 29 12-6 17L8 38Z"/><path d="m46 12 26 17-10 15-26-17Z"/><path d="m36 48 31 7-5 18-31-7Z"/></g><g stroke="#f7d88e" stroke-width="3"><path d="m15 26 24 10m-26-4 24 10M45 19l21 14m-25-9 21 14M37 53l24 6m-26 0 24 6"/></g>',
    cheese: '<path d="m12 46 37-31 21 33v18L12 62Z" fill="#ebbd51"/><path d="m12 46 37-31 21 33Z" fill="#ffda77"/><path d="m12 46 58 2v18L12 62Z" fill="#efc15a"/><g fill="#d49e37"><ellipse cx="30" cy="54" rx="5" ry="4"/><circle cx="56" cy="56" r="4"/><ellipse cx="45" cy="34" rx="5" ry="3"/></g>',
    garlic: '<path d="M41 10c-1 10-1 14 9 20 13 6 22 17 17 28-5 14-44 15-52 2-8-13 2-26 13-32 7-4 8-11 8-18" fill="#e8dbc9"/><path d="M39 28c-11 10-17 30-7 37M44 28c12 13 16 29 8 37M40 30v36" fill="none" stroke="#c6b7a2" stroke-width="2"/><path d="m36 10 5 1" stroke="#9b9862" stroke-width="3" stroke-linecap="round"/>',
  };
  return `<svg viewBox="0 0 80 80" aria-hidden="true">${art[id] ?? ''}</svg>`;
}

export function dishArt(id, hero = false) {
  const pasta = id.includes('pasta');
  const tomatoDish = id.includes('tomato');
  const scramble = id === 'tomato-eggs';
  let food = '';
  if (pasta) {
    food += '<ellipse cx="200" cy="146" rx="106" ry="83" fill="'+(tomatoDish?'#db7750':'#e8c776')+'"/>';
    for (let i=0;i<38;i++) {
      const angle=i*2.39996, radius=12+Math.sqrt(i/38)*77;
      const x=200+Math.cos(angle)*radius, y=145+Math.sin(angle)*radius*.78;
      food += `<g transform="translate(${x} ${y}) rotate(${i*71})"><path d="M-17-5q17-13 33 0l-2 12q-16-9-29 0Z" fill="${tomatoDish?(i%2?'#ea9a52':'#e6ad58'):(i%2?'#f2d189':'#e8ba5c')}" stroke="${tomatoDish?'#cb7544':'#d6a64c'}" stroke-width="1.2"/><path d="M-11-3q10-6 21 0" fill="none" stroke="#f7da99" stroke-width="2"/></g>`;
    }
    if (tomatoDish) food += tomato(143,124,.65)+tomato(238,171,.6)+tomato(225,91,.55);
    if (id==='cheesy-pasta') food += '<g fill="#fff3c2"><path d="m154 99 23-5 2 4-23 5Zm69 65 21 8-2 4-21-8Zm-57 23 19-9 2 4-19 9Zm65-74 17-2 1 4-17 2Z"/></g>';
    if (id==='garlic-pasta') food += '<g fill="#fff2cd" stroke="#d7b984"><ellipse cx="152" cy="128" rx="9" ry="4" transform="rotate(35 152 128)"/><ellipse cx="238" cy="165" rx="8" ry="4" transform="rotate(-25 238 165)"/><ellipse cx="212" cy="94" rx="9" ry="4"/></g>';
  } else {
    food += `<ellipse cx="200" cy="148" rx="110" ry="83" fill="${tomatoDish?'#d98953':'#e1c47d'}"/>`;
    for(let i=0;i<210;i++) {
      const angle=i*2.39996, radius=Math.sqrt((i+.5)/210)*102;
      const x=200+Math.cos(angle)*radius, y=147+Math.sin(angle)*radius*.75;
      food += `<ellipse cx="${x}" cy="${y}" rx="${scramble?6:5}" ry="${scramble?4:2}" transform="rotate(${i*47} ${x} ${y})" fill="${tomatoDish?['#ecaa66','#e9ba7b','#f2ca8b'][i%3]:['#eed7a0','#f4e3b8','#d9b76d'][i%3]}"/>`;
    }
    if (id==='egg-fried-rice') food += friedEgg(207,133,1.15,-15);
    if (tomatoDish) food += tomato(135,130,.75)+tomato(250,163,.85)+tomato(207,91,.65);
    if (scramble) food += '<g fill="#f6cf6d"><path d="m153 146 29-7 11 15-8 18-30-3-10-13Zm56 22 23-9 14 17-9 14-26-3Zm-29-65 27 3-4 18-22 4-10-12Z"/></g>';
  }
  food += leaf(162,186,-65,.52)+leaf(251,114,48,.58)+leaf(246,119,105,.43);
  for(let i=0;i<18;i++) { const a=i*2.4,r=25+i*4; food+=`<ellipse cx="${200+Math.cos(a)*r}" cy="${145+Math.sin(a)*r*.7}" rx="2" ry="1.2" transform="rotate(${i*39} 200 145)" fill="#547348"/>`; }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" aria-hidden="true"><ellipse cx="202" cy="166" rx="145" ry="118" fill="#274231" opacity=".09"/><circle cx="200" cy="148" r="132" fill="#f7f5eb"/><circle cx="200" cy="145" r="128" fill="#fffef7"/><circle cx="200" cy="145" r="115" fill="none" stroke="#e9e9dc" stroke-width="1.5"/><circle cx="200" cy="145" r="111" fill="#f1f0df"/>${food}${hero?tomato(321,238,.8)+leaf(79,233,-25,.75)+leaf(88,238,45,.62):''}</svg>`;
}
