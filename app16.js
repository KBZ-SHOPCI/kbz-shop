(function(){
'use strict';
var K=window.K;
if(!K)return;
var esc=K.esc,KEY='product_order',query='';

function cat(p){return p.category||'Autres';}
function nz(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function saved(){
  try{return JSON.parse(K.cfg[KEY]||'{}')||{};}catch(e){return{};}
}
/* Trie chaque categorie a ses propres emplacements ; les nouveaux produits passent devant */
function apply(){
  var o=saved(),P=K.state.products,g={};
  P.forEach(function(p,i){
    var c=cat(p);
    if(o[c])(g[c]=g[c]||[]).push({p:p,i:i});
  });
  Object.keys(g).forEach(function(c){
    var slots=g[c].map(function(x){return x.i;});
    function rank(x){var r=o[c].indexOf(x.p.id);return r<0?x.i-1e9:r;}
    g[c].sort(function(a,b){return rank(a)-rank(b);})
      .forEach(function(x,n){P[slots[n]]=x.p;});
  });
}
var load0=K.loadProducts;
K.loadProducts=async function(){await load0();apply();};

var st=document.createElement('style');
st.textContent=
'.og{position:fixed;inset:0;z-index:85;background:#f4f6fb;display:flex;flex-direction:column}'+
'.og header{display:flex;align-items:center;gap:12px;padding:12px 16px;background:#2447e5;color:#fff;font-weight:800;font-size:17px}'+
'.og header button{width:44px;height:44px;color:#fff;font-size:24px}'+
'.og .chips{padding:12px 16px;flex:none}'+
'.og .chip.on{background:#2447e5;border-color:#2447e5}'+
'.ogl{flex:1;overflow-y:auto;padding:0 16px 16px}'+
'.ogr{display:flex;align-items:center;gap:10px;margin-bottom:8px;padding:8px 8px 8px 0;background:#fff;border:1px solid #e3e7f0;border-radius:14px;user-select:none;-webkit-user-select:none}'+
'.ogr.drag{border-color:#2447e5;box-shadow:0 8px 20px rgba(36,71,229,.3);background:#eef2ff}'+
'.ogh{flex:none;width:48px;height:56px;touch-action:none;cursor:grab;font-size:24px;color:#5b6478}'+
'.ogn{flex:none;width:28px;height:28px;border-radius:50%;background:#ffc933;font:800 13px/28px system-ui;text-align:center}'+
'.ogr img{width:52px;height:52px;border-radius:10px;object-fit:cover;pointer-events:none}'+
'.ogr b{flex:1;min-width:0;font-size:14px;line-height:1.3}'+
'.og footer{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:12px 16px calc(12px + env(safe-area-inset-bottom));background:#fff;border-top:1px solid #e3e7f0}';
document.head.appendChild(st);

function open(tab){
  var names=(K.CATS||[]).slice();
  K.state.products.forEach(function(p){if(names.indexOf(cat(p))<0)names.push(cat(p));});
  var cur=names[0],dirty=false,busy=false;
  var m=document.createElement('div');
  m.className='og';
  m.innerHTML='<header><button data-x="close" aria-label="Retour">←</button><span>Organiser les produits</span></header>'+
    '<div class="chips"></div><div class="ogl"></div>'+
    '<footer><button class="btn alt" data-x="reset">Réinitialiser</button><button class="btn" data-x="save">Enregistrer</button></footer>';
  document.body.appendChild(m);
  var chips=K.$('.chips',m),list=K.$('.ogl',m);

  function number(){K.$$('.ogn',list).forEach(function(n,i){n.textContent=i+1;});}
  function draw(){
    dirty=false;
    chips.innerHTML=names.map(function(c){
      return'<button class="chip'+(c===cur?' on':'')+'" data-c="'+esc(c)+'">'+esc(c)+'</button>';
    }).join('');
    var l=K.state.products.filter(function(p){return cat(p)===cur;});
    list.innerHTML=l.length?l.map(function(p){
      return'<div class="ogr" data-id="'+esc(p.id)+'"><button class="ogh" aria-label="Déplacer '+esc(p.name)+'">≡</button><span class="ogn"></span><img src="'+esc(K.cover(p))+'" alt=""><b>'+esc(p.name)+(p.visible?'':' <span class="mut">(masqué)</span>')+'</b></div>';
    }).join(''):'<p class="mut center">Aucun produit.</p>';
    number();
    list.scrollTop=0;
  }
  function leave(){return!dirty||confirm('Abandonner les changements non enregistrés ?');}
  function close(){
    window.removeEventListener('popstate',close);
    m.remove();
  }

  list.addEventListener('pointerdown',function(e){
    var h=e.target.closest('.ogh');
    if(!h||busy)return;
    e.preventDefault();
    var row=h.parentNode,y=e.clientY,id=e.pointerId;
    row.classList.add('drag');
    /* La ligne tenue reste en place dans la page : ce sont les voisines qui bougent */
    function mid(el){var r=el.getBoundingClientRect();return r.top+r.height/2;}
    function place(){
      var n;
      while((n=row.previousElementSibling)&&y<mid(n)){list.insertBefore(n,row.nextSibling);dirty=true;}
      while((n=row.nextElementSibling)&&y>mid(n)){list.insertBefore(n,row);dirty=true;}
      number();
    }
    var timer=setInterval(function(){
      var r=list.getBoundingClientRect();
      if(y<r.top+60)list.scrollTop-=10;
      else if(y>r.bottom-60)list.scrollTop+=10;
      else return;
      place();
    },30);
    function move(ev){if(ev.pointerId===id){y=ev.clientY;place();}}
    function end(ev){
      if(ev.pointerId!==id)return;
      clearInterval(timer);
      row.classList.remove('drag');
      document.removeEventListener('pointermove',move);
      document.removeEventListener('pointerup',end);
      document.removeEventListener('pointercancel',end);
    }
    document.addEventListener('pointermove',move);
    document.addEventListener('pointerup',end);
    document.addEventListener('pointercancel',end);
  });

  m.onclick=async function(e){
    var b=e.target.closest('[data-x],[data-c]');
    if(!b||busy)return;
    var x=b.getAttribute('data-x');
    if(b.hasAttribute('data-c')){
      if(leave()){cur=b.getAttribute('data-c');draw();}
    }else if(x==='close'){
      if(leave()){close();K.tabs.products.render(tab);}
    }else if(x==='reset'){
      draw();K.toast('Dernier ordre enregistré rétabli');
    }else if(x==='save'){
      var o=saved();
      o[cur]=K.$$('.ogr',list).map(function(r){return r.getAttribute('data-id');});
      busy=true;b.disabled=true;
      try{
        var v=JSON.stringify(o);
        var r=await K.sb.from('settings').upsert([{key:KEY,value:v}],{onConflict:'key'});
        if(r.error)throw new Error(r.error.message);
        K.cfg[KEY]=v;
        await K.loadProducts();
        draw();
        K.toast('Ordre enregistré ✓');
      }catch(err){K.toast(err.message,1);}
      busy=false;b.disabled=false;
    }
  };
  window.addEventListener('popstate',close);
  draw();
}

/* Recherche par nom ou categorie, sans nouvelle requete */
function search(el){
  var add=el.querySelector('[data-new]');
  if(!add)return;
  var q=document.createElement('input');
  q.type='search';
  q.placeholder='Rechercher un produit...';
  q.setAttribute('aria-label','Rechercher un produit');
  q.style.marginTop='10px';
  q.value=query;
  var none=document.createElement('p');
  none.className='mut center';
  none.textContent='Aucun produit trouvé.';
  el.insertBefore(q,add.nextSibling);
  el.appendChild(none);
  function filter(){
    query=q.value;
    var s=nz(query).trim(),found=0;
    K.$$('[data-p]',el).forEach(function(row){
      var t=row.querySelector('.t');
      var txt=nz(t.querySelector('b').textContent+' '+t.querySelector('.mut').textContent.split('·')[0]);
      var ok=!s||txt.indexOf(s)>=0;
      row.style.display=ok?'':'none';
      if(ok)found++;
    });
    none.style.display=s&&!found?'':'none';
  }
  q.oninput=filter;
  filter();
}

var tabP=K.tabs&&K.tabs.products;
if(tabP){
  var render0=tabP.render;
  tabP.render=function(el){
    render0(el);
    search(el);
    if(K.state.staff.role!=='admin')return;
    var b=document.createElement('button');
    b.className='btn alt full';
    b.style.marginBottom='10px';
    b.textContent='⇅ Organiser les produits';
    b.onclick=function(){open(el);};
    el.insertBefore(b,el.firstChild);
  };
}
})();
// FIN app16.js
