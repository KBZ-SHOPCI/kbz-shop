(function(){
'use strict';
var K=window.K,esc=K.esc;
K.tabs=K.tabs||{};
var PER=10,filter='all';
var SP='M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z';

var st=document.createElement('style');
st.textContent=[
'body.adm .av-r{display:flex;gap:10px;padding:12px 0;border-bottom:1px solid #e3e7f0}',
'body.adm .av-a{flex:none;width:40px;height:40px;border-radius:50%;background:#2447e5;color:#fff;font-weight:800;line-height:40px;text-align:center;text-transform:uppercase}',
'body.adm .av-t{flex:1;min-width:0}',
'body.adm .av-t p{margin:4px 0;overflow-wrap:anywhere}',
'body.adm .av-b{display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:flex-end}',
'body.adm .av-b .av-d{background:#fde3e4;color:#b42318}'
].join('');
document.head.appendChild(st);

function stars(n){
  n=Math.max(0,Math.min(5,Math.round(+n||0)));
  var h='';
  for(var i=1;i<=5;i++)h+='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="'+SP+'" fill="'+(i<=n?'#ffc933':'none')+'" stroke="'+(i<=n?'#f5b301':'#cbd5e1')+'" stroke-width="1.5" stroke-linejoin="round"/></svg>';
  return'<span role="img" aria-label="Note : '+n+' sur 5" style="display:inline-flex;gap:1px;vertical-align:middle">'+h+'</span>';
}
function dt(s){
  var d=new Date(s);
  return isNaN(d)?'':d.toLocaleDateString('fr-FR');
}
function pn(id){
  var p=K.state.products.filter(function(x){return String(x.id)===String(id);})[0];
  return p?p.name:'Article '+id;
}

K.tabs.reviews={label:'Avis',roles:['admin'],order:4,render:async function(el){
  var rows=[],armed=null,busy=false,shown=PER;
  el.innerHTML='<div class="load">Chargement…</div>';
  async function fetchAll(){
    var r=await K.sb.from('reviews').select('id,product_id,name,rating,comment,approved,created_at').order('created_at',{ascending:false}).limit(300);
    if(r.error)throw new Error(r.error.message);
    rows=r.data||[];
  }
  function item(r){
    var id=String(r.id),nm=esc(r.name),a;
    if(armed===id)a='<span class="mut">Supprimer ?</span><button class="btn bad s" data-ok="'+id+'">Oui</button><button class="btn alt s" data-no="1">Non</button>';
    else a=(r.approved?'<span class="st livree">Approuvé</span>':'<span class="st nouvelle">En attente</span><button class="btn s" data-ap="'+id+'">Approuver</button>')+'<button class="btn s av-d" data-rm="'+id+'" aria-label="Supprimer l\'avis de '+nm+'">Supprimer</button>';
    return'<div class="av-r"><span class="av-a" aria-hidden="true">'+esc(String(r.name||'?').charAt(0))+'</span><div class="av-t"><b>'+nm+'</b> '+stars(r.rating)+'<p>'+esc(r.comment)+'</p><div class="mut">'+esc(pn(r.product_id))+' · '+esc(dt(r.created_at))+'</div><div class="av-b">'+a+'</div></div></div>';
  }
  function draw(){
    var wait=rows.filter(function(r){return!r.approved;}),ok=rows.filter(function(r){return r.approved;});
    var avg=ok.length?ok.reduce(function(a,r){return a+r.rating;},0)/ok.length:0;
    var list=filter==='wait'?wait:filter==='ok'?ok:wait.concat(ok);
    function chip(k,l){return'<button class="chip'+(k===filter?' on':'')+'" data-f="'+k+'">'+l+'</button>';}
    el.innerHTML='<div class="box row"><div><b style="font-size:24px">'+(ok.length?avg.toFixed(1).replace('.',',')+'/5':'—')+'</b> <span class="mut">('+ok.length+' avis)</span><br>'+stars(avg)+'</div><button class="btn alt s" data-rf="1">Actualiser</button></div>'+
      '<div class="chips">'+chip('all','Tous ('+rows.length+')')+chip('wait','En attente ('+wait.length+')')+chip('ok','Approuvés ('+ok.length+')')+'</div>'+
      '<div class="box">'+(list.length?list.slice(0,shown).map(item).join(''):'<p class="mut">Aucun avis.</p>')+
      (list.length>shown?'<button class="btn full" style="margin-top:12px" data-more="1">Voir plus d\'avis</button>':'')+'</div>';
  }
  try{await fetchAll();}catch(e){el.innerHTML='<p class="err">'+esc(e.message)+'</p>';return;}
  draw();
  el.onclick=async function(e){
    var b=e.target.closest('button');
    if(!b||busy)return;
    var f=b.getAttribute('data-f'),ap=b.getAttribute('data-ap'),rm=b.getAttribute('data-rm'),yes=b.getAttribute('data-ok');
    if(f){filter=f;shown=PER;armed=null;draw();return;}
    if(b.hasAttribute('data-more')){shown+=PER;draw();return;}
    if(rm){armed=rm;draw();return;}
    if(b.hasAttribute('data-no')){armed=null;draw();return;}
    if(yes&&!confirm('Dernière confirmation : supprimer cet avis définitivement ?'))return;
    busy=true;
    b.disabled=true;
    try{
      if(b.hasAttribute('data-rf')){
        await fetchAll();
      }else if(ap){
        var r=await K.sb.from('reviews').update({approved:true}).eq('id',ap).select('id');
        if(r.error)throw new Error(r.error.message);
        if(!r.data||!r.data.length)throw new Error('Action refusée');
        rows.forEach(function(x){if(String(x.id)===ap)x.approved=true;});
        K.toast('Avis approuvé ✓');
      }else if(yes){
        var d=await K.sb.from('reviews').delete().eq('id',yes).select('id');
        if(d.error)throw new Error(d.error.message);
        if(!d.data||!d.data.length)throw new Error('Action refusée');
        rows=rows.filter(function(x){return String(x.id)!==yes;});
        armed=null;
        K.toast('Avis supprimé');
      }
    }catch(err){K.toast(err.message,1);}
    busy=false;
    draw();
  };
}};
})();
// FIN app13.js
