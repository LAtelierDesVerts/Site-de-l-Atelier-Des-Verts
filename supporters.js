// ============================================================
// L'Atelier Des Supporters — Mon 11 Vert & Le Joueur du Peuple
// ============================================================
(function(){
  if(!document.getElementById('f11-pitch') && !document.getElementById('jdp-list')) return;

  // Mon 11 Vert fonctionne entièrement en local (terrain, formations, sauvegarde
  // sur l'appareil) même sans Supabase. Seules la synchronisation entre appareils
  // et Le Joueur du Peuple (notes partagées) ont besoin du réseau et de Supabase.
  var supaReady = typeof SUPABASE_URL !== 'undefined' && SUPABASE_URL.indexOf('COLLE_ICI') === -1 && !!window.supabase;
  var sb = supaReady ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;
  var user = null;
  if(sb){
    sb.auth.getSession().then(function(r){ user = r.data.session && r.data.session.user; }).catch(function(){});
    sb.auth.onAuthStateChange(function(e, session){ user = session && session.user; });
  }

  function esc(s){
    return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
    });
  }

  var POSTES_LABEL = {GB:'Gardien', DEF:'Défenseur', MIL:'Milieu', ATT:'Attaquant', REM:'Remplaçant'};
  // Effectif de secours, utilisé si la liste Supabase est vide ou indisponible
  var EFFECTIF_DEFAUT = [
    {name:'Mamour Ndiaye', position:'GB', number:1},
    {name:'Gautier Larsonneur', position:'GB', number:30},
    {name:'Lucas Lavallée', position:'GB', number:40},
    {name:'Maxime Bernauer', position:'DEF', number:6},
    {name:'Ben Old', position:'DEF', number:11},
    {name:'João Ferreira', position:'DEF', number:13},
    {name:'Chico Lamba', position:'DEF', number:15},
    {name:'Sohaib Naïr', position:'DEF', number:18},
    {name:'Kévin Pedro', position:'DEF', number:23},
    {name:'Julien Le Cardinal', position:'DEF', number:26},
    {name:'Lassana Traoré', position:'DEF', number:34},
    {name:'Nathan Kasia', position:'DEF', number:37},
    {name:'Mahmoud Jaber', position:'MIL', number:5},
    {name:'Jakob Breum', position:'MIL', number:10},
    {name:'Áron Csongvai', position:'MIL', number:14},
    {name:'Tamar Svetlin', position:'MIL', number:16},
    {name:'Paul Eymard', position:'MIL', number:21},
    {name:'Nadir El Jamali', position:'MIL', number:31},
    {name:'Adam Baallal', position:'MIL', number:32},
    {name:'Irvin Cardona', position:'ATT', number:7},
    {name:'Thierno Ballo', position:'ATT', number:8},
    {name:'Joshua Duffus', position:'ATT', number:17},
    {name:'Augustine Boakye', position:'ATT', number:20},
    {name:'Zuriko Davitashvili', position:'ATT', number:22},
    {name:'Marten Paalberg', position:'ATT', number:33}
  ];
  var effectif = EFFECTIF_DEFAUT; // remplacé par la liste Supabase si elle existe

  function loadEffectifPublic(){
    if(!sb) return Promise.resolve(effectif);
    return sb.from('effectif').select('*').order('position', {ascending:true}).order('name', {ascending:true}).then(function(res){
      effectif = (!res.error && res.data && res.data.length) ? res.data : EFFECTIF_DEFAUT;
      return effectif;
    }).catch(function(){ effectif = EFFECTIF_DEFAUT; return effectif; });
  }

  var apresPhoto = []; // à redessiner quand une photo Wikipédia arrive
  // Photos Wikipédia : article au nom exact du joueur et qui parle de football
  var photos = {};
  function simple(t){
    return t.replace(/\s*\(.*\)$/, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  }
  function chargerPhoto(name){
    if(!name || name in photos) return;
    photos[name] = null;
    fetch('https://fr.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrlimit=5' +
          '&prop=pageimages|extracts|info&piprop=thumbnail&pithumbsize=240&exintro=1&explaintext=1&exlimit=5&inprop=url' +
          '&gsrsearch=' + encodeURIComponent(name + ' football'))
      .then(function(r){ return r.ok ? r.json() : null; })
      .then(function(d){
        var pages = d && d.query ? Object.keys(d.query.pages).map(function(k){ return d.query.pages[k]; }) : [];
        var bons = pages.filter(function(p){ return p.thumbnail && simple(p.title) === simple(name) && /footballeur/i.test(p.extract || ''); });
        // en cas d'homonymes, celui qui est lié à Saint-Étienne ; sinon seulement s'il est seul
        var p = bons.filter(function(x){ return /Saint-Étienne/.test(x.extract); })[0] || (bons.length === 1 ? bons[0] : null);
        if(!p) return;
        photos[name] = {img: p.thumbnail.source, page: p.fullurl};
        apresPhoto.forEach(function(f){ f(); });
      }).catch(function(){});
  }

  /* ================= MON 11 VERT ================= */
  (function(){
    var pitch = document.getElementById('f11-pitch');
    if(!pitch) return;

    var FORMATIONS = {
      '3-4-3': [{pos:'GB', x:50, y:91},{pos:'DEF', x:22, y:76},{pos:'DEF', x:50, y:76},{pos:'DEF', x:78, y:76},{pos:'MIL', x:12, y:46},{pos:'MIL', x:37, y:50},{pos:'MIL', x:63, y:50},{pos:'MIL', x:88, y:46},{pos:'ATT', x:22, y:18},{pos:'ATT', x:50, y:18},{pos:'ATT', x:78, y:18}],
      '4-5-1': [{pos:'GB', x:50, y:91},{pos:'DEF', x:12, y:72},{pos:'DEF', x:37, y:76},{pos:'DEF', x:63, y:76},{pos:'DEF', x:88, y:72},{pos:'MIL', x:9, y:42},{pos:'MIL', x:29, y:46},{pos:'MIL', x:50, y:46},{pos:'MIL', x:71, y:46},{pos:'MIL', x:91, y:42},{pos:'ATT', x:50, y:13}],
      '5-3-2': [{pos:'GB', x:50, y:91},{pos:'DEF', x:9, y:72},{pos:'DEF', x:29, y:76},{pos:'DEF', x:50, y:76},{pos:'DEF', x:71, y:76},{pos:'DEF', x:91, y:72},{pos:'MIL', x:22, y:48},{pos:'MIL', x:50, y:48},{pos:'MIL', x:78, y:48},{pos:'ATT', x:35, y:16},{pos:'ATT', x:65, y:16}],
      '5-4-1': [{pos:'GB', x:50, y:91},{pos:'DEF', x:9, y:72},{pos:'DEF', x:29, y:76},{pos:'DEF', x:50, y:76},{pos:'DEF', x:71, y:76},{pos:'DEF', x:91, y:72},{pos:'MIL', x:12, y:42},{pos:'MIL', x:37, y:46},{pos:'MIL', x:63, y:46},{pos:'MIL', x:88, y:42},{pos:'ATT', x:50, y:14}],
      '4-1-4-1': [{pos:'GB', x:50, y:91},{pos:'DEF', x:12, y:73},{pos:'DEF', x:37, y:77},{pos:'DEF', x:63, y:77},{pos:'DEF', x:88, y:73},{pos:'MIL', x:50, y:61},{pos:'MIL', x:12, y:33},{pos:'MIL', x:37, y:37},{pos:'MIL', x:63, y:37},{pos:'MIL', x:88, y:33},{pos:'ATT', x:50, y:12}],
      '4-3-3': [
        {pos:'GB', x:50, y:91},
        {pos:'DEF', x:14, y:72},{pos:'DEF', x:38, y:77},{pos:'DEF', x:62, y:77},{pos:'DEF', x:86, y:72},
        {pos:'MIL', x:26, y:50},{pos:'MIL', x:50, y:45},{pos:'MIL', x:74, y:50},
        {pos:'ATT', x:18, y:18},{pos:'ATT', x:50, y:12},{pos:'ATT', x:82, y:18}
      ],
      '4-4-2': [
        {pos:'GB', x:50, y:91},
        {pos:'DEF', x:14, y:72},{pos:'DEF', x:38, y:77},{pos:'DEF', x:62, y:77},{pos:'DEF', x:86, y:72},
        {pos:'MIL', x:10, y:46},{pos:'MIL', x:37, y:51},{pos:'MIL', x:63, y:51},{pos:'MIL', x:90, y:46},
        {pos:'ATT', x:35, y:15},{pos:'ATT', x:65, y:15}
      ],
      '3-5-2': [
        {pos:'GB', x:50, y:91},
        {pos:'DEF', x:24, y:74},{pos:'DEF', x:50, y:78},{pos:'DEF', x:76, y:74},
        {pos:'MIL', x:8, y:48},{pos:'MIL', x:31, y:55},{pos:'MIL', x:50, y:45},{pos:'MIL', x:69, y:55},{pos:'MIL', x:92, y:48},
        {pos:'ATT', x:35, y:15},{pos:'ATT', x:65, y:15}
      ],
      '4-2-3-1': [
        {pos:'GB', x:50, y:91},
        {pos:'DEF', x:14, y:72},{pos:'DEF', x:38, y:77},{pos:'DEF', x:62, y:77},{pos:'DEF', x:86, y:72},
        {pos:'MIL', x:34, y:57},{pos:'MIL', x:66, y:57},
        {pos:'MIL', x:16, y:30},{pos:'MIL', x:50, y:25},{pos:'MIL', x:84, y:30},
        {pos:'ATT', x:50, y:10}
      ]
    };

    var STORE_KEY = 'adv-mon11vert';
    var state = { formation: '4-3-3', players: {} };
    try{
      var saved = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
      if(saved && FORMATIONS[saved.formation]) state = saved;
    }catch(e){}

    var formBtns = document.querySelectorAll('#f11-formations button');
    var msg = document.getElementById('f11-msg');
    var editingIndex = null;

    function setActiveFormationButton(){
      formBtns.forEach(function(b){ b.classList.toggle('active', b.dataset.f === state.formation); });
    }

    apresPhoto.push(function(){ if(editingIndex === null) renderPitch(); });

    var banc = document.createElement('div');
    banc.className = 'f11-banc';
    banc.id = 'f11-banc';
    pitch.insertAdjacentElement('afterend', banc);
    var style = document.createElement('style');
    style.textContent = '.f11-slot{cursor:pointer}' +
      '.f11-banc div.f11-slot{position:relative}' +
      '.f11-slot .f11-select{position:absolute; inset:0; width:100%; height:100%; opacity:0; font-size:16px; cursor:pointer; z-index:2}' +
      '.f11-slot:focus-within{outline:2px solid #E6C15A; outline-offset:2px; border-radius:8px}';
    document.head.appendChild(style);

    function renderPitch(){
      var slots = FORMATIONS[state.formation];
      pitch.innerHTML = '';
      banc.innerHTML = '<strong class="f11-banc-titre">Remplaçants</strong>';
      var tous = slots.map(function(s, i){ return {s:s, i:i}; });
      for(var r = 0; r < 7; r++) tous.push({s:{pos:'REM', banc:true}, i:100 + r});
      tous.forEach(function(t){
        var s = t.s, i = t.i;
        var el = document.createElement('div');
        el.className = 'f11-slot';
        el.style.left = s.x + '%';
        el.style.top = s.y + '%';
        var name = state.players[i] || '';
        var joueur = effectif.filter(function(j){ return j.name.toLowerCase() === name.toLowerCase(); })[0];
        var num = joueur && joueur.number != null ? joueur.number : null;
        el.innerHTML = '<span class="f11-num' + (num !== null ? ' numero' : '') + '">' + (num !== null ? esc(num) : s.pos) + '</span>' +
          '<span class="f11-name' + (name ? '">' + esc(name.split(' ').slice(1).join(' ') || name) : ' vide">+') + '</span>';
        if(joueur){
          // la photo ajoutée dans l'admin passe avant celle de Wikipédia
          if(!joueur.photo_url) chargerPhoto(joueur.name);
          var photo = joueur.photo_url ? {img: joueur.photo_url} : photos[joueur.name];
          if(photo){
            var rond = el.querySelector('.f11-num');
            rond.className = 'f11-num photo';
            rond.style.background = 'url("' + photo.img.replace(/"/g, '%22') + '") center top / cover';
            rond.innerHTML = num !== null ? '<b>' + esc(num) + '</b>' : '';
          }
        }
        ajouterListe(el, i, s.pos);
        (s.banc ? banc : pitch).appendChild(el);
      });
      ajusterNoms();
    }

    // noms à rallonge : on réduit la police jusqu'à ce qu'ils tiennent sur une ligne
    function ajusterNoms(){
      [pitch, banc].forEach(function(zone){
        zone.querySelectorAll('.f11-name:not(.vide)').forEach(function(n){
          n.style.removeProperty('font-size');
          if(!n.clientWidth) return; // page pas encore affichée
          var taille = parseFloat(getComputedStyle(n).fontSize);
          while(n.scrollWidth > n.clientWidth && taille > 6){
            taille -= .5;
            n.style.setProperty('font-size', taille + 'px', 'important');
          }
        });
      });
    }
    // on recalcule quand la page s'affiche, tourne, ou quand la police arrive
    if(window.ResizeObserver) new ResizeObserver(ajusterNoms).observe(pitch);
    if(document.fonts){ document.fonts.ready.then(ajusterNoms); document.fonts.addEventListener('loadingdone', ajusterNoms); }

    /* ---------- image 3:4 à télécharger ---------- */
    var btnImg = document.createElement('button');
    btnImg.type = 'button'; btnImg.id = 'f11-dl'; btnImg.className = 'btn btn-gold'; btnImg.textContent = 'Télécharger l’image';
    document.getElementById('f11-share').insertAdjacentElement('afterend', btnImg);
    var champ = document.createElement('input');
    champ.type = 'text'; champ.maxLength = 24; champ.placeholder = 'Ton nom sur l’image';
    champ.setAttribute('aria-label', 'Ton nom sur l’image');
    champ.style.cssText = 'display:block;width:100%;max-width:280px;margin:10px auto;padding:10px 14px;font-size:16px;text-align:center;border-radius:99px;border:1px solid #cdb788;background:#fff;color:#07351f';
    btnImg.parentNode.insertAdjacentElement('beforebegin', champ);
    try{ champ.value = localStorage.getItem('adv-mon-nom') || ''; }catch(e){}
    champ.addEventListener('input', function(){ try{ localStorage.setItem('adv-mon-nom', champ.value); }catch(e){} });

    function image(src){
      return new Promise(function(ok){
        if(!src) return ok(null);
        var i = new Image();
        i.crossOrigin = 'anonymous';
        i.onload = function(){ ok(i); };
        i.onerror = function(){ ok(null); };
        i.src = src;
      });
    }

    function creerImage(){
      var c = document.createElement('canvas');
      c.width = 1080; c.height = 1440; // format 3:4
      var x = c.getContext('2d');
      var police = 'Archivo, Arial, sans-serif';
      function rect(a, b, l, h, r){
        x.beginPath(); x.moveTo(a + r, b);
        x.arcTo(a + l, b, a + l, b + h, r); x.arcTo(a + l, b + h, a, b + h, r);
        x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + l, b, r); x.closePath();
      }
      // écrit un texte en réduisant la police pour qu'il tienne sur une ligne
      function texte(t, a, b, max, taille, couleur, graisse, aligne){
        x.textAlign = aligne || 'center'; x.textBaseline = 'middle'; x.fillStyle = couleur;
        do { x.font = (graisse || 700) + ' ' + taille + 'px ' + police; taille--; } while(x.measureText(t).width > max && taille > 9);
        x.fillText(t, a, b);
      }
      function joueurDe(nom){ return effectif.filter(function(j){ return j.name.toLowerCase() === nom.toLowerCase(); })[0]; }
      function court(nom){ return nom.split(' ').slice(1).join(' ') || nom; }

      var places = FORMATIONS[state.formation].map(function(s, i){ return {i:i, s:s}; });
      for(var r = 100; r < 107; r++) places.push({i:r, s:{pos:'REM', banc:true}});
      var charges = places.map(function(p){
        p.nom = state.players[p.i] || '';
        p.j = p.nom ? joueurDe(p.nom) : null;
        var src = p.j && (p.j.photo_url || (photos[p.j.name] && photos[p.j.name].img));
        return image(src).then(function(img){ p.img = img; });
      });
      var crest = document.querySelector('.hero-crest, header.site img');
      charges.push(image(crest && crest.src));
      if(document.fonts) charges.push(document.fonts.load('800 40px Archivo').catch(function(){}));

      // carte d'un joueur : photo, numéro en coin, nom dessous
      function carte(p, a, b, l, h){
        var hn = 34, num = p.j && p.j.number != null ? String(p.j.number) : '';
        x.save(); rect(a, b, l, h + hn, 16); x.clip();
        var g = x.createLinearGradient(0, b, 0, b + h);
        g.addColorStop(0, '#17794c'); g.addColorStop(1, '#083a25');
        x.fillStyle = g; x.fillRect(a, b, l, h);
        if(p.img){
          var k = Math.max(l / p.img.width, h / p.img.height), sl = l / k, sh = h / k;
          x.drawImage(p.img, (p.img.width - sl) / 2, 0, sl, sh, a, b, l, h);
        } else {
          texte(num || p.s.pos, a + l / 2, b + h / 2, l - 12, 46, '#fff', 800);
        }
        x.fillStyle = '#062a1b'; x.fillRect(a, b + h, l, hn);
        if(p.img && num){ x.fillStyle = '#cdb788'; x.fillRect(a, b, 40, 32); texte(num, a + 20, b + 17, 36, 22, '#07351f', 800); }
        x.restore();
        x.strokeStyle = '#cdb788'; x.lineWidth = 2; rect(a, b, l, h + hn, 16); x.stroke();
        texte(p.nom ? court(p.nom) : '—', a + l / 2, b + h + hn / 2 + 1, l - 10, 22, '#fff', 700);
      }

      return Promise.all(charges).then(function(res){
        var logo = res[places.length];
        x.fillStyle = '#0a3d27'; x.fillRect(0, 0, 1080, 1440);

        // en-tête
        var gauche = 30;
        if(logo){ var lh = 130, ll = logo.width * lh / logo.height; x.drawImage(logo, 30, 30, ll, lh); gauche = 50 + ll; }
        var nom = champ.value.trim();
        texte(nom ? 'Le 11 de ' + nom : 'Mon 11 Vert', gauche, 76, 1050 - gauche, 58, '#fff', 800, 'left');
        texte('L’Atelier Des Verts  ·  ' + state.formation, gauche, 132, 1050 - gauche, 30, '#cdb788', 600, 'left');

        // terrain aux vraies proportions (68 x 105)
        var tx = 30, ty = 190, tl = 740, th = Math.round(tl * 105 / 68), u = tl / 68;
        x.save(); rect(tx, ty, tl, th, 28); x.clip();
        for(var n = 0; n < 10; n++){ x.fillStyle = n % 2 ? '#0f5b39' : '#11643f'; x.fillRect(tx, ty + n * th / 10, tl, th / 10 + 1); }
        x.restore();
        x.strokeStyle = 'rgba(205,183,136,.8)'; x.lineWidth = 3; rect(tx, ty, tl, th, 28); x.stroke();
        x.strokeStyle = 'rgba(255,255,255,.32)';
        function zone(a, b, l, h){ x.strokeRect(tx + a * u, ty + b * u, l * u, h * u); }
        zone(3, 3, 62, 99); zone(15.6, 3, 36.8, 15); zone(25.7, 3, 16.6, 5); zone(15.6, 87, 36.8, 15); zone(25.7, 97, 16.6, 5);
        x.beginPath(); x.moveTo(tx + 3 * u, ty + 52.5 * u); x.lineTo(tx + 65 * u, ty + 52.5 * u); x.stroke();
        x.beginPath(); x.arc(tx + 34 * u, ty + 52.5 * u, 8.4 * u, 0, 2 * Math.PI); x.stroke();

        places.filter(function(p){ return !p.s.banc; }).forEach(function(p){
          var cx = tx + p.s.x / 100 * tl, cy = ty + (p.i === 0 ? .91 : p.s.y / 100) * th;
          carte(p, cx - 62, cy - 73, 124, 112);
        });

        // remplaçants, en colonne à droite
        texte('Remplaçants', 920, ty + 18, 260, 32, '#cdb788', 800);
        places.filter(function(p){ return p.s.banc; }).forEach(function(p, k){
          carte(p, 858, ty + 50 + k * 156, 124, 108);
        });

        return new Promise(function(ok, non){ c.toBlob(function(b){ b ? ok(b) : non(); }, 'image/png'); });
      });
    }

    btnImg.addEventListener('click', function(){
      btnImg.disabled = true; msg.textContent = 'Création de l’image…';
      creerImage().then(function(blob){
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob); a.download = 'mon-11-vert.png';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function(){ URL.revokeObjectURL(a.href); }, 60000);
        msg.textContent = 'Image téléchargée.';
      }).catch(function(){ msg.textContent = 'Impossible de créer l’image.'; })
        .then(function(){ btnImg.disabled = false; });
    });

    // Liste déroulante posée sur le poste : toucher la flèche ouvre les noms
    function ajouterListe(el, index, pos){
      var current = state.players[index] || '';
      var places = Object.keys(state.players).map(function(k){ return state.players[k].toLowerCase(); });
      var select = document.createElement('select');
      select.className = 'f11-select';
      select.setAttribute('aria-label', 'Choisir un joueur' + (current ? ' (actuel : ' + current + ')' : ''));

      function option(value, label, parent){
        var o = document.createElement('option');
        o.value = value; o.textContent = label;
        (parent || select).appendChild(o);
        return o;
      }
      function groupe(titre, joueurs){
        if(!joueurs.length) return;
        var g = document.createElement('optgroup');
        g.label = titre;
        joueurs.forEach(function(j){
          var deja = places.indexOf(j.name.toLowerCase()) !== -1 && j.name.toLowerCase() !== current.toLowerCase();
          option(j.name, (j.number != null ? j.number + ' · ' : '') + j.name + (deja ? ' (déjà placé)' : ''), g);
        });
        select.appendChild(g);
      }

      option('__rien', effectif.length ? 'Choisir un joueur' : 'Effectif non disponible').disabled = true;
      if(current) option('__retirer', '✖ Retirer ' + current);
      if(pos === 'REM'){
        groupe('Effectif', effectif);
      } else {
        groupe('À ce poste', effectif.filter(function(j){ return j.position === pos; }));
        groupe('Autres joueurs', effectif.filter(function(j){ return j.position !== pos; }));
      }
      option('__autre', '✏️ Écrire un autre nom…');

      var trouve = effectif.filter(function(j){ return j.name.toLowerCase() === current.toLowerCase(); })[0];
      select.value = trouve ? trouve.name : '__rien';

      // évite que le terrain se redessine pendant que la liste est ouverte
      select.addEventListener('focus', function(){ editingIndex = index; });
      select.addEventListener('blur', function(){ editingIndex = null; });
      select.addEventListener('change', function(){
        var v = select.value;
        if(v === '__autre') v = (window.prompt('Nom du joueur', current) || '').trim() || current;
        if(v === '__retirer') v = '';
        if(v){
          // un joueur ne peut occuper qu'une seule place
          Object.keys(state.players).forEach(function(k){
            if(state.players[k].toLowerCase() === v.toLowerCase()) delete state.players[k];
          });
          state.players[index] = v;
        } else {
          delete state.players[index];
        }
        editingIndex = null;
        renderPitch();
        persistLocal();
      });
      el.appendChild(select);
    }

    function persistLocal(){
      try{ localStorage.setItem(STORE_KEY, JSON.stringify(state)); }catch(e){}
    }

    formBtns.forEach(function(b){
      b.addEventListener('click', function(){
        if(b.dataset.f === state.formation) return;
        state.formation = b.dataset.f;
        setActiveFormationButton();
        renderPitch();
        persistLocal();
        msg.textContent = 'Les joueurs déjà placés ont été conservés quand c’était possible.';
      });
    });

    document.getElementById('f11-save').addEventListener('click', function(){
      persistLocal();
      msg.textContent = 'Composition enregistrée sur cet appareil.';
      if(!sb) return;
      if(!user){ msg.textContent += ' Connecte-toi avec Google (⚙️) pour la retrouver sur tous tes appareils.'; return; }
      sb.from('compositions').upsert({
        user_id: user.id, formation: state.formation, players: state.players, updated_at: new Date().toISOString()
      }, {onConflict:'user_id'}).then(function(res){
        msg.textContent = res.error ? 'Enregistrée sur cet appareil uniquement.' : 'Composition enregistrée et synchronisée avec ton compte.';
      }).catch(function(){
        msg.textContent = 'Enregistrée sur cet appareil uniquement.';
      });
    });

    var resetArmed = false, resetTimer = null;
    document.getElementById('f11-reset').addEventListener('click', function(e){
      if(!resetArmed){
        resetArmed = true; e.target.textContent = 'Confirmer ?';
        resetTimer = setTimeout(function(){ resetArmed = false; e.target.textContent = 'Réinitialiser'; }, 4000);
        return;
      }
      clearTimeout(resetTimer); resetArmed = false; e.target.textContent = 'Réinitialiser';
      state = { formation: '4-3-3', players: {} };
      setActiveFormationButton();
      renderPitch();
      persistLocal();
      msg.textContent = 'Composition réinitialisée.';
    });

    document.getElementById('f11-share').addEventListener('click', function(){
      var slots = FORMATIONS[state.formation];
      var lines = ['Mon 11 Vert — ASSE (' + state.formation + ')'];
      slots.forEach(function(s, i){ if(state.players[i]) lines.push(POSTES_LABEL[s.pos] + ' : ' + state.players[i]); });
      for(var r = 100; r < 107; r++) if(state.players[r]) lines.push('Remplaçant : ' + state.players[r]);
      var text = lines.join('\n');
      if(navigator.share){ navigator.share({title:'Mon 11 Vert', text:text}).catch(function(){}); return; }
      if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(text).then(function(){ msg.textContent = 'Composition copiée, prête à partager.'; });
      } else { msg.textContent = text; }
    });

    function loadCloudComposition(){
      if(!sb || !user) return;
      sb.from('compositions').select('*').eq('user_id', user.id).maybeSingle().then(function(res){
        if(res.error || !res.data) return;
        if(FORMATIONS[res.data.formation]){
          state = { formation: res.data.formation, players: res.data.players || {} };
          setActiveFormationButton();
          renderPitch();
        }
      }).catch(function(){});
    }

    // Le terrain s'affiche tout de suite, sans attendre le réseau : la
    // composition locale (ou celle déjà enregistrée sur cet appareil) est
    // toujours utilisable même si Supabase est indisponible.
    setActiveFormationButton();
    renderPitch();
    loadEffectifPublic().then(function(){ if(editingIndex === null) renderPitch(); });
    loadCloudComposition();
    if(sb) sb.auth.onAuthStateChange(function(){ loadCloudComposition(); });
  })();

  /* ================= LE JOUEUR DU PEUPLE ================= */
  (function(){
    var list = document.getElementById('jdp-list');
    if(!list) return;
    var matchLabel = document.getElementById('jdp-match');
    var msg = document.getElementById('jdp-msg');
    var mvpBox = document.getElementById('jdp-mvp');
    var currentMatch = null;

    if(!sb){
      matchLabel.textContent = 'Fonctionnalité indisponible pour le moment.';
      return;
    }

    var DIX_JOURS = 10 * 86400000, DUREE_MATCH = 2 * 3600000;
    var notesRecues = [];
    var titre = list.parentNode.querySelector('.section-head h2');

    function titleFor(m){ return m.venue === 'Extérieur' ? (m.opponent + ' — ASSE') : ('ASSE — ' + m.opponent); }
    function scoreFor(m){
      if(m.score_asse == null || m.score_opp == null) return '';
      return m.venue === 'Extérieur' ? (m.score_opp + ' - ' + m.score_asse) : (m.score_asse + ' - ' + m.score_opp);
    }
    function dateFor(m){
      return new Date(m.match_date).toLocaleDateString('fr-FR', {weekday:'long', day:'numeric', month:'long'});
    }
    // les notes s'ouvrent à la fin du match
    function ouvert(){ return Date.now() > new Date(currentMatch.match_date).getTime() + DUREE_MATCH; }

    function photoDe(j){
      if(j.photo_url) return j.photo_url;
      chargerPhoto(j.name);
      return photos[j.name] ? photos[j.name].img : '';
    }
    function portrait(j, classe){
      var src = photoDe(j);
      return '<span class="' + classe + '">' +
        (src ? '<img src="' + esc(src) + '" alt="" loading="lazy">' : '<span>' + esc(j.number != null ? j.number : j.name.charAt(0)) + '</span>') +
        (src && j.number != null ? '<b>' + esc(j.number) + '</b>' : '') + '</span>';
    }

    function renderList(){
      if(!currentMatch) return;
      var mine = {}, agg = {}, actif = ouvert();
      notesRecues.forEach(function(n){
        if(user && n.voter === user.id) mine[n.player] = n.note;
        if(!agg[n.player]) agg[n.player] = {sum:0, count:0};
        agg[n.player].sum += n.note; agg[n.player].count++;
      });
      if(!effectif.length){
        list.innerHTML = '<p class="empty-hint">L’effectif n’a pas encore été renseigné.</p>';
        mvpBox.hidden = true;
        return;
      }
      var groupes = [['GB','Gardiens'],['DEF','Défenseurs'],['MIL','Milieux'],['ATT','Attaquants']];
      list.innerHTML = groupes.map(function(g){
        var joueurs = effectif.filter(function(j){ return j.position === g[0]; });
        if(!joueurs.length) return '';
        return '<h3 class="jdp-poste">' + g[1] + '</h3><div class="' + (actif ? 'jdp-votes' : 'jdp-grille') + '">' + joueurs.map(function(j){
          var tete = portrait(j, 'jdp-photo') + '<strong>' + esc(j.name) + '</strong>';
          if(!actif) return '<div class="jdp-vignette">' + tete + '</div>';
          var stat = agg[j.name], echelle = '';
          for(var n = 1; n <= 10; n++){
            echelle += '<button type="button" class="' + (mine[j.name] === n ? 'on' : '') + '" data-player="' + esc(j.name) + '" data-note="' + n + '">' + n + '</button>';
          }
          return '<div class="jdp-carte"><div class="jdp-tete">' + tete +
            '<span class="jdp-moy">' + (stat ? (stat.sum / stat.count).toFixed(1) : '–') + '<small>' + (stat ? stat.count + (stat.count > 1 ? ' votes' : ' vote') : 'aucun vote') + '</small></span></div>' +
            '<div class="jdp-echelle">' + echelle + '</div></div>';
        }).join('') + '</div>';
      }).join('');

      var ranked = Object.keys(agg).map(function(p){ return {player:p, avg: agg[p].sum / agg[p].count, count: agg[p].count}; })
        .sort(function(a,b){ return b.avg - a.avg; });
      mvpBox.hidden = !(actif && ranked.length);
      if(!mvpBox.hidden){
        var j = effectif.filter(function(x){ return x.name === ranked[0].player; })[0] || {name: ranked[0].player};
        document.getElementById('jdp-mvp-name').innerHTML = portrait(j, 'jdp-photo grand') + esc(ranked[0].player);
        document.getElementById('jdp-mvp-note').textContent = ranked[0].avg.toFixed(1) + ' sur 10, ' + ranked[0].count + (ranked[0].count > 1 ? ' votes' : ' vote');
      }
    }
    apresPhoto.push(renderList);

    function loadNotes(){
      if(!currentMatch) return;
      var id = currentMatch.id;
      sb.from('notes_joueurs').select('player,note,voter').eq('match_id', String(id)).then(function(res){
        if(!currentMatch || currentMatch.id !== id) return;
        if(res.error){ msg.textContent = 'Les notes ne sont pas encore activées : lance supabase-supporters.sql dans Supabase.'; return; }
        notesRecues = res.data;
        renderList();
      }).catch(function(){
        msg.textContent = 'Les notes sont indisponibles pour le moment.';
      });
    }

    list.addEventListener('click', function(e){
      var b = e.target.closest('button[data-player]');
      if(!b || !currentMatch || !ouvert()) return;
      if(!user){ msg.textContent = 'Connecte-toi avec Google (⚙️) pour voter.'; return; }
      var player = b.getAttribute('data-player'), note = Number(b.getAttribute('data-note'));
      msg.textContent = '';
      sb.from('notes_joueurs').upsert({
        match_id: String(currentMatch.id), voter: user.id, player: player, note: note
      }, {onConflict:'match_id,voter,player'}).then(function(res){
        if(res.error){ msg.textContent = 'Vote impossible pour le moment.'; return; }
        msg.textContent = 'Note enregistrée : ' + player + ', ' + note + '/10.';
        loadNotes();
      }).catch(function(){ msg.textContent = 'Vote impossible pour le moment.'; });
    });

    function loadMatch(){
      var maintenant = new Date().toISOString();
      Promise.all([
        sb.from('matches').select('*').lt('match_date', maintenant).order('match_date', {ascending:false}).limit(1),
        sb.from('matches').select('*').gte('match_date', maintenant).order('match_date', {ascending:true}).limit(1)
      ]).then(function(res){
        var dernier = !res[0].error && res[0].data[0], prochain = !res[1].error && res[1].data[0];
        // le dernier match s'il est récent, sinon celui qui arrive
        var recent = dernier && Date.now() - new Date(dernier.match_date).getTime() < DIX_JOURS;
        var choisi = recent ? dernier : (prochain || dernier);
        if(!choisi){
          matchLabel.textContent = 'Aucun match au calendrier pour le moment.';
          list.innerHTML = ''; mvpBox.hidden = true;
          return;
        }
        if(!currentMatch || currentMatch.id !== choisi.id){ notesRecues = []; msg.textContent = ''; }
        currentMatch = choisi;
        var avenir = new Date(choisi.match_date).getTime() > Date.now();
        if(titre){ titre.textContent = 'Note les joueurs'; titre.style.display = avenir ? 'none' : ''; }
        matchLabel.textContent = titleFor(choisi) + ' · ' + (scoreFor(choisi) || dateFor(choisi)) +
          (ouvert() ? '' : '. Les notes ouvriront après le match.');
        loadEffectifPublic().then(function(){ renderList(); loadNotes(); });
      }).catch(function(){
        matchLabel.textContent = 'Les données du match sont indisponibles pour le moment.';
      });
    }

    loadMatch();
    // réaffiche « mes notes » quand la connexion Google est confirmée
    sb.auth.onAuthStateChange(function(){ setTimeout(renderList, 0); });
    sb.channel('public:notes_joueurs').on('postgres_changes', {event:'*', schema:'public', table:'notes_joueurs'}, loadNotes).subscribe();
    document.addEventListener('visibilitychange', function(){ if(!document.hidden){ loadMatch(); } });

    var style = document.createElement('style');
    var P = 'html:root body #joueurdupeuple#joueurdupeuple#joueurdupeuple#joueurdupeuple ';
    style.textContent = [
      '#jdp-list|display:block',
      '.jdp-poste|margin:18px 0 8px;font-size:.8rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#cdb788!important;text-align:left',
      '.jdp-grille|display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px',
      '.jdp-votes|display:flex;flex-direction:column;gap:10px',
      '.jdp-vignette|display:flex;flex-direction:column;gap:6px;padding:6px 6px 8px;background:#0f4c32;border:1px solid rgba(205,183,136,.45);border-radius:14px;text-align:center',
      '.jdp-carte|padding:10px;background:#0f4c32;border:1px solid rgba(205,183,136,.45);border-radius:16px',
      '.jdp-tete|display:flex;align-items:center;gap:12px;margin-bottom:10px;text-align:left',
      '.jdp-tete strong|flex:1;min-width:0;color:#fff!important',
      '.jdp-vignette strong|font-size:.76rem;line-height:1.2;color:#fff!important',
      '.jdp-photo|position:relative;display:flex;align-items:center;justify-content:center;flex:none;aspect-ratio:1/.92;border-radius:10px;overflow:hidden;background:linear-gradient(180deg,#17794c,#083a25)',
      '.jdp-vignette .jdp-photo|width:100%',
      '.jdp-tete .jdp-photo|width:62px',
      '.jdp-photo img|width:100%;height:100%;object-fit:cover;object-position:center top',
      '.jdp-photo>span|font-size:1.4rem;font-weight:800;color:#fff!important',
      '.jdp-photo b|position:absolute;left:0;top:0;min-width:20px;line-height:18px;border-radius:0 0 8px 0;background:#cdb788;color:#07351f!important;font-size:.72rem;text-align:center',
      '.jdp-photo.grand|width:120px;margin:8px auto',
      '.jdp-moy|flex:none;font-size:1.5rem;font-weight:800;text-align:right;color:#e3d3a8!important',
      '.jdp-moy small|display:block;font-size:.65rem;font-weight:500;opacity:.8',
      '.jdp-echelle|display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:3px',
      '.jdp-echelle button|height:34px;padding:0;border-radius:8px;border:1px solid rgba(227,211,168,.4);background:#083a25;color:#fff!important;font-weight:700;font-size:.8rem',
      '.jdp-echelle button.on|background:#cdb788;color:#07351f!important'
    ].map(function(r){ var p = r.split('|'); return P + p[0] + '{' + p[1] + '}'; }).join('\n');
    document.head.appendChild(style);
  })();
})();
