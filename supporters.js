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
          if(editingIndex === null) renderPitch();
        }).catch(function(){});
    }
    var credits = document.createElement('p');
    credits.className = 'f11-credits';
    pitch.insertAdjacentElement('afterend', credits);
    var banc = document.createElement('div');
    banc.className = 'f11-banc';
    pitch.insertAdjacentElement('afterend', banc);
    var style = document.createElement('style');
    style.textContent = '.f11-slot{cursor:pointer}' +
      '.f11-slot .f11-name:not(.vide)::after{content:" ▾"}.f11-banc div.f11-slot{position:relative}' +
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
          '<span class="f11-name' + (name ? '">' + esc(name) : ' vide">▾') + '</span>';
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
      var liens = Object.keys(state.players).map(function(k){
        var n = state.players[k], j = effectif.filter(function(x){ return x.name.toLowerCase() === n.toLowerCase(); })[0];
        return j && !j.photo_url && photos[j.name] ? '<a href="' + esc(photos[j.name].page) + '" target="_blank" rel="noopener">' + esc(j.name) + '</a>' : '';
      }).filter(Boolean);
      credits.innerHTML = liens.length ? 'Photos Wikipédia / Wikimedia Commons : ' + liens.join(', ') : '';
    }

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

    function titleFor(m){ return m.venue === 'Extérieur' ? (m.opponent + ' — ASSE') : ('ASSE — ' + m.opponent); }
    function scoreFor(m){
      if(m.score_asse == null || m.score_opp == null) return '';
      return m.venue === 'Extérieur' ? (m.score_opp + ' - ' + m.score_asse) : (m.score_asse + ' - ' + m.score_opp);
    }

    function renderList(notes){
      var mine = {}, agg = {};
      notes.forEach(function(n){
        if(user && n.voter === user.id) mine[n.player] = n.note;
        if(!agg[n.player]) agg[n.player] = {sum:0, count:0};
        agg[n.player].sum += n.note; agg[n.player].count++;
      });

      if(!effectif.length){
        list.innerHTML = '<p class="empty-hint">L’effectif n’a pas encore été renseigné : revenez bientôt pour noter les joueurs.</p>';
        mvpBox.hidden = true;
        return;
      }

      list.innerHTML = effectif.map(function(j){
        var mineNote = mine[j.name];
        var stat = agg[j.name];
        var scale = '';
        for(var n = 1; n <= 10; n++){
          scale += '<button type="button" class="' + (mineNote === n ? 'on' : '') + '" data-player="' + esc(j.name) + '" data-note="' + n + '">' + n + '</button>';
        }
        var avgTxt = stat ? ('Moyenne : ' + (stat.sum / stat.count).toFixed(1) + ' (' + stat.count + (stat.count > 1 ? ' votes)' : ' vote)')) : 'Pas encore noté';
        return '<div class="supp-note-row">' +
          '<div class="supp-note-id"><strong>' + esc(j.name) + '</strong><span>' + esc(POSTES_LABEL[j.position] || '') + '</span></div>' +
          '<div class="supp-note-scale">' + scale + '</div>' +
          '<span class="supp-note-avg">' + avgTxt + '</span>' +
          '</div>';
      }).join('');

      var ranked = Object.keys(agg).map(function(p){ return {player:p, avg: agg[p].sum / agg[p].count, count: agg[p].count}; })
        .sort(function(a,b){ return b.avg - a.avg; });
      if(ranked.length){
        mvpBox.hidden = false;
        document.getElementById('jdp-mvp-name').textContent = ranked[0].player;
        document.getElementById('jdp-mvp-note').textContent = 'Note moyenne ' + ranked[0].avg.toFixed(1) + ' sur ' + ranked[0].count + (ranked[0].count > 1 ? ' votes' : ' vote');
      } else {
        mvpBox.hidden = true;
      }
    }

    function loadNotes(){
      if(!currentMatch) return;
      sb.from('notes_joueurs').select('player,note,voter').eq('match_id', String(currentMatch.id)).then(function(res){
        if(res.error){ msg.textContent = 'Les notes ne sont pas encore activées : lance supabase-supporters.sql dans Supabase.'; return; }
        renderList(res.data);
      }).catch(function(){
        msg.textContent = 'Les notes sont indisponibles pour le moment.';
      });
    }

    list.addEventListener('click', function(e){
      var b = e.target.closest('button[data-player]');
      if(!b || !currentMatch) return;
      if(!user){ msg.textContent = 'Connecte-toi avec Google (⚙️) pour voter.'; return; }
      var player = b.getAttribute('data-player'), note = Number(b.getAttribute('data-note'));
      msg.textContent = '';
      sb.from('notes_joueurs').upsert({
        match_id: String(currentMatch.id), voter: user.id, player: player, note: note
      }, {onConflict:'match_id,voter,player'}).then(function(res){
        if(res.error){ msg.textContent = 'Vote impossible pour le moment.'; return; }
        loadNotes();
      }).catch(function(){ msg.textContent = 'Vote impossible pour le moment.'; });
    });

    function loadMatch(){
      sb.from('matches').select('*').not('score_asse', 'is', null).order('match_date', {ascending:false}).limit(1).then(function(res){
        if(res.error || !res.data.length){
          matchLabel.textContent = 'Aucun match joué pour le moment : revenez après la prochaine rencontre.';
          list.innerHTML = '';
          mvpBox.hidden = true;
          return;
        }
        currentMatch = res.data[0];
        matchLabel.textContent = titleFor(currentMatch) + ' · ' + scoreFor(currentMatch);
        loadEffectifPublic().then(loadNotes);
      }).catch(function(){
        matchLabel.textContent = 'Les données du match sont indisponibles pour le moment.';
      });
    }

    loadMatch();
    sb.channel('public:notes_joueurs').on('postgres_changes', {event:'*', schema:'public', table:'notes_joueurs'}, loadNotes).subscribe();
    document.addEventListener('visibilitychange', function(){ if(!document.hidden){ loadMatch(); } });
  })();
})();
