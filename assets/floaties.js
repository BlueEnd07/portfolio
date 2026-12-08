/* Floating tool icons that drift in the page margins, on every page.
   Decorative only: they sit behind the content, ignore the mouse, and stand still
   when the visitor has reduced-motion turned on.

   To add or change an icon: edit ICONS (each one is drawn on a 48 x 48 grid), then
   put its name in LEFT or RIGHT. Keep six or fewer names per side so the same icon
   never shows twice on screen. */
(function(){
  if(document.querySelector('.floaties')) return;

  /* ---------- drawing helpers ---------- */
  // four-point sparkle centred on (x,y)
  const star = (x,y,r,cls)=>{
    const k = r*.16;
    return `<path class="${cls}" d="M${x} ${y-r}Q${x+k} ${y-k} ${x+r} ${y}Q${x+k} ${y+k} ${x} ${y+r}Q${x-k} ${y+k} ${x-r} ${y}Q${x-k} ${y-k} ${x} ${y-r}Z"/>`;
  };
  // overlapping circles drawn as one outlined shape
  const blob = (circles,cls)=>
    circles.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r+1}" class="f-ink ns"/>`).join('') +
    circles.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r-1}" class="${cls} ns"/>`).join('');

  /* ---------- the icons ---------- */
  const ICONS = {
    // Blender: the ring with three streaks, simplified
    blender:
      `<path d="M19 7l9 12M5 20h16M4 34l14-10" stroke-width="8"/>
       <circle cx="29" cy="29" r="12" class="f-ink"/>
       <path d="M19 7l9 12M5 20h16M4 34l14-10" class="s-coral" stroke-width="4"/>
       <circle cx="29" cy="29" r="11" class="f-coral ns"/>
       <circle cx="29" cy="29" r="4.5" class="f-sky"/>`,

    // Unreal Engine: the U in a ring, simplified
    unreal:
      `<circle cx="24" cy="24" r="21" class="f-paper"/>
       <circle cx="24" cy="24" r="16.5" class="f-ink ns"/>
       <path d="M16.5 15.5h5.5M19.5 15.5v11a5 5 0 0 0 10 0v-13" class="s-paper" stroke-width="3.2"/>`,

    // Gaussian splat: a cluster of soft ellipses
    gauss:
      `<ellipse cx="21" cy="20" rx="14" ry="7" transform="rotate(-28 21 20)" class="f-grape"/>
       <ellipse cx="31" cy="31" rx="10" ry="5" transform="rotate(24 31 31)" class="f-sky"/>
       <ellipse cx="13" cy="34" rx="7" ry="3.5" transform="rotate(-62 13 34)" class="f-coral"/>
       <ellipse cx="39" cy="13" rx="4.5" ry="2.5" transform="rotate(40 39 13)" class="f-sun"/>
       <circle cx="42" cy="41" r="1.6" class="f-ink"/><circle cx="6" cy="13" r="1.3" class="f-ink"/>`,

    // ComfyUI: two nodes joined by a noodle
    nodes:
      `<rect x="3" y="7" width="20" height="16" rx="3.5" class="f-paper"/>
       <path d="M6.5 7h13a3.5 3.5 0 0 1 3.5 3.5V13H3v-2.5A3.5 3.5 0 0 1 6.5 7z" class="f-grape"/>
       <rect x="25" y="25" width="20" height="16" rx="3.5" class="f-paper"/>
       <path d="M28.5 25h13a3.5 3.5 0 0 1 3.5 3.5V31H25v-2.5a3.5 3.5 0 0 1 3.5-3.5z" class="f-sun"/>
       <path d="M23 18C31 18 17 36 25 36" stroke-width="5.4"/>
       <path d="M23 18C31 18 17 36 25 36" class="s-coral" stroke-width="2.4"/>
       <circle cx="23" cy="18" r="2.4" class="f-paper"/><circle cx="25" cy="36" r="2.4" class="f-paper"/>`,

    // SuperSplat: a paint splat (own drawing, not their logo)
    splat:
      blob([[24,25,11],[13,17,5.5],[34,15,5],[37,29,5.5],[26,38,5.5],[12,32,4.5],[6,8,2.2],[43,41,2],[42,6,1.8]],'f-leaf') +
      `<path d="M19 21q2-4 6-4" class="s-paper" stroke-width="2.2"/>`,

    // AI: sparkles
    sparkle: star(21,27,17,'f-grape') + star(39,11,7,'f-sun'),

    // viewport axis gizmo: X red, Y green, Z blue
    gizmo:
      `<path d="M23 27V10M23 27l16 8M23 27L9 36" stroke-width="2.6"/>
       <circle cx="23" cy="27" r="2.4" class="f-ink"/>
       <circle cx="23" cy="9" r="5.5" class="f-sky"/>
       <circle cx="40" cy="35.5" r="5.5" class="f-coral"/>
       <circle cx="8" cy="36.5" r="5.5" class="f-leaf"/>`,

    // a cube in edit mode, vertices showing
    cube:
      `<path d="M24 6l16 9-16 9-16-9z" class="f-paper"/>
       <path d="M8 15l16 9v18L8 33z" class="f-sky"/>
       <path d="M40 15v18l-16 9V24z" class="f-sky"/>
       <g class="f-ink ns"><circle cx="24" cy="6" r="2.4"/><circle cx="40" cy="15" r="2.4"/><circle cx="40" cy="33" r="2.4"/>
       <circle cx="24" cy="42" r="2.4"/><circle cx="8" cy="33" r="2.4"/><circle cx="8" cy="15" r="2.4"/><circle cx="24" cy="24" r="2.4"/></g>`,

    camera:
      `<path d="M16.5 14l2.5-5h10l2.5 5z" class="f-sun"/>
       <rect x="5" y="14" width="38" height="26" rx="5" class="f-sun"/>
       <circle cx="24" cy="27" r="8.5" class="f-paper"/>
       <circle cx="24" cy="27" r="3.4" class="f-ink ns"/>
       <circle cx="37" cy="20" r="1.5" class="f-ink ns"/>`,

    // a phone scanning a space
    phone:
      `<g transform="rotate(-10 17 24)">
       <rect x="7" y="6" width="20" height="36" rx="4.5" class="f-paper"/>
       <rect x="10.5" y="11" width="13" height="23" rx="1.5" class="f-sky"/>
       <path d="M15.5 38h3"/></g>
       <path d="M34.1 18.9a8 8 0 0 1 0 10.2M38.7 15a14 14 0 0 1 0 18"/>`,

    // lighting work
    bulb:
      `<path d="M19 30.2A10.5 10.5 0 1 1 29 30.2V35H19z" class="f-sun"/>
       <rect x="19.5" y="35" width="9" height="5" rx="1.5" class="f-paper"/>
       <path d="M22 43.5h4M21 22l3 4 3-4M24 26v4"/>
       <path d="M24 3v3.5M10.5 7.5L13 10M37.5 7.5L35 10M4.5 21H8M43.5 21H40"/>`,

    // animation keyframes on a timeline
    keys:
      `<path d="M3 24h42"/>
       <path d="M7 19.5l4.5 4.5-4.5 4.5L2.5 24z" class="f-paper"/>
       <path d="M41 19.5l4.5 4.5-4.5 4.5-4.5-4.5z" class="f-paper"/>
       <path d="M24 14l10 10-10 10-10-10z" class="f-coral"/>`,
  };

  /* Each side cycles through its own list as you scroll. */
  const LEFT  = ['sparkle','blender','cube','gauss','camera','keys'];
  const RIGHT = ['gizmo','unreal','nodes','bulb','splat','phone'];

  /* ---------- styles ---------- */
  const css = document.createElement('style');
  css.textContent = `
  .floaties{
    --fk:var(--ink,#1c1b18);
    position:fixed;left:0;top:0;width:100%;height:100vh;height:100lvh;
    z-index:-1;pointer-events:none;overflow:hidden;user-select:none;
  }
  .floaty{position:absolute;left:0;top:0;will-change:transform}
  .floaty.right{left:auto;right:0}
  .floaty span{display:block;width:100%;height:100%}
  .floaty .bob{animation:floaty-bob var(--dur) ease-in-out var(--delay) infinite alternate}
  .floaty .sway{transform:rotate(var(--rot));animation:floaty-sway var(--dur) ease-in-out var(--delay) infinite alternate}
  .floaty svg{display:block;width:100%;height:100%;overflow:visible;
    fill:none;stroke:var(--fk);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
  .floaty .ns{stroke:none}
  .floaty .f-ink{fill:var(--fk)}
  .floaty .f-paper{fill:#fff}
  .floaty .f-coral{fill:var(--coral,#ff6b57)}
  .floaty .f-sun{fill:var(--sun,#ffc94d)}
  .floaty .f-sky{fill:var(--sky,#4d9de0)}
  .floaty .f-leaf{fill:var(--leaf,#3fa66a)}
  .floaty .f-grape{fill:var(--grape,#9a6bd6)}
  .floaty .s-paper{stroke:#fff}
  .floaty .s-coral{stroke:var(--coral,#ff6b57)}
  @keyframes floaty-bob{from{transform:translateY(calc(var(--amp)*-1))}to{transform:translateY(var(--amp))}}
  @keyframes floaty-sway{from{transform:rotate(calc(var(--rot) - var(--tilt)))}to{transform:rotate(calc(var(--rot) + var(--tilt)))}}
  @media(prefers-reduced-motion:reduce){.floaty .bob,.floaty .sway{animation:none}}
  @media print{.floaties{display:none}}`;
  document.head.appendChild(css);

  const layer = document.createElement('div');
  layer.className = 'floaties';
  layer.setAttribute('aria-hidden','true');
  document.body.appendChild(layer);

  /* ---------- layout ---------- */
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const PAD = 90;                 // how far off screen an icon travels before it wraps round
  const DEPTH = [.30,.42];        // scroll speed of the left and right side, compared with the page
  const clamp = (v,a,b)=>Math.max(a,Math.min(b,v));
  const mod = (n,m)=>((n%m)+m)%m;
  const svg = name=>`<svg viewBox="0 0 48 48" focusable="false">${ICONS[name]}</svg>`;

  // same arrangement every time a page is opened, different from page to page
  function seeded(str){
    let h = 2166136261;
    for(let i=0;i<str.length;i++){ h ^= str.charCodeAt(i); h = Math.imul(h,16777619); }
    return ()=>{
      h = (h + 0x6D2B79F5) | 0;
      let t = Math.imul(h ^ (h>>>15), h | 1);
      t ^= t + Math.imul(t ^ (t>>>7), t | 61);
      return ((t ^ (t>>>14))>>>0) / 4294967296;
    };
  }

  // empty space between the edge of the window and the page content
  function gutter(vw){
    const ref = document.querySelector('main') || document.querySelector('section');
    if(!ref) return vw*.06;
    return Math.max(0, ref.getBoundingClientRect().left + (parseFloat(getComputedStyle(ref).paddingLeft) || 0));
  }

  let items = [], span = 0, per = 0, lastW = 0, lastH = 0;

  function build(){
    const vw = document.documentElement.clientWidth, vh = window.innerHeight;
    lastW = vw; lastH = vh;
    const g = gutter(vw);
    span = vh + PAD*2;
    per = vw < 700  ? clamp(Math.round(span/360),2,3)
        : vw < 1100 ? clamp(Math.round(span/270),3,4)
        :             clamp(Math.round(span/215),3,6);
    const slot = span/per;
    const rand = seeded(location.pathname.split('/').pop() || 'index');
    layer.textContent = '';
    items = [];

    [LEFT,RIGHT].forEach((set,side)=>{
      for(let k=0;k<per;k++){
        let size, x;
        if(g >= 110){                       // roomy margin: scatter across it
          size = 40 + rand()*16;
          const lo = 12, hi = Math.max(lo, g - size - 22);
          const t = (k+side)%2 ? .5 + .5*rand() : .5*rand();
          x = lo + t*(hi-lo);
        }else if(g >= 60){                  // slim margin: one tidy column
          size = clamp(g-24,32,48);
          x = (g-size)/2 + (rand()-.5)*6;
        }else{                              // phone: small, hugging the edge
          size = clamp(g*.95,26,40);
          x = (g-size)/2;
        }
        if(side) x = -x;                    // right-hand icons are measured in from the right edge

        const el = document.createElement('div');
        el.className = side ? 'floaty right' : 'floaty';
        el.style.width = el.style.height = size.toFixed(1)+'px';
        const bob = document.createElement('span');
        bob.className = 'bob';
        bob.style.cssText = `--amp:${(5+rand()*5).toFixed(1)}px;--dur:${(5+rand()*3).toFixed(2)}s;--delay:-${(rand()*8).toFixed(2)}s`;
        const sway = document.createElement('span');
        sway.className = 'sway';
        sway.style.cssText = `--rot:${(-12+rand()*24).toFixed(1)}deg;--tilt:${(3+rand()*4).toFixed(1)}deg;--dur:${(7+rand()*4).toFixed(2)}s;--delay:-${(rand()*11).toFixed(2)}s`;
        bob.appendChild(sway); el.appendChild(bob); layer.appendChild(el);

        items.push({
          el, sway, set, k, x,
          base:(k + (side ? 1 : .5) + (rand()-.5)*.4)*slot,
          depth:DEPTH[side], wrap:null,
        });
      }
    });
    place();
  }

  let queued = false;
  function place(){
    queued = false;
    const scroll = calm ? 0 : window.scrollY;
    for(const it of items){
      const y = it.base - scroll*it.depth;
      const wrap = Math.floor(y/span);
      if(wrap !== it.wrap){               // off screen at this moment, so swap in the next icon
        it.wrap = wrap;
        it.sway.innerHTML = svg(it.set[mod(it.k - wrap*per, it.set.length)]);
      }
      it.el.style.transform = `translate3d(${it.x.toFixed(1)}px,${(y - wrap*span - PAD).toFixed(1)}px,0)`;
    }
  }

  if(!calm) window.addEventListener('scroll',()=>{ if(!queued){ queued = true; requestAnimationFrame(place); } },{passive:true});

  let timer;
  window.addEventListener('resize',()=>{
    clearTimeout(timer);
    timer = setTimeout(()=>{
      // phones resize a little whenever the address bar hides; ignore that
      if(document.documentElement.clientWidth !== lastW || Math.abs(window.innerHeight - lastH) > 150) build();
    },150);
  });

  build();
})();
