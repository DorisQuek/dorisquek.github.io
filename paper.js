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
