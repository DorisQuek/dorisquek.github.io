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
    /* spreads: each knows how many there are, for its "spread 1 / 3" folio */
    var sp=[].filter.call(document.querySelectorAll('#page article.ow'),function(a){return a.querySelector(':scope > .oths')});
    sp.forEach(function(a){a.setAttribute('data-of',sp.length)});
    return true;
  };
  if(!place()){
    var mo=new MutationObserver(function(){if(place())mo.disconnect()});
    mo.observe(document.getElementById('page')||document.body,{childList:true,subtree:true});
  }
})();

/* Paper layer, homepage (design/paper-feel, 8 Dec 2026).
   A contents page under the title, a half-title pause before each focus, and a colophon at the end.
   Names and lines come from the focus panels the page already builds; nothing new is written. */
(function(){
  var stage=document.getElementById('stage');
  if(!stage)return;
  var esc=function(s){return s.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
  var two=function(i){return (i<9?'0':'')+(i+1)};
  var build=function(){
    var slides=[].slice.call(stage.querySelectorAll(':scope > .slide'));
    if(slides.length<5||!slides.every(function(s){return s.querySelector('.fpn b')}))return false;
    if(document.querySelector('.pp-toc'))return true;
    var items=slides.map(function(s,i){
      var name=s.querySelector('.fpn b').textContent.trim();
      var line=(s.querySelector('.fpd')||{}).textContent||'';
      s.setAttribute('data-ht',name);
      return '<li><a href="#'+s.id+'"><span class="n">'+esc(name)+'</span>'+(line?'<em>'+esc(line.trim())+'</em>':'')
        +'<i aria-hidden="true"></i><span class="f">'+two(i)+'</span></a></li>';
    });
    var mast=document.querySelector('header.mast2');
    if(mast){
      var toc=document.createElement('nav');toc.className='pp-toc';toc.setAttribute('aria-label','Contents');
      toc.innerHTML='<p class="pp-lbl">Contents</p><ol>'+items.join('')+'<li class="ar"><a href="#arc"><span class="n">Archive</span><i aria-hidden="true"></i><span class="f">'+two(slides.length)+'</span></a></li></ol>';
      mast.parentNode.insertBefore(toc,mast.nextSibling);
    }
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
