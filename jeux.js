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
['Combien de Coupes de France le club a-t-il remportées ?','6','4','9'],
['En quelle année le club a-t-il été fondé ?','1919','1933','1945'],
['Dans quelle ville s’est jouée la finale européenne de 1976 ?','Glasgow','Bruxelles','Rome'],
['Quel a été le score de la finale de 1976 ?','0-1','1-2','0-2'],
['Quelle équipe les Verts ont-ils éliminée en quart de finale en 1976 ?','Dynamo Kiev','Real Madrid','Benfica'],
['Quelle équipe les Verts ont-ils éliminée en demi-finale en 1976 ?','PSV Eindhoven','FC Barcelone','Juventus'],
['Quel surnom porte le stade Geoffroy-Guichard ?','Le Chaudron','La Forteresse','L’Enfer vert'],
['Contre quel club l’ASSE dispute-t-elle le derby ?','Olympique Lyonnais','Olympique de Marseille','FC Nantes'],
['Contre qui l’ASSE a-t-elle gagné la Coupe de la Ligue 2013 ?','Rennes','Lille','Bordeaux'],
['Qui a marqué le but de la finale de la Coupe de la Ligue 2013 ?','Brandão','Aubameyang','Hamouma'],
['Qui est le meilleur buteur de l’histoire du club ?','Hervé Revelli','Salif Keïta','Rachid Mekhloufi'],
['Quelle enseigne est à l’origine du club ?','Casino','Michelin','Peugeot'],
['Qui a marqué pour le Bayern en finale en 1976 ?','Franz Roth','Gerd Müller','Uli Hoeneß'],
['Quel gardien défendait les buts du Bayern en 1976 ?','Sepp Maier','Oliver Kahn','Harald Schumacher'],
['Quelle forme avaient les fameux poteaux de Glasgow ?','Carrée','Ronde','Ovale'],
['Qui présidait le club pendant les grandes années 1970 ?','Roger Rocher','Louis Nicollin','Jean-Michel Aulas'],
['Qui entraînait les Verts champions en 1968, 1969 et 1970 ?','Albert Batteux','Robert Herbin','Jean Snella'],
['Qui entraînait les Verts lors du premier titre en 1957 ?','Jean Snella','Albert Batteux','Robert Herbin'],
['Qui entraînait l’équipe victorieuse de la Coupe de la Ligue 2013 ?','Christophe Galtier','Claude Puel','Laurent Blanc'],
['Quel club a éliminé les Verts en quart de finale en 1977 ?','Liverpool','Bayern Munich','Ajax Amsterdam'],
['Combien de titres consécutifs de 1967 à 1970 ?','4','3','5'],
['Combien de titres de champion de Ligue 2 (ou D2) avant 2005 ?','3','1','5'],
['Combien de Coupes de la Ligue l’ASSE a-t-elle gagnées ?','1','2','3'],
['Qui a marqué lors du 1-0 contre Liverpool à Geoffroy-Guichard en 1977 ?','Dominique Bathenay','Dominique Rocheteau','Jean-Michel Larqué'],
['Sur quelle avenue les Verts ont-ils défilé à Paris en 1976 ?','Les Champs-Élysées','L’avenue Foch','L’avenue Montaigne'],
['Combien de Trophées des champions le club a-t-il remportés ?','5','2','8'],
['Contre qui l’ASSE a-t-elle gagné sa première Coupe de France, en 1962 ?','Nancy','Monaco','Sedan'],
['Contre qui l’ASSE a-t-elle gagné la finale de Coupe de France 1977 ?','Reims','Nantes','Nice'],
['Qui a disputé le plus de matchs avec les Verts ?','René Domingo','Robert Herbin','Loïc Perrin'],
['Qui est le deuxième meilleur buteur de l’histoire du club ?','Rachid Mekhloufi','Salif Keïta','Michel Platini'],
['Quel a été le premier trophée du club, en 1955 ?','Coupe Charles Drago','Coupe de France','Trophée des champions'],
['Quel nom portait le club juste avant 1933 ?','Association sportive stéphanoise','Amical Sporting Club','Stade forézien'],
['En quelle année le club est-il passé professionnel ?','1933','1919','1945'],
['Quel numéro de maillot est retiré en hommage à Loïc Perrin ?','24','5','4'],
['Quel score cumulé a permis de battre Metz en barrage en 2024 ?','4-3','3-2','2-1'],
['Quel a été le score du derby remporté à Geoffroy-Guichard en novembre 2014 ?','3-0','2-1','1-0'],
['Qui est devenu président du club en 2024 ?','Ivan Gazidis','Roland Romeyer','Bernard Caïazzo'],
['Quel groupe est devenu propriétaire du club en 2024 ?','Kilmer Sports Ventures','INEOS','Red Bird'],
['Qui a été nommé entraîneur en juin 2026 ?','Ian Cathro','Eirik Horneland','Philippe Montanier'],
['Quel club Robert Herbin a-t-il entraîné après son départ de l’ASSE ?','Lyon','Marseille','Nantes'],
['Contre qui l’ASSE a-t-elle gagné la finale de Coupe de France 1968 ?','Bordeaux','Marseille','Lyon'],
['Qui a marqué les deux buts de la finale de Coupe de France 1968 ?','Rachid Mekhloufi','Hervé Revelli','Salif Keïta'],
['Dans quelle ville s’est jouée la finale de Coupe de France 1970 ?','Colombes','Lyon','Marseille'],
['Contre qui l’ASSE a-t-elle gagné la finale de Coupe de France 1974 ?','Monaco','Nice','Sochaux'],
['Qui a marqué avec Christian Synaeghel en finale de Coupe de France 1974 ?','Alain Merchadier','Hervé Revelli','Georges Bereta'],
['Contre qui l’ASSE a-t-elle gagné la finale de Coupe de France 1975 ?','Lens','Bastia','Metz'],
['Qui a marqué avec Jean-Michel Larqué en finale de Coupe de France 1975 ?','Oswaldo Piazza','Christian Lopez','Dominique Rocheteau'],
['Dans quel stade s’est jouée la finale de Coupe de France 1975 ?','Parc des Princes','Yves-du-Manoir','Vélodrome'],
['Qui a marqué le premier but stéphanois en Coupe d’Europe, en 1957 ?','Rachid Mekhloufi','Robert Herbin','René Domingo']]},
{titre:'Devine le joueur',desc:'Trois indices, le moins possible pour trouver.',indices:[
['Michel Platini',['platini'],'J’ai porté le maillot vert de 1979 à 1982.','J’ai été champion de France avec les Verts en 1981.','J’ai ensuite rejoint la Juventus et remporté trois Ballons d’or.'],
['Dominique Rocheteau',['rocheteau'],'J’ai joué à Saint-Étienne dans les années 1970.','J’ai ensuite porté les couleurs du PSG.','On me surnommait « l’Ange vert ».'],
['Ivan Curkovic',['curkovic','ćurković'],'Je suis arrivé de Yougoslavie.','Je jouais avec des gants.','J’étais le gardien des Verts en finale à Glasgow.'],
['Salif Keïta',['keita','keïta','salif keita'],'Attaquant venu du Mali.','J’ai brillé chez les Verts à la fin des années 1960.','J’ai reçu le premier Ballon d’or africain, en 1970.'],
['Loïc Perrin',['perrin','loic perrin'],'Je suis né à Saint-Étienne.','Je n’ai connu qu’un seul club professionnel.','Défenseur et long capitaine, j’ai soulevé la Coupe de la Ligue 2013.'],
['Rachid Mekhloufi',['mekhloufi','mekloufi'],'Je suis né à Sétif, en Algérie.','J’ai quitté la France en 1958 pour rejoindre l’équipe du FLN.','J’ai marqué un doublé en finale de Coupe de France 1968.'],
['Jean-Michel Larqué',['larque','larqué'],'J’étais milieu de terrain.','J’ai été capitaine des Verts dans les années 1970.','Je suis ensuite devenu consultant à la télévision.'],
['Oswaldo Piazza',['piazza'],'Je suis né en Argentine.','J’étais défenseur dans les années 1970.','Mes longues chevauchées balle au pied ont marqué le Chaudron.'],
['Pierre-Emerick Aubameyang',['aubameyang'],'Je suis un attaquant international gabonais.','Mes courses et mes saltos ont fait lever le public.','J’ai quitté les Verts pour Dortmund en 2013.'],
['Blaise Matuidi',['matuidi'],'J’étais milieu de terrain chez les Verts.','J’ai rejoint le PSG en 2011.','J’ai été champion du monde en 2018.'],
['Bafétimbi Gomis',['gomis','bafetimbi gomis'],'Je suis un attaquant formé à l’ASSE.','J’ai ensuite rejoint Lyon.','Je célébrais mes buts en imitant une panthère.'],
['Hervé Revelli',['herve revelli','revelli'],'J’ai joué avant-centre chez les Verts.','Mon frère Patrick a aussi porté le maillot.','Je suis le meilleur buteur de l’histoire du club.'],
['Dominique Bathenay',['bathenay'],'J’étais milieu de terrain dans les années 1970.','J’ai marqué contre Liverpool en 1977.','À Glasgow, ma frappe a heurté la barre.'],
['Christian Lopez',['lopez'],'J’étais défenseur dans les années 1970.','J’ai disputé la finale de Glasgow.','Je formais la charnière centrale avec Piazza.'],
['Gérard Janvion',['janvion'],'Je suis né en Martinique.','J’étais défenseur lors de l’épopée.','On me surnommait « Doudou ».'],
['Jacques Santini',['santini'],'J’étais milieu chez les Verts.','À Glasgow, ma tête a heurté la barre.','J’ai ensuite été sélectionneur de l’équipe de France.'],
['Jérémie Janot',['janot'],'J’étais gardien et plutôt petit pour ce poste.','Je suis resté de longues années chez les Verts.','J’étais connu pour mes tenues originales.'],
['Stéphane Ruffier',['ruffier'],'Je suis né à Bayonne.','Je suis arrivé de Monaco en 2011.','J’étais le gardien lors de la Coupe de la Ligue 2013.'],
['Pascal Feindouno',['feindouno'],'Je suis un international guinéen.','J’étais un meneur de jeu très technique.','Je suis arrivé de Bordeaux dans les années 2000.'],
['Romain Hamouma',['hamouma'],'Je suis né à Montbéliard.','J’ai joué chez les Verts de 2012 à 2022.','J’évoluais sur le côté, en attaque.'],
['Dimitri Payet',['payet'],'Je suis né à La Réunion.','Je suis arrivé de Nantes.','J’ai quitté les Verts pour Lille en 2011.'],
['Didier Zokora',['zokora'],'Je suis un international ivoirien.','Je suis arrivé de Genk, en Belgique.','J’ai quitté les Verts pour Tottenham.'],
['Robert Herbin',['herbin'],'J’ai été joueur puis entraîneur des Verts.','Ma chevelure rousse était célèbre.','J’ai dirigé l’équipe lors de la finale de 1976.'],
['René Domingo',['domingo'],'J’ai joué au milieu dans les années 1950 et 1960.','J’ai été capitaine des Verts.','Je détiens le record de matchs joués avec le club.'],
['Jean Castaneda',['castaneda'],'J’étais gardien de but.','Je suis resté malgré la crise des années 1980.','J’ai succédé à Curkovic dans les buts.'],
['Georges Bereta',['bereta','béréta'],'J’étais un joueur de couloir gauche.','Je suis arrivé en équipe première au milieu des années 1960.','J’ai été capitaine avant de partir pour Marseille.'],
['Claude Abbes',['abbes'],'J’étais gardien de but.','J’étais dans l’équipe championne en 1957.','J’ai disputé la Coupe du monde 1958.'],
['Kees Rijvers',['rijvers'],'Je suis néerlandais.','J’étais milieu de terrain dans les années 1950.','J’ai été champion de France avec les Verts en 1957.'],
['Christian Sarramagna',['sarramagna'],'J’étais attaquant lors de l’épopée.','J’ai débuté la finale de Glasgow.','J’ai plus tard entraîné les Verts.'],
['Patrick Revelli',['patrick revelli','p. revelli'],'J’étais attaquant dans les années 1970.','J’ai disputé la finale de Glasgow.','Mon frère Hervé est le meilleur buteur du club.'],
['Christian Synaeghel',['synaeghel'],'J’étais milieu de terrain dans les années 1970.','Une blessure m’a privé de la finale de Glasgow.','J’ai ensuite joué à Metz.'],
['Gérard Farison',['farison'],'J’étais défenseur latéral.','Je suis arrivé en équipe première à la fin des années 1960.','J’ai disputé plus de 400 matchs avec les Verts.'],
['Bernard Bosquier',['bosquier'],'J’étais défenseur international.','Je suis arrivé de Sochaux.','J’ai brillé avec les Verts à la fin des années 1960.'],
['Julien Sablé',['sable','sablé'],'J’étais milieu récupérateur.','J’ai été capitaine au début des années 2000.','J’ai brièvement entraîné l’équipe en 2017.'],
['Johnny Rep',['rep'],'Je suis néerlandais.','J’ai disputé deux finales de Coupe du monde.','J’ai rejoint les Verts en 1979.'],
['Patrick Battiston',['battiston'],'J’étais défenseur international français.','J’ai joué chez les Verts au début des années 1980.','Mon choc avec Schumacher en 1982 est resté célèbre.'],
['Laurent Blanc',['blanc'],'J’ai joué une saison chez les Verts, en 1995-1996.','J’ai été champion du monde en 1998.','On me surnommait « le Président ».'],
['Ľubomír Moravčík',['moravcik'],'Je suis slovaque.','J’étais un meneur de jeu très technique.','J’ai porté le maillot vert dans les années 1990.'],
['Brandão',['brandao'],'Je suis un attaquant brésilien.','J’ai aussi joué à Marseille.','J’ai marqué le but de la Coupe de la Ligue 2013.'],
['Max-Alain Gradel',['gradel'],'Je suis un attaquant ivoirien.','J’ai été champion d’Afrique en 2015.','J’ai quitté les Verts pour Bournemouth.'],
['Faouzi Ghoulam',['ghoulam'],'J’étais arrière gauche.','J’ai choisi la sélection algérienne.','J’ai quitté les Verts pour Naples.'],
['Wahbi Khazri',['khazri'],'Je suis un international tunisien.','Je suis arrivé en 2018.','J’ai marqué un but célèbre de très loin.'],
['Kurt Zouma',['zouma'],'Je suis un défenseur formé au club.','J’ai gagné la Coupe de la Ligue 2013.','J’ai ensuite signé à Chelsea.'],
['William Saliba',['saliba'],'Je suis un défenseur formé au club.','Je suis parti du club en direction de l’Angleterre en 2019.','J’ai signé à Arsenal.'],
['Wesley Fofana',['fofana'],'Je suis un défenseur formé au club.','Je suis parti en 2020.','J’ai signé à Leicester.'],
['Alain Merchadier',['merchadier'],'J’étais défenseur dans les années 1970.','J’ai gagné la Coupe de France avec les Verts.','J’ai marqué en finale contre Monaco en 1974.'],
['Patrick Parizon',['parizon'],'J’étais un joueur offensif.','Mon prénom est Patrick.','J’ai marqué en finale de Coupe de France 1970 contre Nantes.'],
['Aimé Jacquet',['jacquet'],'J’ai joué milieu de terrain chez les Verts.','Je suis ensuite devenu entraîneur.','J’ai mené la France au titre mondial en 1998.']]},
{titre:'Quiz des saisons',desc:'Retrouvez la bonne saison.',quiz:[
['Quelle saison offre le premier titre de champion ?','1956-1957','1963-1964','1966-1967'],
['Champion juste après être remonté de deuxième division :','1963-1964','1969-1970','1980-1981'],
['Saison de la finale de Coupe d’Europe à Glasgow :','1975-1976','1973-1974','1976-1977'],
['Saison du dixième titre de champion :','1980-1981','1975-1976','1969-1970'],
['Saison de la victoire en Coupe de la Ligue :','2012-2013','2007-2008','2016-2017'],
['Saison terminée par une remontée en Ligue 1 après un barrage contre Metz :','2023-2024','2021-2022','2018-2019'],
['Saison de la première Coupe de France du club :','1961-1962','1967-1968','1969-1970'],
['Saison du premier doublé Coupe et championnat :','1967-1968','1973-1974','1963-1964'],
['Saison de la sixième Coupe de France :','1976-1977','1974-1975','1980-1981'],
['Saison du titre de champion de Ligue 2 avant celui de 2004 :','1998-1999','1995-1996','2000-2001'],
['Saison de la remontée en Ligue 1 avec le titre de Ligue 2, au début des années 2000 :','2003-2004','2001-2002','2005-2006'],
['Saison terminée par une relégation après un barrage contre Auxerre :','2021-2022','2000-2001','2019-2020'],
['Saison de la première finale de Coupe de France, perdue contre Monaco :','1959-1960','1961-1962','1965-1966'],
['Saison de la victoire 5-0 contre Nantes en finale de Coupe :','1969-1970','1967-1968','1973-1974'],
['Saison du cinquième titre de champion :','1968-1969','1966-1967','1973-1974'],
['Saison du septième titre de champion :','1973-1974','1969-1970','1975-1976'],
['Saison du huitième titre, avec un doublé :','1974-1975','1972-1973','1976-1977'],
['Saison du quart de finale contre Liverpool :','1976-1977','1974-1975','1978-1979'],
['Première saison de Michel Platini chez les Verts :','1979-1980','1977-1978','1981-1982'],
['Saison de la finale de Coupe de France perdue contre le PSG aux tirs au but :','1981-1982','1979-1980','1983-1984'],
['Saison de la relégation après un barrage contre le RC Paris :','1983-1984','1981-1982','1986-1987'],
['Saison de relégation au milieu des années 1990 :','1995-1996','1993-1994','1997-1998'],
['Saison marquée par l’affaire des faux passeports et une relégation :','2000-2001','1998-1999','2002-2003'],
['Saison en Ligue 1 terminée par une relégation, juste après la remontée :','2024-2025','2022-2023','2023-2024'],
['Première saison du club en première division :','1938-1939','1933-1934','1945-1946'],
['Saison terminée à la deuxième place juste après la guerre :','1945-1946','1949-1950','1952-1953'],
['Saison de la première Coupe Charles Drago :','1954-1955','1957-1958','1950-1951'],
['Saison du retour en D1 sous Kasperczak :','1985-1986','1984-1985','1987-1988'],
['Saison terminée 5e, avec le retour en Coupe UEFA :','2007-2008','2004-2005','2012-2013'],
['Saison terminée 4e de Ligue 1 sous Gasset :','2018-2019','2017-2018','2013-2014'],
['Saison de la finale de Coupe de France perdue 1-0 contre le PSG :','2019-2020','2016-2017','2012-2013'],
['Saison du premier derby gagné à domicile contre Lyon depuis 1994 :','2014-2015','2010-2011','2016-2017'],
['Première saison professionnelle du club :','1933-1934','1931-1932','1935-1936'],
['Première participation à la Coupe d’Europe, contre les Rangers :','1957-1958','1955-1956','1959-1960'],
['Saison du titre en D2 et du retour immédiat en D1 :','1962-1963','1960-1961','1964-1965'],
['Saison du troisième titre de champion :','1966-1967','1964-1965','1968-1969'],
['Première saison de Robert Herbin comme entraîneur :','1972-1973','1970-1971','1974-1975'],
['Saison de la demi-finale de Coupe de France au tout début des années 1990 :','1989-1990','1987-1988','1991-1992'],
['Saison du retour en Ligue 1 sous Élie Baup :','2004-2005','2002-2003','2006-2007'],
['Saison du changement d’entraîneur entre Roussey et Alain Perrin :','2008-2009','2006-2007','2010-2011'],
['Saison qui suit la victoire en Coupe de la Ligue :','2013-2014','2011-2012','2015-2016'],
['Saison où Jean-Louis Gasset arrive sur le banc :','2017-2018','2015-2016','2019-2020'],
['Saison marquée par la mise en vente du club :','2020-2021','2018-2019','2022-2023'],
['Première saison avec le nouveau logo :','2022-2023','2020-2021','2024-2025'],
['Saison terminée 3e de Ligue 2 avec Montanier sur le banc :','2025-2026','2023-2024','2021-2022']]}
];
var root=document.getElementById('jeux-root'), adm=document.getElementById('jeux-admin');
function el(tag,txt,cls,fn){var e=document.createElement(tag);if(txt)e.textContent=txt;if(cls)e.className=cls;if(fn){e.type='button';e.onclick=fn;}root.appendChild(e);return e;}
function norm(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim().replace(/\s+/g,' ');}
function menu(){root.textContent='';JEUX.forEach(function(j){el('button',j.titre+' · '+j.desc,'btn btn-ghost jeu',function(){jouer(j);});});}
function jouer(j){
  var list=(j.quiz||j.indices).slice().sort(function(){return Math.random()-.5;}).slice(0,j.quiz?10:5),i=0,score=0;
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
