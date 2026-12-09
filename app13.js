(function(){
'use strict';
var K=window.K,esc=K.esc;
K.tabs=K.tabs||{};
var SP='M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z';
function stars(n){
  n=Math.max(0,Math.min(5,+n||0));
  var h='';
  for(var i=1;i<=5;i++)h+='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="'+SP+'" fill="'+(i<=n?'#ffc933':'none')+'" stroke="'+(i<=n?'#f5b301':'#cbd5e1')+'" stroke-width="1.5" stroke-linejoin="round"/></svg>';
  return'<span role="img" aria-label="Note : '+n+' sur 5" style="display:inline-flex;gap:1px;vertical-align:middle">'+h+'</span>';
}
function dt(s){
  var d=new Date(s);
  return isNaN(d)?'':d.toLocaleString('fr-FR',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
}
function pn(id){
  var p=K.state.products.filter(function(x){return String(x.id)===String(id);})[0];
  return p?p.name:'Article '+id;
}
K.tabs.reviews={label:'Avis',roles:['admin'],order:4,render:async function(el){
  var rows=[],armed=null,busy=false;
  el.innerHTML='<div class="load">Chargement…</div>';
  async function fetchAll(){
    var r=await K.sb.from('reviews').select('id,product_id,name,rating,comment,approved,created_at').order('created_at',{ascending:false}).limit(300);
    if(r.error)throw new Error(r.error.message);
    rows=r.data||[];
  }
  function card(r){
    var id=String(r.id),nm=esc(r.name),a='';
    if(armed===id)a='<span class="mut">Supprimer définitivement ?</span><button class="btn bad s" data-ok="'+id+'">Oui, supprimer</button><button class="btn alt s" data-no="1">Non</button>';
    else a=(r.approved?'':'<button class="btn s" data-ap="'+id+'" aria-label="Approuver l\'avis de '+nm+'">Approuver</button>')+'<button class="btn bad s" data-rm="'+id+'" aria-label="Supprimer l\'avis de '+nm+'">Supprimer</button>';
    return'<div class="line" style="flex-wrap:wrap;gap:8px"><div class="t" style="min-width:60%"><b>'+nm+'</b> '+stars(r.rating)+'<div class="mut">'+esc(pn(r.product_id))+' · '+esc(dt(r.created_at))+'</div><p style="margin:6px 0 0;overflow-wrap:anywhere">'+esc(r.comment)+'</p></div><div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">'+a+'</div></div>';
  }
  function draw(){
    var p=rows.filter(function(r){return!r.approved;}),ok=rows.filter(function(r){return r.approved;});
    el.innerHTML='<div class="box"><h3 style="font-size:18px;margin-bottom:6px">Avis en attente ('+p.length+')</h3>'+(p.length?p.map(card).join(''):'<p class="mut">Aucun avis en attente.</p>')+'<button class="btn alt s" style="margin-top:10px" data-rf="1">Actualiser</button></div>'+
      '<div class="box"><h3 style="font-size:18px;margin-bottom:6px">Avis approuvés ('+ok.length+')</h3>'+(ok.length?ok.map(card).join(''):'<p class="mut">Aucun avis approuvé.</p>')+'</div>';
  }
  try{await fetchAll();}catch(e){el.innerHTML='<p class="err">'+esc(e.message)+'</p>';return;}
  draw();
  el.onclick=async function(e){
    var b=e.target.closest('button');
    if(!b||busy)return;
    var ap=b.getAttribute('data-ap'),rm=b.getAttribute('data-rm'),yes=b.getAttribute('data-ok');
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
