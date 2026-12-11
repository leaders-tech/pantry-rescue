// SVG theatre shares cookware but gives each action its own food, utensil and motion.
const shapes = {
  apple: '<path d="m-7-5 10-2 5 7-7 6-10-4Z" fill="#ecbb74" stroke="#cf914c"/><path d="m-6-4 9-2" stroke="#c05d3a" stroke-width="2"/>',
  grain: '<ellipse rx="5" ry="2.1" fill="#fff1bc" stroke="#d8ae6b" stroke-width=".8"/>',
  tomato: '<path d="M-9 4Q-10-10 2-9L11-3Q9 9-5 9Z" fill="#dd5333" stroke="#a53b25"/><path d="M-3-4l5 2" stroke="#ffb258" stroke-width="2.3"/>',
  egg: '<path d="M-10 1Q-13-7-5-7Q-2-12 5-6Q14-5 10 4Q7 9 0 7Q-8 12-10 1Z" fill="#ffca4e" stroke="#dca438"/>',
  garlic: '<ellipse rx="8" ry="4" fill="#f3dc9c" stroke="#c39758"/><path d="M-4 0h8" stroke="#fff1cc"/>',
  tube: '<path d="m-8-4 15-1 2 9-16 1Z" fill="#efd07b" stroke="#bd894b"/><ellipse cx="8" cy="0" rx="2" ry="4" fill="#af763c"/>',
  noodle: '<path d="M-15 1q8-11 16-2t17-1" fill="none" stroke="#efcc78" stroke-width="3" stroke-linecap="round"/>',
  cheese: '<path d="m-6 2 12-5" stroke="#ffe199" stroke-width="3.2" stroke-linecap="round"/>',
};
function pieces(kind, count, cls = '') {
  return Array.from({length:count}, (_,i) => {
    const theta=i*2.4, radius=Math.sqrt((i+.5)/count);
    const x=224+Math.cos(theta)*radius*77, y=145+Math.sin(theta)*radius*14;
    return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><g class="${cls}" style="--delay:${-(i%11)*.13}s"><g transform="rotate(${i*47%90-45})">${shapes[kind]}</g></g></g>`;
  }).join('');
}
const board = '<path d="m105 151 206-11 33 32-213 15Z" fill="#bd8655"/><path d="m105 147 206-11 33 32-213 15Z" fill="#e1ae76"/><path d="m130 150 69-4m28 13 80-5" stroke="#c79260" stroke-linecap="round"/>';
const knife = '<g class="chop-motion"><path d="m178 113 84 19-4 16q-42-4-86-27Z" fill="#d9e3df" stroke="#859a94"/><path d="m260 132 42 9" stroke="#744d31" stroke-width="11" stroke-linecap="round"/></g>';
const spoon = '<g class="stir-motion"><path d="m238 139 54-66" stroke="#98613c" stroke-width="8" stroke-linecap="round"/><ellipse cx="235" cy="141" rx="11" ry="6" fill="#b8814e" transform="rotate(-33 235 141)"/></g>';
const spatula = '<g class="fold-motion"><path d="m226 136 62-67" stroke="#995c34" stroke-width="7" stroke-linecap="round"/><path d="m225 129 12 10-19 18-21-9Z" fill="#c78f54"/></g>';
const fork = '<g class="fork-motion"><path d="m225 139 56-62m-64 70 13-16m-7 19 14-16m-20 1 11 8" stroke="#748986" stroke-width="4" fill="none" stroke-linecap="round"/></g>';
const tongs = '<g class="twirl-motion"><path d="m216 144 54-66q12-9 11 3l-43 66" fill="none" stroke="#748680" stroke-width="5"/><path d="M216 145q6 5 12-1m6 3q5 3 10-4" fill="none" stroke="#43574d" stroke-width="6"/></g>';
const steam = '<g class="steam-lines">'+[0,1,2].map(i=>`<path style="--delay:-${i*.65}s" d="M${196+26*i} 132q-12-13 0-22t0-22" fill="none" stroke="#fffaf0" stroke-width="5" stroke-linecap="round"/>`).join('')+'</g>';
const burner = '<rect x="131" y="188" width="188" height="13" rx="6" fill="#577064"/><path d="M149 188h153" stroke="#263c36" stroke-width="6"/>';
const fire = '<g class="fire">'+[0,1,2,3,4,5,6].map(i=>`<g transform="translate(${164+i*19} 187)"><path class="flicker" style="--delay:-${i*.1}s" d="M0 0q-10-8-1-20 0 7 4 9l2-7q8 11 1 18" fill="#f58b41"/><path d="M0 0q-4-5 2-9 5 7 2 9" fill="#ffd46b"/></g>`).join('')+'</g>';
function vessel(type, fill, contents, tool = '', heat = true) {
  const pot = type === 'pot';
  return (heat?burner+fire:'')+`<g class="cookware">${pot?'<path d="M142 157h-18m181 0h18" stroke="#40574e" stroke-width="9" stroke-linecap="round"/>':'<path d="m302 151 78-22" stroke="#344b41" stroke-width="12" stroke-linecap="round"/><path d="m337 141 41-12" stroke="#aa784d" stroke-width="10" stroke-linecap="round"/>'}
    <path d="${pot?'M139 145h170l-4 27q-1 13-18 15H161q-18-1-19-15Z':'M134 146h179q-12 37-77 37h-24q-66-1-78-37Z'}" fill="url(#metal)"/>
    <ellipse cx="224" cy="145" rx="${pot?85:90}" ry="20" fill="#293d34" stroke="#809588" stroke-width="3"/>
    <ellipse cx="224" cy="145" rx="79" ry="15" fill="${fill}"/>${contents}${tool}</g>`;
}
const simmer = '<g class="bubbles">'+[0,1,2,3,4,5,6].map(i=>`<circle cx="${166+i*18}" cy="${143+i%3*3}" r="${3+i%3}" style="--delay:-${i*.3}s"/>`).join('')+'</g>';
const lid = '<g class="lid-motion"><path d="M137 142q85-45 174 0q-77 21-174 0Z" fill="#b4c6b8" stroke="#738e7b" stroke-width="2"/><ellipse cx="224" cy="120" rx="13" ry="5" fill="#456052"/></g>';
const dough = '<ellipse cx="224" cy="146" rx="85" ry="25" fill="#e1ae6d" stroke="#ba834a" stroke-width="2"/><ellipse cx="224" cy="143" rx="80" ry="22" fill="#f3d9a1"/>';
const sauce = '<ellipse cx="224" cy="143" rx="69" ry="17" fill="#c95434"/>';
const turnover = '<path d="m157 158 130-4-70-31q-11-3-18 4Z" fill="#edbc72" stroke="#a97242" stroke-width="3"/><path d="m170 154 108-3" stroke="#bd894c" stroke-dasharray="3 4" stroke-width="4"/><path d="m207 138 8-7m8 10 8-7" stroke="#ba824c" stroke-width="3"/>';
function oven(food) {
  return '<rect x="98" y="46" width="250" height="148" rx="12" fill="#688274"/><rect x="109" y="56" width="228" height="22" rx="5" fill="#c9d4c6"/><circle cx="125" cy="67" r="6" fill="#536859"/><circle cx="145" cy="67" r="6" fill="#536859"/><rect x="281" y="61" width="42" height="12" rx="3" fill="#43594d"/><rect x="109" y="85" width="228" height="98" rx="7" fill="#483c33"/><path class="oven-element" d="M127 100q8-10 16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0" fill="none" stroke="#f5974c" stroke-width="4"/><path d="M123 166h201" stroke="#a8957b" stroke-width="4"/>'+food+steam;
}
const filling = '<g stroke-width="7" stroke-linecap="round"><path d="m166 140 113-7" stroke="#a5be60"/><path d="m169 147 112-7" stroke="#ed927d"/><path d="m176 153 111-7" stroke="#51966b"/></g>';
function kitchen(action) {
  const pan = (fill,content,tool,heat) => vessel('pan',fill,content,tool,heat);
  const pot = (fill,content,tool,heat) => vessel('pot',fill,content,tool,heat);
  const tomatoes = pieces('tomato',19), eggs = pieces('egg',26), rice = pieces('grain',65);
  switch(action) {
    case 'california-fill': return board+filling+knife;
    case 'california-roll': return board+'<g class="roll-motion"><path d="m147 133 136-9 24 29-134 9Z" fill="#f2e7ce" stroke="#b3a68a" stroke-width="2"/><path d="m155 134 125-7 17 20-124 8Z" fill="#395344"/>'+filling+'<path d="m164 150 131-9 7 11-128 10Z" fill="#faf1df"/></g>';
    case 'california-cut': return board+[0,1,2,3].map(i=>`<g transform="translate(${162+i*37} ${151-i*2})"><path d="M-15-1v9q15 12 30 0V0Z" fill="#e8dcc0"/><ellipse rx="15" ry="9" fill="#f7edd6" stroke="#c7bca0"/><ellipse rx="9" ry="5" fill="#46634a"/><circle cx="-3" cy="0" r="3" fill="#f09b84"/><circle cx="3" cy="0" r="3" fill="#aecb66"/></g>`).join('')+knife;
    case 'pizza-base': return board+'<g class="dough-stretch">'+dough+'</g>';
    case 'pizza-sauce': return board+dough+sauce+spoon;
    case 'pizza-cheese': return board+dough+sauce+pieces('cheese',29,'rain');
    case 'pizza-oven': return oven(dough+sauce+pieces('cheese',30));
    case 'apple-pan': return pan('#dfa759',pieces('apple',26,'bob'),spoon)+steam;
    case 'pie-fill': return board+'<path d="m147 139 126-9 32 28-126 11Z" fill="#edd6a6" stroke="#ba975c"/><g transform="translate(89 63) scale(.55)">'+pieces('apple',22,'rain')+'</g>'+spoon;
    case 'pie-crimp': return board+turnover+fork;
    case 'pie-oven': return oven('<g transform="translate(37 34) scale(.78)">'+turnover+'</g><g transform="translate(128 42) scale(.67)">'+turnover+'</g>');
    case 'nori-bed':
      return board+'<path d="m153 136 120-7 32 27-128 8Z" fill="#334a3d"/>'+pieces('grain',42,'rain');
    case 'nori-roll':
      return board+'<g class="roll-motion"><path d="m158 133 117-6 10 24-118 8Z" fill="#354a3e"/><ellipse cx="166" cy="146" rx="12" ry="14" fill="#e6dab9" stroke="#304836" stroke-width="4"/><path d="m177 133 90-4" stroke="#85927a" stroke-width="3"/></g>';
    case 'nori-cut':
      return board+[0,1,2,3].map(i=>`<g transform="translate(${165+i*33} ${151-i*2})"><path d="M-13 0v9q12 11 26 0V0Z" fill="#354a3d"/><ellipse rx="13" ry="8" fill="#eee7d2" stroke="#394a3b" stroke-width="3"/></g>`).join('')+knife;
    case 'chop-red': case 'slice': return board+pieces(action==='slice'?'garlic':'tomato',13,'chopped')+knife;
    case 'whisk': return '<path d="M139 141h174q-10 57-87 57t-87-57Z" fill="#dba777"/><ellipse cx="226" cy="141" rx="87" ry="20" fill="#ffca57"/><g class="whisk-motion"><path d="m232 133 47-61" stroke="#754832" stroke-width="7" stroke-linecap="round"/><g fill="none" stroke="#8c8068" stroke-width="2"><ellipse cx="221" cy="139" rx="20" ry="8" transform="rotate(-35 221 139)"/><path d="m208 149 28-23m-23 23 25-22"/></g></g>';
    case 'lid': case 'red-lid': return pot(action==='lid'?'#d7c299':'#ca6e42',rice+simmer,lid)+steam;
    case 'scramble': return pan('#dfa639',pieces('egg',23,'fold-food'),spatula)+steam;
    case 'fried': return '<g class="toss-rig">'+pan('#c79f61',pieces('grain',54,'toss-food')+pieces('egg',13,'toss-food'),'',false)+'</g>'+burner+fire+steam;
    case 'red-pan': return pan('#c85335',tomatoes+simmer,'')+steam;
    case 'red-pot': return pot('#be5031',tomatoes+simmer,spoon)+steam;
    case 'fold': return pan('#d69044',tomatoes+pieces('egg',17,'fold-food'),spatula)+'<path class="egg-pour" d="M172 74q8 14 29 62" fill="none" stroke="#f9c546" stroke-width="7"/>';
    case 'plate-eggs': return '<ellipse cx="224" cy="151" rx="101" ry="28" fill="#fdf9ea" stroke="#c2bea4" stroke-width="3"/>'+tomatoes+pieces('egg',22,'serve-food');
    case 'scatter': return pot('#c56137',tomatoes+pieces('grain',45,'rain'),spoon);
    case 'fork': return pot('#cf8653',rice,fork,false)+steam;
    case 'boil-short': case 'boil-long': case 'boil-tubes': return pot('#b6d6c6',pieces(action==='boil-long'?'noodle':'tube',action==='boil-short'?17:26,'bob')+simmer,'')+steam;
    case 'drain': return '<g class="drain-stream"><path d="M200 135v37m12-40v50m13-46v34" stroke="#8dbab5" stroke-width="4"/></g><g transform="rotate(-17 224 142)"><path d="M163 106h129q-5 47-66 47t-63-47Z" fill="#8b9b93"/><ellipse cx="227" cy="106" rx="64" ry="14" fill="#d8c384"/><path d="M288 109h46" stroke="#525f53" stroke-width="8"/><g fill="#e2ece4"><circle cx="185" cy="122" r="3"/><circle cx="201" cy="131" r="3"/><circle cx="218" cy="137" r="3"/><circle cx="237" cy="137" r="3"/><circle cx="252" cy="128" r="3"/></g></g>';
    case 'grate': return board+pieces('cheese',25,'rain')+'<g transform="rotate(12 240 110)"><path d="m220 65 34 1 13 57-63 2Z" fill="#99aaa1" stroke="#596f65"/>'+[0,1,2,3].map(i=>`<path d="M220 ${78+i*10}h22" stroke="#52685f" stroke-width="3" stroke-dasharray="3 4"/>`).join('')+'<path class="grate-motion" d="m198 83 21-9 8 18-26 8Z" fill="#f4c652"/></g>';
    case 'melt': return pan('#ecc675',pieces('tube',23,'fold-food')+pieces('cheese',18),spoon,false);
    case 'gold-pan': return pan('#e2bd77',pieces('garlic',16,'bob'),spoon);
    case 'twirl': return pan('#c7a670',pieces('noodle',26,'fold-food')+pieces('garlic',6),tongs)+steam;
    case 'crush': return pan('#d5734c',pieces('tomato',25,'chopped'),spoon);
    case 'reduce': return pan('#b04329',pieces('tomato',10)+simmer,'')+steam;
    case 'coat': return pan('#be5135',pieces('tube',27,'fold-food')+pieces('tomato',7),spatula)+steam;
    default: throw Error('Unknown cooking scene: '+action);
  }
}
export function sceneArt(action, prefix = 'guide') {
  return `<svg class="kitchen-scene" viewBox="0 0 448 224" aria-hidden="true"><defs><linearGradient id="${prefix}-metal" x2="0%" y2="100%"><stop stop-color="#637c70"/><stop offset="1" stop-color="#344b41"/></linearGradient><pattern id="${prefix}-tiles" width="58" height="44" patternUnits="userSpaceOnUse"><rect width="58" height="44" fill="#e9ede3"/><path d="M58 0H0V44" fill="none" stroke="#d7dfd1" stroke-width="2"/></pattern></defs><rect width="448" height="224" fill="url(#${prefix}-tiles)"/><path d="M0 166h448v58H0Z" fill="#dbceb8"/><ellipse cx="228" cy="197" rx="119" ry="9" fill="#b9ac95" opacity=".55"/>${kitchen(action).replaceAll('url(#metal)', `url(#${prefix}-metal)`)}</svg>`;
}
