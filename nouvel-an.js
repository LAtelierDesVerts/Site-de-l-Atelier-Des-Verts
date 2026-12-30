/* Décor du Nouvel An. Pour l'enlever : supprimer ce fichier et la ligne
   <script src="nouvel-an.js" defer></script> dans index.html. */
(function(){
  var an = 2027;
  var ruban = document.createElement('div');
  ruban.textContent = new Date().getFullYear() < an ? '✨ Bientôt ' + an + ' ✨' : '✨ Bonne année ' + an + ' ✨';
  ruban.style.cssText = 'width:max-content;margin:12px auto 0;padding:5px 18px;border:1px solid #cdb788;border-radius:99px;color:#e3d3a8;font-size:12px;font-weight:700;letter-spacing:.18em;text-transform:uppercase';
  var tete = document.querySelector('header.site');
  if(tete) tete.insertAdjacentElement('afterend', ruban);

  var c = document.createElement('canvas'), x = c.getContext('2d'), p = [], dernier = 0;
  c.setAttribute('aria-hidden', 'true');
  c.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:9999';
  document.documentElement.appendChild(c);
  if(ruban.animate) ruban.animate([{boxShadow:'0 0 2px #ffd766'}, {boxShadow:'0 0 18px #ffd766'}], {duration:1200, direction:'alternate', iterations:Infinity});
  var COULEURS = ['#ffd766', '#ffffff', '#3ddc84', '#cdb788'];

  var fusees = [], pluie = [];
  function hasard(a, b){ return a + Math.random() * (b - a); }
  function teinte(){ return COULEURS[Math.floor(Math.random() * COULEURS.length)]; }
  // activé par défaut ; le choix fait dans les paramètres est gardé sur le téléphone
  var actif = true;
  try{ actif = localStorage.getItem('adv-nouvel-an') !== 'non'; }catch(e){}
  function anime(){ return actif && !document.documentElement.classList.contains('adv-calme'); }
  var repere = document.getElementById('set-anim');
  if(repere){
    var bouton = document.createElement('button');
    bouton.type = 'button'; bouton.id = 'set-nouvel-an'; bouton.className = repere.className;
    function libelle(){ bouton.textContent = '🎆 Nouvel an : ' + (actif ? 'Oui' : 'Non'); ruban.hidden = !actif; }
    bouton.onclick = function(){
      actif = !actif; libelle();
      try{ localStorage.setItem('adv-nouvel-an', actif ? 'oui' : 'non'); }catch(e){}
    };
    libelle();
    repere.insertAdjacentElement('afterend', bouton);
  }
  function exploser(cx, cy, n){
    var couleur = teinte();
    for(var i = 0; i < n && p.length < 450; i++){
      var a = i / n * 2 * Math.PI, v = hasard(1, 3.6);
      p.push({x:cx, y:cy, vx:Math.cos(a) * v, vy:Math.sin(a) * v, vie:1, c:couleur});
    }
  }
  // confettis, étoiles qui scintillent et bulles de champagne
  function nouveau(type, partout){
    var bulle = type === 'bulle';
    return {type:type, x:hasard(0, innerWidth), y:partout ? hasard(0, innerHeight) : bulle ? innerHeight + 10 : -10,
      v:hasard(.4, 1.4) * (bulle ? -1 : 1), a:hasard(0, 6), r:hasard(2, 5), c:teinte()};
  }
  ['confetti','confetti','etoile','bulle'].forEach(function(type){
    for(var i = 0; i < 14; i++) pluie.push(nouveau(type, true));
  });
  // un toucher sur l'écran lance un feu d'artifice
  document.addEventListener('click', function(e){ if(anime() && e.clientX) exploser(e.clientX, e.clientY, 28); });

  function dessiner(t){
    requestAnimationFrame(dessiner);
    if(c.width !== innerWidth || c.height !== innerHeight){ c.width = innerWidth; c.height = innerHeight; }
    x.clearRect(0, 0, c.width, c.height);
    // respecte le réglage « Animations : Non »
    if(!anime()){ p = []; fusees = []; return; }
    if(t - dernier > 800){
      dernier = t;
      fusees.push({x:hasard(.12, .88) * c.width, y:c.height, fin:hasard(.12, .5) * c.height});
    }
    fusees = fusees.filter(function(f){
      f.y -= 9;
      x.fillStyle = '#ffd766';
      for(var i = 0; i < 5; i++){ x.globalAlpha = 1 - i / 5; x.fillRect(f.x - 1.5, f.y + i * 9, 3, 7); }
      if(f.y > f.fin) return true;
      exploser(f.x, f.y, 56);
      return false;
    });
    pluie.forEach(function(q, i){
      q.y += q.v; q.a += .05; q.x += Math.sin(q.a) * .5;
      if(q.y > c.height + 12 || q.y < -12) pluie[i] = q = nouveau(q.type);
      x.fillStyle = x.strokeStyle = q.c;
      if(q.type === 'confetti'){
        x.globalAlpha = .85;
        x.save(); x.translate(q.x, q.y); x.rotate(q.a); x.fillRect(-q.r, -q.r / 2, q.r * 2 * Math.abs(Math.cos(q.a * 2)), q.r); x.restore();
      } else if(q.type === 'bulle'){
        x.globalAlpha = .45; x.strokeStyle = '#f3e3b0';
        x.beginPath(); x.arc(q.x, q.y, q.r, 0, 2 * Math.PI); x.stroke();
      } else {
        x.globalAlpha = Math.abs(Math.sin(q.a));
        x.fillRect(q.x - q.r, q.y - .5, q.r * 2, 1); x.fillRect(q.x - .5, q.y - q.r, 1, q.r * 2);
      }
    });
    p = p.filter(function(q){
      q.x += q.vx; q.y += q.vy; q.vy += .025; q.vie -= .013;
      if(q.vie <= 0) return false;
      x.globalAlpha = q.vie; x.fillStyle = q.c;
      x.beginPath(); x.arc(q.x, q.y, 2.4, 0, 2 * Math.PI); x.fill();
      return true;
    });
    x.globalAlpha = 1;
  }
  requestAnimationFrame(dessiner);
})();
