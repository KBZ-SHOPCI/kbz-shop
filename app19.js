(function(){
'use strict';
var K=window.K;
if(!K||!K.views||!K.views.product)return;
var esc=K.esc,KEY='kbz_vu';

/* Une vue par produit et par visite ; l'equipe connectee n'est pas comptee */
function count(id){
  if(!id||K.state.staff||!K.state.products.some(function(p){return p.id===id&&p.visible;}))return;
  var seen=[];
  try{seen=JSON.parse(sessionStorage.getItem(KEY)||'[]');}catch(e){}
  if(seen.indexOf(id)>=0)return;
  seen.push(id);
  try{sessionStorage.setItem(KEY,JSON.stringify(seen));}catch(e){}
  K.rpc('count_view',{p_id:String(id)}).catch(function(){});
}
var view0=K.views.product;
K.views.product=function(app,id){
  view0.apply(this,arguments);
  count(id);
};

/* Affichage dans Statistiques, charge seulement a l'ouverture */
var tab=K.tabs&&K.tabs.stats;
if(!tab)return;
var render0=tab.render;
tab.render=async function(el){
  await render0(el);
  if(!el.isConnected)return;
  var rows;
  try{rows=await K.rpc('staff_views');}catch(e){return;}
  if(!el.isConnected)return;
  var old=document.getElementById('pv');
  if(old)old.remove();
  var h=(rows||[]).map(function(r){
    var p=K.state.products.filter(function(x){return String(x.id)===r.product_id;})[0];
    if(!p)return'';
    return'<div class="line"><img src="'+esc(K.cover(p))+'" alt=""><div class="t"><b>'+esc(p.name)+'</b><div class="mut">'+r.views+' vue'+(r.views>1?'s':'')+'</div></div></div>';
  }).join('');
  var box=document.createElement('div');
  box.id='pv';
  box.className='box';
  box.innerHTML='<b>Produits les plus consultés</b><p class="mut">Depuis l\'activation du compteur.</p>'+(h||'<p class="mut">Aucune consultation pour le moment.</p>');
  el.parentNode.appendChild(box);
};
})();
// FIN app19.js
