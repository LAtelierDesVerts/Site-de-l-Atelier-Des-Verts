/* Le Baromètre Vert : sondages (site public et administration) */
(function(){
var ADMIN='bdde647e-76ae-445e-975e-78c0a95a6e34';
var pub=document.getElementById('baro-root'), adm=document.getElementById('baro-admin');
if(!(pub||adm)||!window.supabase||typeof SUPABASE_URL==='undefined')return;
var sb=window.supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY), user=null, run=0;
function el(p,tag,txt,cls){var e=document.createElement(tag);if(txt)e.textContent=txt;if(cls)e.className=cls;p.appendChild(e);return e;}
function btn(p,txt,fn,cls){var b=el(p,'button',txt,cls||'btn btn-ghost');b.type='button';b.onclick=function(){fn(b);};return b;}
function closed(s){return s.closes_at&&new Date(s.closes_at)<=new Date();}
function date(d){return new Date(d).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'});}
async function results(box,s){
  var r=await sb.rpc('poll_results',{p:s.id});
  if(r.error){el(box,'p','Résultats indisponibles pour le moment.');return;}
  var n={},total=0;r.data.forEach(function(x){n[x.choice]=Number(x.votes);total+=Number(x.votes);});
  var lines=s.options.map(function(o,i){
    var pc=total?Math.round((n[i+1]||0)*100/total):0, line=o+' : '+pc+' %';
    el(box,'div',line);var m=el(box,'progress');m.max=100;m.value=pc;m.style.cssText='width:100%;accent-color:#c9ad6e';
    return line;
  });
  el(box,'small',total+' participant'+(total>1?'s':''));
  if(pub&&total)btn(box,'Partager les résultats',function(){
    var url=location.origin+location.pathname+'#communaute';
    if(navigator.share)navigator.share({title:'Le Baromètre Vert',text:s.question+'\n'+lines.join('\n'),url:url}).catch(function(){});
    else window.open('https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(url),'_blank','noopener');
  });
}
async function card(root,s,mine){
  var box=el(root,'article',null,'adv-card card');box.style.marginBottom='16px';
  el(box,'h3',s.question);
  if(s.closes_at)el(box,'small',(closed(s)?'Clos le ':'Clôture le ')+date(s.closes_at));
  if(closed(s)||mine){if(mine)el(box,'p','Votre vote : '+s.options[mine-1]);await results(box,s);return;}
  var msg;
  s.options.forEach(function(o,i){btn(box,o,async function(){
    if(!user){msg.textContent='Connectez-vous avec Google pour voter.';return;}
    var r=await sb.from('poll_votes').insert({poll_id:s.id,choice:i+1});
    if(r.error&&r.error.code!=='23505'){msg.textContent='Vote impossible pour le moment.';return;}
    draw();
  });});
  msg=el(box,'p');msg.setAttribute('role','status');
  if(!user)btn(box,'Se connecter avec Google',function(){sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname}});},'btn btn-gold');
  btn(box,'Voir les résultats',function(b){b.remove();results(box,s);});
}
async function draw(){
  var id=++run, r=await sb.from('polls').select('*').eq('active',true).order('created_at',{ascending:false}).limit(20);
  var v=user?await sb.from('poll_votes').select('poll_id,choice'):null;
  if(id!==run)return;
  var mine={};((v&&v.data)||[]).forEach(function(x){mine[x.poll_id]=x.choice;});
  var tmp=document.createElement('div');
  el(tmp,'h3','Le Baromètre Vert');
  if(r.error||!r.data.length)el(tmp,'p',r.error?'Sondages indisponibles pour le moment.':'Aucun sondage pour le moment.');
  else{
    var old=r.data.filter(closed), open=r.data.filter(function(s){return !closed(s);});
    for(var s of open)await card(tmp,s,mine[s.id]);
    if(old.length){var d=el(tmp,'details');el(d,'summary','Anciens sondages ('+old.length+')');for(var o of old)await card(d,o,mine[o.id]);}
  }
  if(id===run)pub.replaceChildren.apply(pub,tmp.childNodes);
}
async function manage(){
  var list=adm.querySelector('#baro-list'), id=++run;
  var r=await sb.from('polls').select('*').order('created_at',{ascending:false});
  if(id!==run)return;
  list.textContent='';
  if(r.error){el(list,'p','Lecture impossible : '+r.error.message);return;}
  for(var s of r.data){(function(s){
    var box=el(list,'div');box.style.cssText='border-top:1px solid #8886;padding:12px 0';
    el(box,'strong',s.question+(s.active?'':' (masqué)')+(closed(s)?' (clos)':''));
    if(s.active)results(el(box,'div'),s);
    function save(q){q.select().then(function(x){if(x.error||!x.data.length)el(box,'p','Action refusée.');else manage();});}
    function t(){return sb.from('polls');}
    btn(box,closed(s)?'Rouvrir':'Clore',function(){save(t().update({closes_at:closed(s)?null:new Date().toISOString()}).eq('id',s.id));});
    btn(box,s.active?'Masquer':'Afficher',function(){save(t().update({active:!s.active}).eq('id',s.id));});
    btn(box,'Supprimer',function(b){if(b.dataset.ok)save(t().delete().eq('id',s.id));else{b.dataset.ok=1;b.textContent='Confirmer la suppression (votes compris)';}});
  })(s);}
}
if(adm){
  var f=adm.querySelector('form');
  f.onsubmit=async function(e){
    e.preventDefault();
    var msg=adm.querySelector('#baro-msg'), opts=f.options_.value.split('\n').map(function(x){return x.trim();}).filter(Boolean);
    if(opts.length<2||opts.length>6){msg.textContent='Saisissez 2 à 6 réponses, une par ligne.';return;}
    var r=await sb.from('polls').insert({question:f.question.value.trim(),options:opts,closes_at:f.closes.value?new Date(f.closes.value).toISOString():null});
    msg.textContent=r.error?'Publication impossible : '+r.error.message:'Sondage publié.';
    if(!r.error){f.reset();manage();}
  };
}
var oauth=/access_token|[?&]code=/.test(location.href);
if(pub)window.addEventListener('pagehide',function(){sessionStorage.setItem('retour',location.hash);});
var home=document.getElementById('baro-home');
if(home)sb.from('polls').select('*').eq('active',true).order('created_at',{ascending:false}).limit(5).then(function(r){
  var s=(r.data||[]).filter(function(x){return !closed(x);})[0];if(s)home.textContent='Sondage en cours : '+s.question;
});
sb.auth.onAuthStateChange(function(e,session){
  if(oauth&&session&&pub){oauth=false;var h=sessionStorage.getItem('retour');if(h)setTimeout(function(){location.hash=h;},100);}
  user=session?session.user:null;
  setTimeout(function(){if(pub)draw();else if(user&&user.id===ADMIN)manage();},0);
});
})();
