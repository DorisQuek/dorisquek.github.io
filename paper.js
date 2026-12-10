/* Paper layer, margin notes (design/paper-feel, 8 Dec 2026).
   Beside the opening text of a project page, small notes in the outer margin, like a monograph:
   role, partners, place and dates, and the project's quote. Taken from the project's own entry
   in more.js / less.js, so nothing new is written here. Notes still marked "to confirm" are left out. */
(function(){
  var id=new URLSearchParams(location.search).get('p');
  var all=[].concat(window.MORE||[],window.LESS||[]);
  var p=all.filter(function(x){return x.id===id})[0];
  if(!p)return;
  var clean=function(v){
    if(v==null)return '';
    if(Array.isArray(v))v=v.join(' · ');
    v=String(v);
    if(/class="tbc"/.test(v))return '';            /* still to confirm: keep it out of the margin */
    var d=document.createElement('div');d.innerHTML=v;return d.textContent.trim();
  };
  var esc=function(s){return s.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
  /* credits: organisations join "With"; every person credited is listed under Place, by name, in alphabetical order.
     Text still to confirm is left out; Doris herself is not listed on her own site. */
  var cr=[].concat(p.credits||[]).map(function(c){return [c[0],c[1],1]});
  /* a short card (card:1) leaves the team lists to Colllab's page */
  if(p.card)cr=cr.filter(function(c){return !/^(team|volunteers|photos|project leader)$/i.test(String(c[0]).trim())});
  if(!cr.length&&p.credit)String(p.credit).split(/<b>/).forEach(function(seg){var m=seg.split('</b>');if(m.length>1)cr.push([m[0],m[1]]);else if(seg.trim())cr.push(['With',seg,1])});
  /* in a credits list "With" means organisations; in a one-line credit after the hosts it introduces the people */
  var ORG=function(c){var l=String(c[0]).trim();return /^(partners?|supported by|hosted by|venue( sponsor)?|sponsors?|course|client|design|curation|installation|materials|initiator|collaborators|community|event by|organi[sz]ed by|organi[sz]ers?|in collaboration)/i.test(l)||(c[2]&&/^with$/i.test(l))};
  var bits=function(v,ppl){var d=document.createElement('div');d.innerHTML=String(v||'').replace(/<span class="tbc">[\s\S]*?<\/span>/g,'');
    var t=d.textContent,out=[],cur='',dep=0;
    for(var i=0;i<t.length;i++){var ch=t[i];if(ch==='(')dep++;if(ch===')')dep=Math.max(0,dep-1);if(!dep&&(ppl?/[·,;]/:/[·;]/).test(ch)){out.push(cur);cur=''}else cur+=ch}out.push(cur);
    if(ppl)out=[].concat.apply([],out.map(function(x){return x.split(/\s+and\s+/)}));
    return out.map(function(x){return x.replace(/^\s*(led by|with)\s+/i,'').replace(/[\s.]+$/,'').trim()}).filter(function(x){return x&&!/^doris quek/i.test(x)})};
  var orgs=bits(p.partners),ppl=[];
  var SKIP=/^(dates|mine plans|exhibition)$/i;
  cr.forEach(function(c){if(SKIP.test(String(c[0]).trim())||/^photographer$/i.test(String(c[1]).trim()))return;if(ORG(c))orgs.push.apply(orgs,bits(c[1]));else ppl.push.apply(ppl,bits(c[1],1))});
  /* the same name twice (spacing, a note in brackets, or "Krew-krew Kongsi" beside "KakiKongsi") shows once */
  var key=function(x){return x.replace(/\([^)]*\)/g,'').replace(/[^a-z0-9\u3400-\u9fff]/gi,'').toLowerCase()};
  var uniq=function(a){var s={};return a.filter(function(x){var k=key(x);if(!k||s[k])return false;s[k]=1;return true})};
  orgs=uniq(orgs);var ok={};orgs.forEach(function(x){ok[key(x)]=1});ppl=uniq(ppl).filter(function(x){return !ok[key(x)]}).sort(function(a,b){return a.localeCompare(b,'en',{sensitivity:'base'})});
  var rows=[['Role',clean(p.role)],['With',orgs.join(' · ')],['Place',clean(p.place)],['Credits',ppl.join(' · ')]]
    .filter(function(r){return r[1]});
  var quote=clean(p.quote);

  var place=function(){
    var lede=document.querySelector('#page .omb > .lede');
    if(!lede)return false;
    if(document.querySelector('.pp-note'))return true;
    if(rows.length){
      var n=document.createElement('aside');n.className='pp-note';n.setAttribute('aria-label','Notes');
      /* a long credit list (a whole studio) folds: the first names, then the rest behind a toggle */
      n.innerHTML=rows.map(function(r){if(r[0]==='Credits'&&ppl.length>8)return '<details class="ppcr"><summary><span>'+r[0]+'</span>'+esc(ppl.slice(0,4).join(' · '))+' <b>+ '+(ppl.length-4)+' more</b></summary><p>'+esc(ppl.slice(4).join(' · '))+'</p></details>';return '<p><span>'+r[0]+'</span>'+esc(r[1])+'</p>'}).join('');
      lede.parentNode.insertBefore(n,lede);
    }
    var two=document.querySelector('#page .omb > .otx');
    if(quote&&two){
      var q=document.createElement('aside');q.className='pp-note pp-q';
      q.innerHTML='<p>“'+esc(quote.replace(/^[“"]|[”"]$/g,''))+'”</p>';
      two.parentNode.insertBefore(q,two);
    }
    /* the park's carts: pointing at a cart (or tapping, or tabbing to it) shows the park set up for it; only that picture loads */
    [].forEach.call(document.querySelectorAll('#page .carts'),function(sec){
      var C=p.carts,v=sec.querySelector('.cview img'),cap=sec.querySelector('.cview figcaption'),bs=[].slice.call(sec.querySelectorAll('.cart')),cur=-1;
      var U=function(f,e){return 'media/'+p.id+'/'+f+'.'+e};
      var set=function(i){if(i===cur)return;cur=i;var c=C.items[i];bs.forEach(function(b,k){b.classList.toggle('on',k===i);b.setAttribute('aria-pressed',k===i)});
        v.src=U(c[1],'jpg');v.alt=p.n+': '+c[2];cap.querySelector('b').textContent=c[2];cap.querySelector('span').textContent=c[3]+'. '+c[4]};
      bs.forEach(function(b,i){b.addEventListener('mouseenter',function(){set(i)});b.addEventListener('focus',function(){set(i)});b.addEventListener('click',function(){set(i)})});
    });
    /* KongsiKL: pointing at an event type lights up who takes part (the circles fade from one state to the next) and cross-fades to that event */
    [].forEach.call(document.querySelectorAll('#page .prog'),function(sec){
      var G=p.prog,bs=[].slice.call(sec.querySelectorAll('[data-pi]')),cs=[].slice.call(sec.querySelectorAll('.pgc')),ims=[].slice.call(sec.querySelectorAll('.pgim img')),cps=[].slice.call(sec.querySelectorAll('.pgcap > span, .pgby > span')),cur=-1,warm=false;
      var set=function(i){if(i===cur)return;cur=i;var it=G.items[i];sec.classList.add('live');
        bs.forEach(function(b,k){b.classList.toggle('on',k===i);b.setAttribute('aria-pressed',k===i)});
        cs.forEach(function(c){var k=c.getAttribute('data-k');c.classList.toggle('on',it[5].indexOf(k)>=0);c.classList.toggle('adv',it[6].indexOf(k)>=0)});
        ims.forEach(function(m,k){m.classList.toggle('on',k===i+1)});cps.forEach(function(c){var k=[].indexOf.call(c.parentNode.children,c);c.classList.toggle('on',k===i+1)})};
      var wake=function(){if(warm)return;warm=true;ims.forEach(function(m){m.loading='eager'})};
      sec.addEventListener('mouseenter',wake);
      bs.forEach(function(b,i){b.addEventListener('mouseenter',function(){set(i)});b.addEventListener('focus',function(){wake();set(i)});b.addEventListener('click',function(){wake();set(i)})});
    });
    /* the plan and its zones: the zones run on by themselves, one after another, until a visitor points at one */
    [].forEach.call(document.querySelectorAll('#page .kplan'),function(z){
      var Z=p.zplan,im=z.querySelector('.zpi img'),bs=[].slice.call(z.querySelectorAll('[data-zi]')),cur=0,hold=false;
      Z.zones.forEach(function(x){var i=new Image();i.src='media/'+p.id+'/'+x[0]+'.jpg'});
      var set=function(i){cur=i;im.src='media/'+p.id+'/'+Z.zones[i][0]+'.jpg';bs.forEach(function(b,k){b.classList.toggle('on',k===i)})};
      bs.forEach(function(b,i){b.addEventListener('mouseenter',function(){hold=true;set(i)});b.addEventListener('focus',function(){hold=true;set(i)});b.addEventListener('click',function(){hold=true;set(i)})});
      z.querySelector('.zpl').addEventListener('mouseleave',function(){hold=false});
      if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(function(){var r=z.getBoundingClientRect();if(hold||r.bottom<0||r.top>innerHeight)return;set((cur+1)%bs.length)},2200);
    });
    /* words and drawings spill in as they come into view: the labels float up, the lists glide in from the side */
    (function(){var els=document.querySelectorAll('#page [data-sp]');if(!els.length)return;
      if(!('IntersectionObserver' in window)){[].forEach.call(els,function(e){e.classList.add('in')});return}
      var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
      [].forEach.call(els,function(e){io.observe(e)})})();
    /* photo sliders: a stage's photos show one at a time, large, with ‹ › and a count, instead of a wall of thumbnails */
    [].forEach.call(document.querySelectorAll('#page article.ow > .oths'),function(o){
      var ph=[].slice.call(o.querySelectorAll(':scope > button.oth'));
      if(ph.length<2||o.querySelector('.pp-car')||o.parentNode.classList.contains('grid'))return;
      var c=document.createElement('div');c.className='pp-car';
      var t=document.createElement('div');t.className='pp-trk';t.tabIndex=0;t.setAttribute('aria-label','Photos, scroll sideways');
      ph.forEach(function(b){t.appendChild(b)});
      var nav=document.createElement('div');nav.className='pp-nav';
      nav.innerHTML='<button type="button" class="pv" aria-label="Previous photo">‹</button><span class="ct">1 / '+ph.length+'</span><button type="button" class="nx" aria-label="Next photo">›</button>';
      c.appendChild(t);c.appendChild(nav);o.appendChild(c);
      var ct=nav.querySelector('.ct'),pv=nav.querySelector('.pv'),nx=nav.querySelector('.nx');
      var cur=0;   /* the photo showing; kept here so quick clicks don't depend on a scroll still under way */
      var upd=function(){ct.textContent=(cur+1)+' / '+ph.length;pv.disabled=cur<=0;nx.disabled=cur>=ph.length-1};
      var go=function(d){cur=Math.max(0,Math.min(ph.length-1,cur+d));upd();t.scrollTo({left:cur*t.clientWidth,behavior:'smooth'})};
      pv.onclick=function(){go(-1)};nx.onclick=function(){go(1)};
      t.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){go(1);e.preventDefault()}if(e.key==='ArrowLeft'){go(-1);e.preventDefault()}});
      t.addEventListener('scroll',function(){clearTimeout(t._u);t._u=setTimeout(function(){cur=Math.round(t.scrollLeft/Math.max(1,t.clientWidth));upd()},120)},{passive:true});
      upd();
    });
    /* sliders: a lazy picture off to the side waits until it is on screen, so sliding sideways showed blank frames.
       Fetch only the pictures within about two frames of where the visitor is, and only once the slider is near the screen */
    (function(){var ts=document.querySelectorAll('#page .pp-trk,#page .ctyr');if(!ts.length||!('IntersectionObserver' in window))return;
      var near=function(t){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.loading='eager';io.unobserve(e.target)}})},{root:t,rootMargin:'0px 200% 0px 200%'});
        [].forEach.call(t.querySelectorAll('img[loading="lazy"]'),function(i){io.observe(i)})};
      var out=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){near(e.target);out.unobserve(e.target)}})},{rootMargin:'600px 0px'});
      [].forEach.call(ts,function(t){out.observe(t)})})();
    /* level the two pages: when only one side has a caption line under its last picture, even it out
       so the pictures themselves end on the same line */
    var level=function(){
      var wide=matchMedia('(min-width:1100px)').matches;
      [].forEach.call(document.querySelectorAll('#page article.ow'),function(a){
        var o=a.querySelector(':scope > .oths'),m=a.querySelector(':scope > .mclip');if(!o||!m||a.classList.contains('col'))return;
        var last=o.lastElementChild;if(!last)return;
        var cap=last.querySelector(':scope > figcaption, :scope > .pp-nav');
        last.style.paddingBottom='';if(cap){cap.style.position='';cap.style.top='';cap.style.left='';cap.style.right=''}
        if(!wide)return;
        var lm=m.querySelector('video,img'),rm=last.querySelector('.pp-trk')||last.querySelector('video,img');if(!lm||!rm)return;
        var d=Math.round(rm.getBoundingClientRect().bottom-lm.getBoundingClientRect().bottom);
        if(d>1)last.style.paddingBottom=d+'px';
        else if(d<-1&&cap){last.style.position='relative';cap.style.position='absolute';cap.style.top='100%';cap.style.left='0';cap.style.right='0'}
      });
    };
    level();
    if(window.ResizeObserver){var lt;new ResizeObserver(function(){clearTimeout(lt);lt=setTimeout(level,80)}).observe(document.querySelector('#page .omb')||document.body)}
    addEventListener('resize',function(){clearTimeout(lt);lt=setTimeout(level,80)});
    return true;
  };
  if(!place()){
    var mo=new MutationObserver(function(){if(place())mo.disconnect()});
    mo.observe(document.getElementById('page')||document.body,{childList:true,subtree:true});
  }
})();

