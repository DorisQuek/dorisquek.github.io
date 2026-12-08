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
  var rows=[['Role',clean(p.role)],['With',clean(p.partners)],['Place',clean(p.place)],['When',clean(p.y)]]
    .filter(function(r){return r[1]});
  var quote=clean(p.quote);

  var place=function(){
    var lede=document.querySelector('#page .omb > .lede');
    if(!lede)return false;
    if(document.querySelector('.pp-note'))return true;
    if(rows.length){
      var n=document.createElement('aside');n.className='pp-note';n.setAttribute('aria-label','Notes');
      n.innerHTML=rows.map(function(r){return '<p><span>'+r[0]+'</span>'+esc(r[1])+'</p>'}).join('');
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
