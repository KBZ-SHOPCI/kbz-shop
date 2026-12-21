
(function(){
'use strict';

var K=window.K;
if(!K||!K.views)return;

var esc=K.esc,RV={},sending=false,t0=0;

var st=document.createElement('style');

st.textContent=[
'.wrap.rv{max-width:850px;margin:28px auto 12px;padding:22px 16px;background:#fff;border:1px solid #e3e7f0;border-radius:22px;box-shadow:0 8px 26px rgba(15,23,42,.045)}',
'.rv h2{margin:0 0 20px;font-size:23px;font-weight:850;color:#0f172a}',
'.rvh{display:flex;align-items:center;gap:16px;margin-bottom:18px;padding:18px;background:#f4f6ff;border:1px solid #e3e8ff;border-radius:18px}',
'.rvn{font-size:38px;font-weight:900;line-height:1;color:#0f172a}',
'.rvs{display:inline-flex;gap:3px;vertical-align:middle}',
'.rvs svg{width:18px;height:18px}',
'.rvh .rvs svg{width:23px;height:23px}',
'.rvc{color:#64748b;font-size:13px;margin-top:4px}',
'.rvi{padding:16px;margin-bottom:12px;border:1px solid #e5e9f2;border-radius:17px;background:#fff;box-shadow:0 3px 12px rgba(15,23,42,.035)}',
'.rvt{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;flex-wrap:wrap}',
'.rvt b{font-size:15px;font-weight:800;color:#0f172a}',
'.rvt time{color:#64748b;font-size:12px}',
'.rvi p{margin:10px 0 0;color:#334155;line-height:1.65;font-size:14px;overflow-wrap:anywhere}',
'.rve{padding:20px 12px;text-align:center;color:#64748b;background:#f8faff;border:1px dashed #dce3ef;border-radius:16px}',
'.rvm,.rvo,.rvca{padding:11px 18px;border:1px solid #2447e5;border-radius:999px;background:#fff;color:#2447e5;font:700 14px system-ui;cursor:pointer}',
'.rvm{display:block;margin:16px auto 2px}',
'.rvo{margin-top:14px;background:#2447e5;color:#fff;box-shadow:0 4px 12px rgba(36,71,229,.18)}',
'.rvm:focus-visible,.rvo:focus-visible,.rvca:focus-visible,.rvsb:focus-visible,.rvk:focus-visible,.rvfilter:focus-visible{outline:3px solid #ffc933;outline-offset:3px}',
'.rvfilters{display:flex;gap:7px;flex-wrap:wrap;margin:16px 0}',
'.rvfilter{padding:8px 13px;border:1px solid #dbe2f0;border-radius:999px;background:#fff;color:#475569;font:700 13px system-ui;cursor:pointer}',
'.rvfilter.active{background:#2447e5;border-color:#2447e5;color:#fff}',
'#rvf{margin-top:8px}',
'.rvf{margin-top:16px;padding:18px;border:1px solid #e3e7f0;border-radius:18px;background:#f8faff}',
'.rvf h3{margin:0 0 12px;font-size:18px;font-weight:800;color:#0f172a}',
'.rvf label{display:block;margin:13px 0 7px;font-size:14px;font-weight:700;color:#334155}',
'.rvf input,.rvf textarea{width:100%;box-sizing:border-box;padding:12px 14px;border:1px solid #cbd5e1;border-radius:12px;background:#fff;color:#0f172a;font:15px system-ui}',
'.rvf textarea{resize:vertical;min-height:105px}',
'.rvf input:focus-visible,.rvf textarea:focus-visible{outline:3px solid #2447e5;outline-offset:1px}',
'.rvg{display:flex;gap:5px}',
'.rvk{width:44px;height:44px;padding:0;border:0;border-radius:12px;background:#fff;cursor:pointer}',
'.rvk svg{width:34px;height:34px}',
'.rvp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}',
'.rver{min-height:20px;margin:10px 0 0;color:#b91c1c;font-size:14px}',
'.rvbt{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:12px}',
'.rvsb{padding:12px 20px;border:0;border-radius:999px;background:#2447e5;color:#fff;font:700 14px system-ui;cursor:pointer;box-shadow:0 4px 12px rgba(36,71,229,.18)}',
'.rvsb:disabled{opacity:.6;cursor:default}',
'.rvok{margin:14px 0 0;padding:15px;border-radius:14px;background:#e8f7ee;color:#14532d;font-weight:600}',
'@media(max-width:480px){.wrap.rv{margin:20px 12px;padding:18px 14px;border-radius:18px}.rv h2{font-size:21px}.rvh{padding:15px;gap:13px}.rvn{font-size:34px}.rvi{padding:14px}.rvf{padding:15px}}'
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
  return isNaN(d)?'':d.toLocaleDateString('fr-FR',{
    day:'numeric',
    month:'long',
    year:'numeric'
  });
}

async function load(id){
  if(RV[id])return RV[id];

  var r=await K.sb.from('reviews')
    .select('id,name,rating,comment,created_at')
    .eq('product_id',String(id))
    .eq('approved',true)
    .order('created_at',{ascending:false})
    .limit(200);

  if(r.error)throw new Error(r.error.message);

  RV[id]=r.data||[];
  return RV[id];
}

function paint(s,rows,expanded,filter){
  var b=s.querySelector('#rvb');
  if(!b)return;

  if(!rows.length){
    b.innerHTML='<p class="rve">Aucun avis pour le moment. Soyez le premier à donner votre avis !</p>';
    return;
  }

  var sum=rows.reduce(function(a,r){
    return a+(+r.rating||0);
  },0);

  var avg=sum/rows.length;

  var h='<div class="rvh">'+
    '<span class="rvn">'+avg.toFixed(1).replace('.',',')+'</span>'+
    '<div>'+stars(Math.round(avg))+
    '<div class="rvc">'+rows.length+' avis client'+(rows.length>1?'s':'')+'</div>'+
    '</div></div>';

  if(expanded){

    var counts={};

    for(var i=1;i<=5;i++){
      counts[i]=rows.filter(function(r){
        return +r.rating===i;
      }).length;
    }

    h+='<div class="rvfilters" role="group" aria-label="Filtrer les avis">';

    var filters=[
      {value:'all',label:'Tous',count:rows.length},
      {value:'5',label:'5',count:counts[5]},
      {value:'4',label:'4',count:counts[4]},
      {value:'3',label:'3',count:counts[3]},
      {value:'2',label:'2',count:counts[2]},
      {value:'1',label:'1',count:counts[1]}
    ];

    filters.forEach(function(f){
      var active=String(filter||'all')===f.value;

      h+='<button type="button" class="rvfilter'+
        (active?' active':'')+
        '" data-rvfilter="'+f.value+
        '" aria-pressed="'+(active?'true':'false')+'">'+
        f.label+' ('+f.count+')</button>';
    });

    h+='</div>';
  }

  var shown=expanded&&filter&&filter!=='all'
    ?rows.filter(function(r){
        return +r.rating===+filter;
      })
    :rows;

  if(!shown.length){
    h+='<p class="rve">Aucun avis pour cette note.</p>';
  }else{

    h+=shown.slice(0,expanded?shown.length:5).map(function(r){
      return'<article class="rvi">'+
        '<div class="rvt">'+
        '<b>'+esc(r.name||'Client')+'</b>'+
        '<time datetime="'+esc(r.created_at)+'">'+dt(r.created_at)+'</time>'+
        '</div>'+
        stars(Math.max(0,Math.min(5,+r.rating||0)))+
        '<p>'+esc(r.comment)+'</p>'+
        '</article>';
    }).join('');
  }

  if(!expanded&&rows.length>5){
    h+='<button type="button" class="rvm" data-rvmore="1">Voir plus</button>';
  }

  b.innerHTML=h;
}

function btn(s){
  var f=s.querySelector('#rvf');

  if(f){
    f.innerHTML='<button type="button" class="rvo" data-rvopen="1">Donner mon avis</button>';
  }
}

function mount(){
  var app=document.getElementById('app'),
      id=K.state.arg;

  if(!app||K.state.view!=='product'||!id||
     document.getElementById('rv')||
     !app.firstElementChild||
     app.querySelector('.load'))return;

  var s=document.createElement('section');

  s.id='rv';
  s.className='wrap rv';
  s.setAttribute('data-pid',String(id));
  s.setAttribute('aria-labelledby','rvtitle');

  s.innerHTML=
    '<h2 id="rvtitle">Avis clients</h2>'+
    '<div id="rvb" aria-live="polite">'+
    '<p class="rve">Chargement des avis…</p>'+
    '</div>'+
    '<div id="rvf"></div>';

  app.appendChild(s);

  btn(s);

  load(id).then(function(rows){
    if(document.getElementById('rv')===s&&K.state.arg===id){
      paint(s,rows,false,'all');
    }
  }).catch(function(){
    var b=s.querySelector('#rvb');
    if(b)b.innerHTML='<p class="rve">Les avis ne sont pas disponibles pour le moment.</p>';
  });
}

function form(s){
  var h='<form class="rvf" id="rvfm" novalidate>'+
    '<h3>Votre avis</h3>'+
    '<label for="rvnm">Prénom</label>'+
    '<input id="rvnm" maxlength="40" autocomplete="given-name" required>'+
    '<label id="rvsl">Votre note</label>'+
    '<div class="rvg" id="rvst" role="radiogroup" aria-labelledby="rvsl" data-r="0">';

  for(var i=1;i<=5;i++){
    h+='<button type="button" class="rvk" role="radio" aria-checked="false" aria-label="'+
      i+' étoile'+(i>1?'s':'')+'" data-k="'+i+'" tabindex="'+
      (i===1?'0':'-1')+'">'+star(false)+'</button>';
  }

  h+='</div>'+
    '<label for="rvcm">Commentaire</label>'+
    '<textarea id="rvcm" rows="4" maxlength="600" required></textarea>'+
    '<input class="rvp" id="rvhp" name="site" tabindex="-1" autocomplete="off" aria-hidden="true">'+
    '<p class="rver" id="rver" role="alert"></p>'+
    '<div class="rvbt">'+
    '<button type="submit" class="rvsb" id="rvsb">Envoyer mon avis</button>'+
    '<button type="button" class="rvca" data-rvcancel="1">Annuler</button>'+
    '</div></form>';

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

  var t=e.target.closest('[data-rvmore],[data-rvfilter],[data-rvopen],[data-rvcancel],[data-k]');
  if(!t)return;

  if(t.hasAttribute('data-rvmore')){
    var rows=RV[s.getAttribute('data-pid')];
    if(rows)paint(s,rows,true,'all');

  }else if(t.hasAttribute('data-rvfilter')){
    var rows=RV[s.getAttribute('data-pid')];
    if(rows)paint(s,rows,true,t.getAttribute('data-rvfilter'));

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

  var n=+g.getAttribute('data-r')||0,
      k=e.key;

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

  if(nm.length<2||nm.length>40){
    err('Entrez votre prénom (2 à 40 caractères).');
    return;
  }

  if(r<1||r>5){
    err('Touchez les étoiles pour donner une note.');
    return;
  }

  if(cm.length<4||cm.length>600){
    err('Votre commentaire doit faire entre 4 et 600 caractères.');
    return;
  }

  if(/https?:\/\/|www\./i.test(nm+' '+cm)){
    err('Les liens ne sont pas acceptés.');
    return;
  }

  if(document.getElementById('rvhp').value){
    btn(s);
    return;
  }

  if(Date.now()-t0<3000){
    err('Relisez votre avis, puis réessayez.');
    return;
  }

  var last=0;

  try{
    last=+localStorage.getItem('kbz_rv_t')||0;
  }catch(x){}

  if(Date.now()-last<60000){
    err('Patientez un instant avant d\'envoyer un autre avis.');
    return;
  }

  sending=true;

  var sb=document.getElementById('rvsb');
  sb.disabled=true;
  sb.textContent='Envoi…';
  err('');

  try{
    var res=await K.sb.from('reviews').insert({
      product_id:String(pid),
      name:nm,
      rating:r,
      comment:cm,
      approved:false
    });

    if(res.error)throw new Error(res.error.message);

    try{
      localStorage.setItem('kbz_rv_t',String(Date.now()));
    }catch(x){}

    var f=s.querySelector('#rvf');

    if(f){
      f.innerHTML='<p class="rvok" role="status" tabindex="-1" id="rvok"><strong>Merci pour votre avis !</strong><br>Votre commentaire a bien été reçu. Il sera publié prochainement.</p>';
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

if(app0){
  new MutationObserver(mount).observe(app0,{
    childList:true,
    subtree:true
  });
}

})();
// FIN app12.js