/* Paper layer, homepage (design/paper-feel, 8 Dec 2026).
   A colophon at the end (contents page and half-titles removed 8 Dec at Doris's request). */
(function(){
  var stage=document.getElementById('stage');
  if(!stage)return;
  var build=function(){
    var slides=[].slice.call(stage.querySelectorAll(':scope > .slide'));
    if(slides.length<5||!slides.every(function(s){return s.querySelector('.fpn b')}))return false;
    if(document.querySelector('.pp-colo'))return true;
    var foot=document.querySelector('footer.g');
    if(foot){
      var d=new Date(document.lastModified);
      var ed=isNaN(d)?'':d.getDate()+' '+['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getMonth()]+' '+d.getFullYear();
      var c=document.createElement('aside');c.className='pp-colo';c.setAttribute('aria-label','Colophon');
      c.innerHTML='<p class="pp-lbl">Colophon</p><p>Doris Quek, <em>Selected works, 2012–2026</em>. Set in IBM Plex Serif, IBM Plex Mono and Inter.'
        +(ed?' This edition '+ed+'.':'')+'</p>';
      foot.parentNode.insertBefore(c,foot);
    }
    return true;
  };
  if(!build()){
    var mo=new MutationObserver(function(){if(build())mo.disconnect()});
    mo.observe(stage,{childList:true,subtree:true});
  }
})();

/* === lukis-siang-malam === */
/* As on Doris's Wix page: the 28 drawings come before the credits. Marks the page so paper.css can set them in three columns. */
(function(){
  if(new URLSearchParams(location.search).get('p')!=='lukis-siang-malam')return;
  document.documentElement.classList.add('pp-lsm');
  var move=function(){
    var w=document.querySelector('#page .wall');if(!w)return false;
    var ws=w.closest('section');
    var cr=[].filter.call(document.querySelectorAll('#page section.s'),function(s){var h=s.querySelector('h2');return h&&/^Credits/.test(h.textContent)})[0];
    if(ws&&cr&&ws.compareDocumentPosition(cr)&Node.DOCUMENT_POSITION_PRECEDING)cr.parentNode.insertBefore(ws,cr);
    return true;
  };
  if(!move()){
    var mo=new MutationObserver(function(){if(move())mo.disconnect()});
    mo.observe(document.getElementById('page')||document.body,{childList:true,subtree:true});
  }
})();

/* === forest-school === */
/* Walking in (Forest School): the drawing's layers move at different rates as the page scrolls past a pinned stage,
   so the reader walks from the whole site into the building, then through the eye-level views, one short passage at each step.
   Reduced motion or no script: nothing here runs and the layers stay stacked as one drawing. */
(function(){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var cl=function(x){return x<0?0:x>1?1:x};
  var ez=function(x){x=cl(x);return x*x*(3-2*x)};
  var init=function(sec){
    if(sec.classList.contains('go'))return;
    var L=[].slice.call(sec.querySelectorAll('.fsw-l')),T=[].slice.call(sec.querySelectorAll('.fsw-t')),
        V=[].slice.call(sec.querySelectorAll('.fsw-v')),bar=sec.querySelector('.fsw-bar'),n=T.length,
        first=V.length?+V[0].dataset.v:n,ticking=false,live=false,cur=-1;
    sec.classList.add('go');
    var bleed=function(){var r=sec.parentElement.getBoundingClientRect(),cw=document.documentElement.clientWidth;
      sec.style.setProperty('--fsx',(-r.left)+'px');sec.style.setProperty('--fsw',cw+'px')};
    var tf=function(el,s,y,o){el.style.transform='translate3d(0,'+y.toFixed(2)+'%,0) scale('+s.toFixed(4)+')';el.style.opacity=o.toFixed(3)};
    var draw=function(){ticking=false;
      var r=sec.getBoundingClientRect(),vh=innerHeight,P=cl(-r.top/Math.max(1,r.height-vh)),s=P*n,
          k=innerWidth<761?.75:1;
      /* 0–1 the building alone; 1–2 the forest grows in; 2–3 the people; 3–first the camera moves in */
      var a0=ez((s-.8)/.7),a1=ez((s-1)/.7),a2=ez((s-1.2)/.7),ap=ez((s-1.95)/.7),z=ez((s-2.75)/(first-2.75-.35))*k,g=.93+.07*ez(s/1.2);
      if(L[0])tf(L[0],g*(1+.22*z),(1-a0)*5,a0);
      if(L[1])tf(L[1],g*(1+.5*z),(1-a1)*7,a1);
      if(L[2])tf(L[2],g*(1+1.15*z),0,1);
      if(L[3])tf(L[3],g*(1+1.15*z),(1-ap)*1.5,ap);
      if(L[4])tf(L[4],g*(1+2.6*z),(1-a2)*16,a2*(1-cl(z*1.4)));
      V.forEach(function(f){var i=+f.dataset.v,v=ez((s-(i-.4))/.5);f.style.opacity=v.toFixed(3);
        f.style.transform='scale('+(1.06-.06*ez((s-(i-.4))/1.2)).toFixed(4)+')'});
      var on=Math.min(n-1,Math.floor(s+.15));
      if(on!==cur){T.forEach(function(t,i){t.classList.toggle('on',i===on)});cur=on}
      if(bar)bar.style.setProperty('--p',P.toFixed(4));
    };
    var ask=function(){if(live&&!ticking){ticking=true;requestAnimationFrame(draw)}};
    new IntersectionObserver(function(es){live=es[0].isIntersecting;if(live){bleed();ask()}},{rootMargin:'50% 0px'}).observe(sec);
    addEventListener('scroll',ask,{passive:true});
    addEventListener('resize',function(){bleed();ask()},{passive:true});
    bleed();live=true;draw();
  };
  var find=function(){var s=document.querySelector('#page .fsw');if(s){init(s);return true}return false};
  if(!find()){var pg=document.getElementById('page');if(!pg)return;
    var mo=new MutationObserver(function(){if(find())mo.disconnect()});mo.observe(pg,{childList:true,subtree:true})}
})();

/* === urban-linear-park === */
/* 1. The park through the day: the frames of the axonometrics cross-fade one after another while the drawing is on screen.
      The tick under a frame fills while it shows; a tick jumps to its frame and pauses; the round button plays or pauses.
      Only the first frame loads with the page, the rest once the drawing comes near. Still frames for reduced motion.
   2. The linear path: pointing at (or tapping) a module on the path shows its spatial-experience plan and its quality. */
(function(){
  var DUR=2600,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var initT=function(sec){
    if(sec._ul)return;sec._ul=1;
    var ims=[].slice.call(sec.querySelectorAll('.ulst img')),ts=[].slice.call(sec.querySelectorAll('[data-ti]')),
        pp=sec.querySelector('.ulpp'),tm=sec.querySelector('.ultm'),cur=0,playing=!still,seen=false,loaded=false,timer=0;
    sec.style.setProperty('--uld',DUR+'ms');
    var load=function(){if(loaded)return;loaded=true;ims.forEach(function(m){var s=m.getAttribute('data-src');if(s){m.src=s;m.removeAttribute('data-src')}})};
    var show=function(i){
      cur=(i+ims.length)%ims.length;
      ims.forEach(function(m,k){m.classList.toggle('on',k===cur)});
      ts.forEach(function(b,k){var on=k===cur;b.classList.remove('on');b.setAttribute('aria-pressed',on)});
      void sec.offsetWidth;ts[cur].classList.add('on');   /* re-adding restarts the fill */
      var b=ts[cur].getAttribute('aria-label').split(', ');
      tm.querySelector('b').textContent=b.slice(1).join(', ');
      tm.querySelector('span').textContent=(ims[cur].alt.split(', ').slice(0,2).join(' · '));
    };
    var tick=function(){clearTimeout(timer);if(!playing||!seen||document.hidden)return;
      timer=setTimeout(function(){var n=ims[(cur+1)%ims.length];
        if(n.getAttribute('data-src')||!n.complete){timer=setTimeout(tick,300);return}   /* wait for the next frame to arrive */
        show(cur+1);tick()},DUR)};
    var setPlay=function(on){playing=on;sec.classList.toggle('run',on&&seen);pp.classList.toggle('paused',!on);pp.setAttribute('aria-label',on?'Pause':'Play');
      if(on){show(cur)}tick()};
    pp.addEventListener('click',function(){setPlay(!playing)});
    ts.forEach(function(b,i){b.addEventListener('click',function(){load();show(i);setPlay(false)})});
    if('IntersectionObserver' in window){
      new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)load()})},{rootMargin:'600px 0px'}).observe(sec);
      new IntersectionObserver(function(es){es.forEach(function(e){seen=e.isIntersecting;sec.classList.toggle('run',playing&&seen);tick()})},{threshold:.35}).observe(sec.querySelector('.ulst'));
    }else{load();seen=true}
    document.addEventListener('visibilitychange',tick);
    setPlay(playing);
  };
  var initX=function(sec){
    if(sec._ul)return;sec._ul=1;
    var bs=[].slice.call(sec.querySelectorAll('[data-xi]')),ims=[].slice.call(sec.querySelectorAll('.ulsxi img')),ps=[].slice.call(sec.querySelectorAll('.ulsxt p')),cur=0;
    var set=function(i){if(i===cur)return;cur=i;
      bs.forEach(function(b,k){b.classList.toggle('on',k===i);b.setAttribute('aria-pressed',k===i)});
      ims.forEach(function(m,k){m.classList.toggle('on',k===i)});ps.forEach(function(q,k){q.classList.toggle('on',k===i)})};
    var warm=function(){ims.forEach(function(m){m.loading='eager'})};
    sec.addEventListener('mouseenter',warm);sec.addEventListener('touchstart',warm,{passive:true});
    bs.forEach(function(b,i){b.addEventListener('mouseenter',function(){set(i)});b.addEventListener('focus',function(){warm();set(i)});b.addEventListener('click',function(){warm();set(i)})});
  };
  var run=function(){
    var t=document.querySelectorAll('#page .ulpt'),x=document.querySelectorAll('#page .ulpx');
    [].forEach.call(t,initT);[].forEach.call(x,initX);return t.length||x.length;
  };
  if(!document.getElementById('page'))return;
  if(!run()){var mo=new MutationObserver(function(){if(run())mo.disconnect()});mo.observe(document.getElementById('page'),{childList:true,subtree:true})}
})();
/* === wix-d === drawing sets (p.wxd): two frames open on hover, focus or tap; more frames step on by themselves while in view, like the old GIFs (with reduced motion they wait for a tap) */
(function(){
  var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var init=function(f){
    if(f._wx)return;f._wx=1;
    var ims=[].slice.call(f.querySelectorAll('.wxd-st img')),cur=0,m=f.getAttribute('data-m'),seen=false;
    var set=function(i){cur=i;ims.forEach(function(x,k){x.classList.toggle('on',k===i)})};
    var warm=function(){ims.forEach(function(x){x.loading='eager'})};
    if(m==='tap'){
      if(matchMedia('(hover:hover)').matches){f.addEventListener('mouseenter',function(){warm();set(1)});f.addEventListener('mouseleave',function(){set(0)})}
      f.addEventListener('focus',warm);
      f.addEventListener('click',function(){warm();set(cur?0:1)});
      f.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();set(cur?0:1)}});
    }else{
      var step=function(){set((cur+1)%ims.length)};
      f.addEventListener('click',function(){warm();step()});
      f.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();step()}});
      if(!calm&&'IntersectionObserver' in window){
        new IntersectionObserver(function(es){es.forEach(function(e){seen=e.isIntersecting;if(seen)warm()})},{rootMargin:'200px 0px'}).observe(f);
        setInterval(function(){if(seen&&!document.hidden)step()},1100);
      }
    }
  };
  var run=function(){var fs=document.querySelectorAll('#page .wxd .wxd-f[data-m]');[].forEach.call(fs,init);return fs.length};
  if(!document.getElementById('page'))return;
  if(!run()){var mo=new MutationObserver(function(){if(run())mo.disconnect()});mo.observe(document.getElementById('page'),{childList:true,subtree:true})}
})();

