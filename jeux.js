/* Jeux ADV : pour ajouter un jeu, ajouter un objet dans JEUX.
   quiz : [question, bonne réponse, mauvaise, mauvaise]
   indices : [réponse, autres noms acceptés, indice 1, indice 2, indice 3] */
(function(){
var JEUX=[
{titre:'Quiz ASSE',desc:'Histoire, légendes et palmarès.',quiz:[
['Combien de titres de champion de France l’ASSE compte-t-elle ?','10','8','12'],
['Contre quel club l’ASSE a-t-elle perdu la finale européenne de 1976 ?','Bayern Munich','Liverpool','Ajax Amsterdam'],
['Comment s’appelle le stade des Verts ?','Geoffroy-Guichard','Gerland','La Beaujoire'],
['Qui entraînait les Verts lors de l’épopée de 1976 ?','Robert Herbin','Albert Batteux','Jean Snella'],
['Quel joueur était surnommé « l’Ange vert » ?','Dominique Rocheteau','Jean-Michel Larqué','Hervé Revelli'],
['Combien de Coupes de France le club a-t-il remportées ?','6','4','9']]},
{titre:'Devine le joueur',desc:'Trois indices, le moins possible pour trouver.',indices:[
['Michel Platini',['platini'],'J’ai porté le maillot vert de 1979 à 1982.','J’ai été champion de France avec les Verts en 1981.','J’ai ensuite rejoint la Juventus et remporté trois Ballons d’or.'],
['Dominique Rocheteau',['rocheteau'],'J’ai joué à Saint-Étienne dans les années 1970.','J’ai ensuite porté les couleurs du PSG.','On me surnommait « l’Ange vert ».'],
['Ivan Curkovic',['curkovic','ćurković'],'Je suis arrivé de Yougoslavie.','Je jouais avec des gants.','J’étais le gardien des Verts en finale à Glasgow.'],
['Salif Keïta',['keita','keïta','salif keita'],'Attaquant venu du Mali.','J’ai brillé chez les Verts à la fin des années 1960.','J’ai reçu le premier Ballon d’or africain, en 1970.'],
['Loïc Perrin',['perrin','loic perrin'],'Je suis né à Saint-Étienne.','Je n’ai connu qu’un seul club professionnel.','Défenseur et long capitaine, j’ai soulevé la Coupe de la Ligue 2013.']]},
{titre:'Quiz des saisons',desc:'Retrouvez la bonne saison.',quiz:[
['Quelle saison offre le premier titre de champion ?','1956-1957','1963-1964','1966-1967'],
['Champion juste après être remonté de deuxième division :','1963-1964','1969-1970','1980-1981'],
['Saison de la finale de Coupe d’Europe à Glasgow :','1975-1976','1973-1974','1976-1977'],
['Saison du dixième titre de champion :','1980-1981','1975-1976','1969-1970'],
['Saison de la victoire en Coupe de la Ligue :','2012-2013','2007-2008','2016-2017'],
['Saison terminée par une remontée en Ligue 1 après un barrage contre Metz :','2023-2024','2021-2022','2018-2019']]}
];
var root=document.getElementById('jeux-root'), adm=document.getElementById('jeux-admin');
function el(tag,txt,cls,fn){var e=document.createElement(tag);if(txt)e.textContent=txt;if(cls)e.className=cls;if(fn){e.type='button';e.onclick=fn;}root.appendChild(e);return e;}
function norm(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim().replace(/\s+/g,' ');}
function menu(){root.textContent='';JEUX.forEach(function(j){el('button',j.titre+' · '+j.desc,'btn btn-ghost jeu',function(){jouer(j);});});}
function jouer(j){
  var list=(j.quiz||j.indices).slice().sort(function(){return Math.random()-.5;}),i=0,score=0;
  var max=j.quiz?list.length:list.length*3;
  function suite(msg){el('p',msg).setAttribute('role','status');el('button',i+1<list.length?'Question suivante':'Voir mon score','btn btn-gold',function(){i++;i<list.length?tour():fin();}).focus();}
  function tour(){
    root.textContent='';var q=list[i];
    el('p',j.titre+' : '+(i+1)+' sur '+list.length);
    if(j.quiz){
      el('h3',q[0]);var btns=[];
      q.slice(1).sort(function(){return Math.random()-.5;}).forEach(function(r){
        btns.push(el('button',r,'btn btn-ghost jeu',function(){
          var ok=r===q[1];if(ok)score++;
          btns.forEach(function(b){b.disabled=true;if(b.textContent===q[1])b.textContent+=' ✓';});
          if(!ok)this.textContent+=' ✗';
          suite(ok?'Bonne réponse !':'Raté. La réponse était : '+q[1]);
        }));
      });
    }else{
      var n=0,indices=el('ol');
      function indice(){var li=document.createElement('li');li.textContent=q[2+n];indices.appendChild(li);n++;}
      indice();
      var champ=el('input');champ.placeholder='Nom du joueur';champ.setAttribute('aria-label','Nom du joueur');
      function repondre(abandon){
        var v=norm(champ.value);
        if(!abandon&&!v)return;
        var ok=!abandon&&[q[0]].concat(q[1]).map(norm).indexOf(v)>=0;
        if(!ok&&!abandon&&n<3){indice();champ.value='';return;}
        if(ok)score+=4-n;
        champ.disabled=true;[val,plus,passe].forEach(function(b){b.remove();});
        suite((ok?'Trouvé ! ':'C’était ')+q[0]+'.');
      }
      var val=el('button','Valider','btn btn-gold',function(){repondre();});
      var plus=el('button','Indice suivant','btn btn-ghost',function(){if(n<3)indice();if(n>=3)this.disabled=true;});
      var passe=el('button','Voir la réponse','btn btn-ghost',function(){repondre(true);});
      champ.onkeydown=function(e){if(e.key==='Enter')repondre();};
    }
    el('button','Quitter','btn btn-ghost',menu);
  }
  function fin(){root.textContent='';el('h3','Score : '+score+' sur '+max);el('button','Rejouer','btn btn-gold',function(){jouer(j);});el('button','Autres jeux','btn btn-ghost',menu);}
  tour();
}
var IDS=['quiz','devine','saisons'];
JEUX.forEach(function(j,i){j.id=IDS[i]||j.id;});
function texte(j){return (j.quiz||j.indices).map(function(q){return (j.quiz?q:[q[0],q[1].join(', ')].concat(q.slice(2))).join(' | ');}).join('\n');}
function lire(j,t){
  var n=j.quiz?4:5, l=t.split('\n').map(function(x){return x.split('|').map(function(y){return y.trim();});}).filter(function(x){return x.join('');});
  if(!l.length||l.some(function(x){return x.length!==n||x.some(function(y,i){return !y&&!(n===5&&i===1);});}))return null;
  return j.quiz?l:l.map(function(x){return [x[0],x[1]?x[1].split(',').map(function(y){return y.trim();}):[]].concat(x.slice(2));});
}
var sb=window.supabase&&typeof SUPABASE_URL!=='undefined'?window.supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY):null;
if(root){
  menu();
  if(sb)sb.from('jeux').select('*').then(function(r){
    if(r.error||!r.data)return;
    r.data.forEach(function(c){JEUX=JEUX.filter(function(j){
      if(j.id!==c.id)return true;
      var q=c.lignes&&lire(j,c.lignes);if(q){if(j.quiz)j.quiz=q;else j.indices=q;}
      return c.active;});});
    if(!root.querySelector('h3,input'))menu();
  });
}
if(adm&&sb)sb.from('jeux').select('*').then(function(r){
  if(r.error){adm.appendChild(document.createTextNode('Lancez d’abord le SQL des jeux dans Supabase.'));return;}
  JEUX.forEach(function(j){
    var c=r.data.filter(function(x){return x.id===j.id;})[0]||{active:true}, d=document.createElement('details');
    d.innerHTML='<summary style="padding:12px 0"></summary><label><input type="checkbox"> Jeu visible sur le site</label><p></p><textarea rows="10"></textarea><button type="button" class="btn btn-gold">Enregistrer</button> <button type="button" class="btn">Questions d’origine</button><p role="status"></p>';
    var f=function(x){return d.querySelector(x);}, p=d.querySelectorAll('p'), box=f('input'), t=f('textarea'), b=d.querySelectorAll('button'), orig=texte(j);
    f('summary').textContent=j.titre;box.checked=c.active;t.value=c.lignes||orig;
    p[0].textContent='Une ligne par question : '+(j.quiz?'question | bonne réponse | mauvaise | mauvaise':'réponse | autres noms (virgules) | indice 1 | indice 2 | indice 3');
    b[1].onclick=function(){t.value=orig;p[1].textContent='Touchez Enregistrer pour confirmer.';};
    b[0].onclick=function(){
      if(!lire(j,t.value)){p[1].textContent='Format incorrect : vérifiez les « | » de chaque ligne.';return;}
      sb.from('jeux').upsert({id:j.id,active:box.checked,lignes:t.value===orig?null:t.value}).select().then(function(x){p[1].textContent=x.error||!x.data.length?'Enregistrement refusé.':'Enregistré.';});
    };
    adm.appendChild(d);
  });
});
})();
