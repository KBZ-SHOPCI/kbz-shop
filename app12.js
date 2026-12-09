(function(){
'use strict';
var K=window.K;
if(!K||!K.views)return;
var esc=K.esc,RV={};
var st=document.createElement('style');
st.textContent=[
'.rv{padding:28px 0 8px}',
'.rv h2{margin:0 0 12px;font-size:22px}',
'.rvh{display:flex;align-items:center;gap:12px;margin-bottom:12px}',
'.rvn{font-size:34px;font-weight:800;line-height:1;color:#0b0f1a}',
'.rvs{display:inline-flex;gap:2px;vertical-align:middle}',
'.rvs svg{width:18px;height:18px}',
'.rvh .rvs svg{width:22px;height:22px}',
'.rvc{color:#64748b;font-size:14px}',
'.rvi{padding:14px 0;border-top:1px solid #e5e9f2}',
'.rvt{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px}',
'.rvt b{font-size:15px}',
'.rvt time{color:#64748b;font-size:13px}',
'.rvi p{margin:6px 0 0;color:#1e293b;line-height:1.5;overflow-wrap:anywhere}',
'.rve{padding:14px 0;color:#64748b}',
'.rvm{margin-top:8px;padding:11px 18px;border:1px solid #2447e5;border-radius:999px;background:#fff;color:#2447e5;font:700 14px system-ui;cursor:pointer}',
'.rvm:focus-visible{outline:3px solid #ffc933;outline-offset:2px}'
].join('');
document.head.appendChild(st);

var SP='M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z';
function stars(n){
  var h='';
  for(var i=1;i<=5;i++)h+='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+SP+'" fill="'+(i<=n?'#ffc933':'none')+'" stroke="'+(i<=n?'#f5b301':'#cbd5e1')+'" stroke-width="1.5" stroke-linejoin="round"/></svg>';
  return'<span class="rvs" role="img" aria-label="Note : '+n+' sur 5">'+h+'</span>';
}
function dt(s){
  var d=new Date(s);
  return isNaN(d)?'':d.toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'});
}
async function load(id){
  if(RV[id])return RV[id];
  var r=await K.sb.from('reviews').select('id,name,rating,comment,created_at')
    .eq('product_id',String(id)).eq('approved',true)
    .order('created_at',{ascending:false}).limit(200);
  if(r.error)throw new Error(r.error.message);
  RV[id]=r.data||[];
  return RV[id];
}
function paint(s,rows,n){
  var b=s.querySelector('#rvb');
  if(!b)return;
  if(!rows.length){
    b.innerHTML='<p class="rve">Aucun avis pour le moment.</p>';
    return;
  }
  var sum=rows.reduce(function(a,r){return a+(+r.rating||0);},0),avg=sum/rows.length;
  var h='<div class="rvh"><span class="rvn">'+avg.toFixed(1).replace('.',',')+'</span><div>'+stars(Math.round(avg))+'<div class="rvc">'+rows.length+' avis</div></div></div>';
  h+=rows.slice(0,n).map(function(r){
    return'<article class="rvi"><div class="rvt"><b>'+esc(r.name||'Client')+'</b><time datetime="'+esc(r.created_at)+'">'+dt(r.created_at)+'</time></div>'+stars(Math.max(0,Math.min(5,+r.rating||0)))+'<p>'+esc(r.comment)+'</p></article>';
  }).join('');
  if(rows.length>n)h+='<button class="rvm" data-rvmore="'+n+'">Voir plus d\'avis</button>';
  b.innerHTML=h;
}
function mount(){
  var app=document.getElementById('app'),id=K.state.arg;
  if(!app||K.state.view!=='product'||!id||document.getElementById('rv')||!app.firstElementChild||app.querySelector('.load'))return;
  var s=document.createElement('section');
  s.id='rv';
  s.className='wrap rv';
  s.setAttribute('aria-labelledby','rvtitle');
  s.innerHTML='<h2 id="rvtitle">Avis clients</h2><div id="rvb" aria-live="polite"><p class="rve">Chargement des avis…</p></div>';
  app.appendChild(s);
  load(id).then(function(rows){
    if(document.getElementById('rv')===s&&K.state.arg===id)paint(s,rows,10);
  }).catch(function(){
    var b=s.querySelector('#rvb');
    if(b)b.innerHTML='<p class="rve">Les avis ne sont pas disponibles pour le moment.</p>';
  });
}
document.addEventListener('click',function(e){
  var b=e.target.closest('[data-rvmore]');
  if(!b)return;
  var s=document.getElementById('rv'),rows=RV[K.state.arg];
  if(s&&rows)paint(s,rows,(+b.getAttribute('data-rvmore')||10)+10);
});
var app0=document.getElementById('app');
if(app0)new MutationObserver(mount).observe(app0,{childList:true,subtree:true});
})();
// FIN app12.js
