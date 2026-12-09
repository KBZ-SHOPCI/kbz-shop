(function(){
'use strict';
var K=window.K;
if(!K||!K.views)return;
var esc=K.esc,RV={},sending=false,t0=0;
var st=document.createElement('style');
st.textContent=[
'.rv{padding-top:28px;padding-bottom:8px}',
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
'.rvm,.rvo,.rvca{padding:11px 18px;border:1px solid #2447e5;border-radius:999px;background:#fff;color:#2447e5;font:700 14px system-ui;cursor:pointer}',
'.rvm{margin-top:8px}',
'.rvo{margin-top:14px;background:#2447e5;color:#fff}',
'.rvm:focus-visible,.rvo:focus-visible,.rvca:focus-visible,.rvsb:focus-visible,.rvk:focus-visible{outline:3px solid #ffc933;outline-offset:2px}',
'#rvf{margin-top:6px}',
'.rvf{margin-top:16px;padding:16px;border:1px solid #e5e9f2;border-radius:18px;background:#f8faff}',
'.rvf h3{margin:0 0 10px;font-size:18px}',
'.rvf label{display:block;margin:12px 0 6px;font-size:14px;font-weight:700}',
'.rvf input,.rvf textarea{width:100%;box-sizing:border-box;padding:12px;border:1px solid #cbd5e1;border-radius:12px;background:#fff;color:#0f172a;font:16px system-ui}',
'.rvf textarea{resize:vertical;min-height:96px}',
'.rvf input:focus-visible,.rvf textarea:focus-visible{outline:3px solid #2447e5;outline-offset:1px}',
'.rvg{display:flex;gap:4px}',
'.rvk{width:44px;height:44px;padding:0;border:0;border-radius:12px;background:none;cursor:pointer}',
'.rvk svg{width:34px;height:34px}',
'.rvp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}',
'.rver{min-height:20px;margin:10px 0 0;color:#b91c1c;font-size:14px}',
'.rvbt{display:flex;gap:10px;align-items:center}',
'.rvsb{padding:12px 20px;border:0;border-radius:999px;background:#2447e5;color:#fff;font:700 15px system-ui;cursor:pointer}',
'.rvsb:disabled{opacity:.6;cursor:default}',
'.rvok{margin:14px 0 0;padding:14px;border-radius:14px;background:#e8f7ee;color:#14532d;font-weight:600}'
].join('');
document.head.appendChild(st);

var SP='M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z';
function star(on){
  return'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+SP+'" fill="'+(on?'#ffc933':'none')+'" stroke="'+(on?'#f5b301':'#cbd5e1')+'" stroke-width="1.5" stroke-linejoin="round"/></svg>';
}
function stars(n){
  var h='';
  for(var i=1;i<=5;i++)h+=star(i<=n);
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
function btn(s){
  var f=s.querySelector('#rvf');
  if(f)f.innerHTML='<button type="button" class="rvo" data-rvopen="1">Donner mon avis</button>';
}
function mount(){
  var app=document.getElementById('app'),id=K.state.arg;
  if(!app||K.state.view!=='product'||!id||document.getElementById('rv')||!app.firstElementChild||app.querySelector('.load'))return;
  var s=document.createElement('section');
  s.id='rv';
  s.className='wrap rv';
  s.setAttribute('data-pid',String(id));
  s.setAttribute('aria-labelledby','rvtitle');
  s.innerHTML='<h2 id="rvtitle">Avis clients</h2><div id="rvb" aria-live="polite"><p class="rve">Chargement des avis…</p></div><div id="rvf"></div>';
  app.appendChild(s);
  btn(s);
  load(id).then(function(rows){
    if(document.getElementById('rv')===s&&K.state.arg===id)paint(s,rows,10);
  }).catch(function(){
    var b=s.querySelector('#rvb');
    if(b)b.innerHTML='<p class="rve">Les avis ne sont pas disponibles pour le moment.</p>';
  });
}
function form(s){
  var h='<form class="rvf" id="rvfm" novalidate><h3>Votre avis</h3>'+
  '<label for="rvnm">Prénom</label><input id="rvnm" maxlength="40" autocomplete="given-name" required>'+
  '<label id="rvsl">Votre note</label><div class="rvg" id="rvst" role="radiogroup" aria-labelledby="rvsl" data-r="0">';
  for(var i=1;i<=5;i++)h+='<button type="button" class="rvk" role="radio" aria-checked="false" aria-label="'+i+' étoile'+(i>1?'s':'')+'" data-k="'+i+'" tabindex="'+(i===1?'0':'-1')+'">'+star(false)+'</button>';
  h+='</div><label for="rvcm">Commentaire</label><textarea id="rvcm" rows="4" maxlength="600" required></textarea>'+
  '<input class="rvp" id="rvhp" name="site" tabindex="-1" autocomplete="off" aria-hidden="true">'+
  '<p class="rver" id="rver" role="alert"></p>'+
  '<div class="rvbt"><button type="submit" class="rvsb" id="rvsb">Envoyer mon avis</button><button type="button" class="rvca" data-rvcancel="1">Annuler</button></div></form>';
  s.querySelector('#rvf').innerHTML=h;
  t0=Date.now();
  s.querySelector('#rvnm').focus();
}
function rate(g,n){
  n=Math.max(1,Math.min(5,n));
  g.setAttribute('data-r',n);
  Array.prototype.forEach.call(g.querySelectorAll('.rvk'),function(b){
    var k=+b.getAttribute('data-k');
    b.setAttribute('aria-checked',k===n?'true':'false');
    b.setAttribute('tabindex',k===n?'0':'-1');
    b.innerHTML=star(k<=n);
  });
  var cur=g.querySelector('[data-k="'+n+'"]');
  if(cur)cur.focus();
}
function err(m){
  var e=document.getElementById('rver');
  if(e)e.textContent=m||'';
}
document.addEventListener('click',function(e){
  var s=document.getElementById('rv');
  if(!s)return;
  var t=e.target.closest('[data-rvmore],[data-rvopen],[data-rvcancel],[data-k]');
  if(!t)return;
  if(t.hasAttribute('data-rvmore')){
    var rows=RV[s.getAttribute('data-pid')];
    if(rows)paint(s,rows,(+t.getAttribute('data-rvmore')||10)+10);
  }else if(t.hasAttribute('data-rvopen')){
    form(s);
  }else if(t.hasAttribute('data-rvcancel')){
    btn(s);
    var o=s.querySelector('.rvo');
    if(o)o.focus();
  }else{
    rate(t.parentNode,+t.getAttribute('data-k'));
  }
});
document.addEventListener('keydown',function(e){
  var g=e.target.closest&&e.target.closest('#rvst');
  if(!g)return;
  var n=+g.getAttribute('data-r')||0,k=e.key;
  if(k==='ArrowRight'||k==='ArrowUp')n=n+1;
  else if(k==='ArrowLeft'||k==='ArrowDown')n=(n||2)-1;
  else if(k==='Home')n=1;
  else if(k==='End')n=5;
  else return;
  e.preventDefault();
  rate(g,n);
});
document.addEventListener('submit',async function(e){
  if(e.target.id!=='rvfm')return;
  e.preventDefault();
  var s=document.getElementById('rv');
  if(!s||sending)return;
  var nm=document.getElementById('rvnm').value.replace(/\s+/g,' ').trim(),
      cm=document.getElementById('rvcm').value.replace(/[ \t]+/g,' ').replace(/\n{3,}/g,'\n\n').trim(),
      r=+document.getElementById('rvst').getAttribute('data-r')||0,
      pid=s.getAttribute('data-pid');
  if(nm.length<2||nm.length>40){err('Entrez votre prénom (2 à 40 caractères).');return;}
  if(r<1||r>5){err('Touchez les étoiles pour donner une note.');return;}
  if(cm.length<10||cm.length>600){err('Votre commentaire doit faire entre 10 et 600 caractères.');return;}
  if(/https?:\/\/|www\./i.test(nm+' '+cm)){err('Les liens ne sont pas acceptés.');return;}
  if(document.getElementById('rvhp').value){btn(s);return;}
  if(Date.now()-t0<3000){err('Relisez votre avis, puis réessayez.');return;}
  var last=0;
  try{last=+localStorage.getItem('kbz_rv_t')||0;}catch(x){}
  if(Date.now()-last<60000){err('Patientez un instant avant d\'envoyer un autre avis.');return;}
  sending=true;
  var sb=document.getElementById('rvsb');
  sb.disabled=true;
  sb.textContent='Envoi…';
  err('');
  try{
    var res=await K.sb.from('reviews').insert({product_id:String(pid),name:nm,rating:r,comment:cm,approved:false});
    if(res.error)throw new Error(res.error.message);
    try{localStorage.setItem('kbz_rv_t',String(Date.now()));}catch(x){}
    var f=s.querySelector('#rvf');
    if(f){
      f.innerHTML='<p class="rvok" role="status" tabindex="-1" id="rvok">Merci, votre avis sera affiché après validation.</p>';
      f.querySelector('#rvok').focus();
    }
  }catch(x){
    err('Envoi impossible pour le moment. Réessayez dans un instant.');
    sb.disabled=false;
    sb.textContent='Envoyer mon avis';
  }finally{
    sending=false;
  }
});
var app0=document.getElementById('app');
if(app0)new MutationObserver(mount).observe(app0,{childList:true,subtree:true});
})();
// FIN app12.js
