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