/* === wix-a === Temu Tamu Timun: the seven market-exhibition photos set into the text (as on the old site): one wide, then rows of three */
(function(){
  if(new URLSearchParams(location.search).get('p')!=='temu-tamu-timun')return;
  var pg=document.getElementById('page');if(!pg)return;
  var run=function(){var t=pg.querySelector('.txf.n7');if(t)t.classList.add('wixa-tt');return !!t};
  if(!run()){var mo=new MutationObserver(function(){if(run())mo.disconnect()});mo.observe(pg,{childList:true,subtree:true})}
})();
/* === wix-b === PJ6 Micro Park: choosing a cart builds the park up for that use, module by module,
   as the old site's animations did, ending on the finished view. Frames load only for the cart chosen;
   with reduced motion the finished view shows at once. */
(function(){
  var id=new URLSearchParams(location.search).get('p');
  if(id!=='pj6-micro-park')return;
  var p=[].concat(window.MORE||[],window.LESS||[]).filter(function(x){return x.id===id})[0];
  if(!p||!p.carts||!p.carts.seq)return;
  var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,STEP=750;
  var init=function(sec){
    if(sec._wxb)return;sec._wxb=1;
    var fig=sec.querySelector('.cview'),bs=[].slice.call(sec.querySelectorAll('.cart'));if(!fig)return;
    fig.classList.add('wxb-cv');
    var lay=document.createElement('div');lay.className='wxb-seq';lay.setAttribute('aria-hidden','true');fig.insertBefore(lay,fig.firstChild);
    var cur=-1,run=0,dwell=0;
    var play=function(i){
      if(i===cur)return;cur=i;var my=++run;lay.innerHTML='';lay.classList.remove('on');
      var fs=p.carts.seq[i]||[];if(still||!fs.length)return;
      var ims=fs.map(function(f){var m=new Image();m.alt='';m.src='media/'+p.id+'/'+f+'.jpg';lay.appendChild(m);return m});
      var ready=function(m){return new Promise(function(r){if(m.complete)r();else{m.onload=m.onerror=function(){r()}}})};
      Promise.all(ims.map(ready)).then(function(){
        if(my!==run)return;var k=0;ims[0].classList.add('on');lay.classList.add('on');
        var next=function(){if(my!==run)return;k++;
          if(k<ims.length){ims[k].classList.add('on');setTimeout(next,STEP)}
          else lay.classList.remove('on')};          /* the finished view underneath shows through */
        setTimeout(next,STEP)});
    };
    bs.forEach(function(b,i){
      b.addEventListener('mouseenter',function(){clearTimeout(dwell);dwell=setTimeout(function(){play(i)},140)});
      b.addEventListener('mouseleave',function(){clearTimeout(dwell)});
      b.addEventListener('focus',function(){play(i)});b.addEventListener('click',function(){play(i)});
    });
  };
  var go=function(){var s=document.querySelectorAll('#page .carts');[].forEach.call(s,init);return s.length};
  if(!document.getElementById('page'))return;
  if(!go()){var mo=new MutationObserver(function(){if(go())mo.disconnect()});mo.observe(document.getElementById('page'),{childList:true,subtree:true})}
})();
