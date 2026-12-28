(function(){
  "use strict";
  const C=window.RTT_CONTENT||{}, $=id=>document.getElementById(id);
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const byDate=a=>[...(a||[])].sort((x,y)=>(y.date||'').localeCompare(x.date||''));
  const fmt=v=>v?new Intl.DateTimeFormat('en',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(v+'T00:00:00Z')):'Date not published';
  const ext='target="_blank" rel="noopener noreferrer"';

  /* the table, seen from above: five seats taken, one open */
  function table(el,o){
    const cx=280, cy=270, R=150, D=212, ink=o.dark?'#faf8f3':'#0f2a33', top=o.dark?'#16353f':'#ffffff';
    const seats=[{a:0,r:40,c:'var(--orange)'},{a:60,r:30,c:'var(--green)'},{a:120,r:37,c:'var(--blue)'},{a:180,r:40,open:true},{a:240,r:40,c:'var(--green)'},{a:300,r:32,c:'var(--blue)'}];
    const seat=s=>{ const g=`transform="rotate(${s.a} ${cx} ${cy}) translate(${cx} ${cy-D})"`;
      return s.open
        ? `<g ${g}><circle r="${s.r}" fill="none" stroke="var(--orange)" stroke-width="3.5" stroke-dasharray="7 8" stroke-linecap="round"/></g>`
        : `<g ${g} fill="${s.c}"><circle r="${s.r}"/><path d="M${-s.r*.45},${s.r*.8} Q${-s.r*.05},${s.r*1.75} ${s.r*.22},${s.r*1.8} Q${s.r*.3},${s.r*1.35} ${s.r*.62},${s.r*.7} Z"/></g>`; };
    const ring=(id,r,txt,cls,size)=>`<g class="spin ${cls}"><path id="${id}" d="M${cx},${cy-r} a${r},${r} 0 1 1 -0.01,0" fill="none"/><text font-family="Figtree,sans-serif" font-weight="700" font-size="${size}" letter-spacing="1.2" fill="${ink}"><textPath href="#${id}" textLength="${(2*Math.PI*r-6).toFixed(0)}" lengthAdjust="spacing">${txt}</textPath></text></g>`;
    const text=o.text?ring(o.id+'a',118,'ARE YOU SOLVING THE RIGHT PROBLEM? ✳ HOW DO YOU KNOW YOU’RE ON THE RIGHT PATH? ✳ ','',13.5)
      +ring(o.id+'b',88,'VISION AND TRUST IN ENTREPRENEURSHIP ✳ VALUE IN ORGANISATIONS ✳ ','rev',12):'';
    const center=o.text?`<clipPath id="${o.id}c"><circle cx="${cx}" cy="${cy}" r="52"/></clipPath><image href="assets/rtt-jogja-logo.jpg" x="${cx-60}" y="${cy-60}" width="120" height="120" clip-path="url(#${o.id}c)"/>`:'';
    el.innerHTML=`<svg viewBox="0 0 560 570" xmlns="http://www.w3.org/2000/svg">
      <circle cx="${cx}" cy="${cy}" r="${R}" fill="${top}" stroke="${ink}" stroke-width="3"/>
      ${text}${center}${seats.map(seat).join('')}
      <text x="${cx}" y="${cy+D+72}" text-anchor="middle" font-family="Figtree,sans-serif" font-weight="700" font-size="${o.dark?22:17}" fill="${o.dark?'var(--orange)':ink}">${o.dark?'yours':'↑ your seat'}</text>
    </svg>`;
  }
  table($('heroTable'),{id:'ht',text:true});
  table($('joinTable'),{id:'jt',dark:true});

  const row=i=>`<a class="row" href="${esc(i.url)}" ${ext}><time datetime="${esc(i.date||'')}">${fmt(i.date)}</time><span class="t">${esc(i.title)}<small>${esc(i.source)}</small></span><span class="ar" aria-hidden="true">↗</span></a>`;
  function toggle(btn,box,rows,first,noun){
    let open=false;
    const draw=()=>{ box.innerHTML=rows.slice(0,open?rows.length:first).map(row).join(''); box.hidden=!box.innerHTML;
      btn.textContent=open?`Show fewer ${noun}`:`Show all ${rows.length+(btn.dataset.extra|0)} ${noun}`;
      btn.setAttribute('aria-expanded',String(open));
      btn.hidden=rows.length<=first; };
    btn.onclick=()=>{open=!open;draw();}; draw();
  }

  const nt=C.nextTable;
  if(nt){
    if(nt.when&&$('tWhen')) $('tWhen').textContent=nt.when;
    if(nt.whenNote&&$('tWhenNote')) $('tWhenNote').textContent=nt.whenNote;
    if(nt.where&&$('tWhere')) $('tWhere').textContent=nt.where;
    if(nt.whereNote&&$('tWhereNote')) $('tWhereNote').textContent=nt.whereNote;
    if(nt.how&&$('tHow')) $('tHow').textContent=nt.how;
    if(nt.howNote&&$('tHowNote')) $('tHowNote').textContent=nt.howNote;
    if(nt.dock&&$('dockText')) $('dockText').textContent=nt.dock;
  }

  const videos=byDate(C.videos);
  if(videos.length){ const f=videos[0];
    $('feature').innerHTML=`<a class="feature" href="${esc(f.url)}" ${ext}><div class="thumb">${f.image?`<img src="${esc(f.image)}" alt="">`:''}<span class="play" aria-hidden="true">▶</span></div>
      <div class="meta"><span class="tag">Latest</span><span>${fmt(f.date)}</span><span>${esc(f.source)}</span></div><h3>${esc(f.title)}</h3></a>`;
    $('videoMore').dataset.extra=1; toggle($('videoMore'),$('videoRows'),videos.slice(1),6,'videos'); }

  const ig=byDate(C.instagram);
  const drawIg=(all)=>{
    $('tiles').innerHTML=ig.slice(0,all?ig.length:4).map(i=>`<a class="tile" href="${esc(i.url)}" ${ext}><time datetime="${esc(i.date||'')}">${fmt(i.date)}</time><strong>${esc(i.title)}</strong></a>`).join('');
    const btn=$('igMore');
    if(btn){ btn.hidden=ig.length<=4; btn.textContent=all?'Show fewer Instagram posts':`Show all ${ig.length} Instagram posts`; btn.setAttribute('aria-expanded',String(all)); }
  };
  let igOpen=false; if($('igMore')) $('igMore').onclick=()=>{ igOpen=!igOpen; drawIg(igOpen); }; drawIg(false);

  const stories=byDate(C.stories);
  $('cards').innerHTML=stories.slice(0,3).map(i=>`<a class="card" href="${esc(i.url)}" ${ext}><div class="thumb">${i.image?`<img src="${esc(i.image)}" alt="" loading="lazy">`:''}</div><time datetime="${esc(i.date||'')}">${fmt(i.date)} · ${esc(i.source)}</time><h3>${esc(i.title)}</h3>${i.description?`<p>${esc(i.description)}</p>`:''}</a>`).join('');
  $('storyMore').dataset.extra=3; toggle($('storyMore'),$('storyRows'),stories.slice(3),0,'stories');

  const stCls=s=>({live:'st-live',building:'st-build',shipped:'st-ship'}[(s||'').toLowerCase()]||'st-ship');
  $('projectCards').innerHTML=byDate(C.projects).map(i=>`<a class="proj" href="${esc(i.url)}" ${ext}><div class="ph">${esc(i.placeholder||i.source).replace(/\n/g,'<br>')}</div><div><div class="p-meta">${i.status?`<span class="st ${stCls(i.status)}">${esc(i.status)}</span>`:''}<time datetime="${esc(i.date||'')}">${fmt(i.date)} · ${esc(i.source)}</time></div><h3>${esc(i.title)}</h3>${i.description?`<p>${esc(i.description)}</p>`:''}</div></a>`).join('');

  $('year').textContent=new Date().getFullYear();
  if(C.meta&&C.meta.updatedAt&&$('synced')) $('synced').textContent=` · Synced ${fmt(C.meta.updatedAt)}`;
  /* phone: the bottom bar appears once the hero buttons have scrolled away, and hides again at the join section */
  if('IntersectionObserver' in window){ const seen=new Set(), dock=$('dock');
    const io=new IntersectionObserver(es=>{ es.forEach(e=>e.isIntersecting?seen.add(e.target):seen.delete(e.target)); dock.classList.toggle('away',seen.size>0); });
    io.observe(document.querySelector('.hero .cta')); io.observe($('join')); } else $('dock').classList.remove('away');
  const q=new URLSearchParams(location.search);
  if(q.get('open')){ $('videoMore').click(); $('storyMore').click(); }
})();
