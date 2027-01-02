/* =====================================================================
   INTERFACE (3/3) : sport, corps, coach, réglages, démarrage
   ===================================================================== */
const heure = t => new Date(t).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
const kgTxt = v => nf(v, Math.abs(v % 1) > 1e-6 ? (Math.abs(v * 10 % 1) > 1e-6 ? 2 : 1) : 0);
/* « 4 × 8 à 57,5 kg » si toutes les séries sont identiques, sinon la liste « 10 × 65, 10 × 72,5 kg » */
function resumeSets(sets) {
  const a = (sets || []).filter(s => s.ok !== false); if (!a.length) return 'aucune série';
  if (a.every(s => s.kg === a[0].kg && s.reps === a[0].reps)) return a.length + ' × ' + a[0].reps + ' à ' + kgTxt(a[0].kg || 0) + ' kg';
  return a.map(s => s.reps + ' × ' + kgTxt(s.kg || 0)).join(', ') + ' kg';
}

/* ---------- Sport ---------- */
VIEWS.sport = () => seg('sport', [['seance', 'Séance'], ['programme', 'Programme'], ['historique', 'Historique']]) + ({ seance: vSeance, programme: vProgramme, historique: vHistorique }[UI.sport] || vSeance)();

function ficheSeance(w) {
  const r = resumeSeance(w);
  return '<div class="rows">' + (w.dur ? '<div class="kv"><span>Temps total</span><b class="num">' + w.dur + ' min</b></div>' : '')
    + (w.cardio ? '<div class="kv"><span>Cardio</span><b class="num">' + esc(w.cardio.type || 'Cardio') + ', ' + (w.cardio.min || 0) + ' min</b></div>' : '')
    + '<div class="kv"><span>Poids déplacés</span><b class="num">' + kgTxt(r.vol) + ' kg</b></div><div class="kv"><span>Exercices de musculation</span><b class="num">' + r.exos + '</b></div>'
    + '<div class="kv"><span>Séries</span><b class="num">' + r.series + '</b></div><div class="kv"><span>Répétitions</span><b class="num">' + r.reps + '</b></div></div>';
}
/* Les chiffres d'une séance en tuiles : le poids déplacé d'abord, en jaune. */
function tuilesSeance(w) {
  const r = resumeSeance(w), t = (v, u, l, fort) => '<div class="tuile' + (fort ? ' fort' : '') + '"><b class="num">' + v + (u ? '<small>' + u + '</small>' : '') + '</b><span>' + l + '</span></div>';
  return '<div class="tuiles">' + t(nf(Math.round(r.vol)), 'kg', 'déplacés', true) + t(r.series, '', r.series > 1 ? 'séries' : 'série') + t(nf(r.reps), '', r.reps > 1 ? 'répétitions' : 'répétition')
    + (w.dur ? t(w.dur, 'min', 'en tout') : '') + t(r.exos, '', r.exos > 1 ? 'exercices' : 'exercice') + (w.cardio ? t(w.cardio.min || 0, 'min', esc((w.cardio.type || 'Cardio').toLowerCase())) : '') + '</div>';
}
function vSeance() {
  const br = brouillon(); if (br) return vEnCours(br);
  const prog = S.program || DEFAUT.program(), done = seancesFaites(S.workouts), last = done[done.length - 1];
  if (!(prog.push || []).length && !(prog.pull || []).length) {
    return '<section class="sec" style="margin-top:16px"><div class="sec-h"><h2>Ton programme est vide</h2></div>' + vide('Ajoute tes exercices Push et Pull pour démarrer une séance.') + '<div class="acts">'
      + (aiImg() ? '<button class="btn" data-a="prog-import">Importer une capture d’écran</button>' : '') + '<button class="btn line" data-a="prog-modele">Partir d’un modèle</button><button class="btn line" data-a="sub" data-k="sport" data-v="programme">Créer à la main</button></div></section>';
  }
  const tj = typeOf(TODAY), suiv = tj !== 'repos' ? tj : last && last.type === 'push' ? 'pull' : 'push';
  let h = serieLigne('sport') + '<section class="sec" style="margin-top:16px"><div class="sec-h"><h2>Démarrer une séance</h2></div><div class="duel">';
  for (const t of [suiv, suiv === 'push' ? 'pull' : 'push']) {
    const l = done.filter(w => w.type === t).pop(), go = t === suiv;
    h += '<article class="combat' + (go ? ' go' : '') + '">' + (go ? '<span class="plate">La prochaine</span>' : '') + '<h3>' + TYPES_L[t] + '</h3><p class="combat-d">' + pl((prog[t] || []).length, 'exercice', 'exercices') + (l ? ', dernière fois le ' + fmtJ(l.date) : '') + '</p><button class="btn' + (go ? '' : ' line sm') + '" data-a="seance-go" data-t="' + t + '">Démarrer</button></article>';
  }
  h += '</div><p class="hint" style="max-width:62ch">Les charges et répétitions de ta dernière séance sont déjà remplies : tu valides chaque série, ou tu corriges ce qui change. Une charge modifiée se reporte sur les séries suivantes.</p></section>';
  if (last) h += '<section class="sec"><div class="sec-h"><h2>Dernière séance</h2><span class="sub">' + TYPES_L[last.type] + ', ' + fmtJ(last.date, { weekday: 'short', day: 'numeric', month: 'short' }) + '</span></div>' + tuilesSeance(last) + '</section>';
  return h;
}
ACTIONS['seance-go'] = el => {
  const t = el.dataset.t;
  if (!brouillon()) {
    const prog = S.program || DEFAUT.program(), id = newId();
    const ex = (prog[t] || []).map(e => ({ id: newId(), n: e.n, sets: (e.sets && e.sets.length ? e.sets : [{ kg: 0, reps: 10 }]).map(s => ({ kg: s.kg || 0, reps: s.reps || 0, ok: false })) }));
    if (!mutate('workouts/' + id, w => { Object.assign(w, { id, date: TODAY, type: t, done: false, t0: Date.now(), cardio: Object.assign({ type: 'Vélo', min: 20 }, prog.cardio, { ok: false }), ex }); }, { quiet: true })) return;
    if (typeOf(TODAY) !== t) mutate('days/' + TODAY, day => { day.type = t; }, { quiet: true });
  }
  UI.sport = 'seance'; go('sport');
};
function vEnCours(w) {
  const r = resumeSeance({ ex: w.ex.map(e => ({ sets: e.sets.filter(s => s.ok) })) }), c = w.cardio || {};
  let h = '<section class="sec" style="margin-top:16px"><div class="sec-h"><h2>Séance ' + TYPES_L[w.type] + '</h2><button class="btn sm" data-a="seance-fin">Terminer</button></div>';
  h += '<p class="sub num">Commencée à ' + heure(w.t0) + '. ' + pl(r.series, 'série validée', 'séries validées') + ', ' + kgTxt(r.vol) + ' kg déplacés. <button class="link" data-a="seance-abandon" style="padding:0 0 0 6px">Abandonner</button></p><div class="rows">';
  h += '<article class="exo"><header><h3>Cardio</h3></header><div class="setrow' + (c.ok ? ' ok' : '') + '" style="grid-template-columns:1.6fr 1fr auto 46px"><select class="nin" id="c-type" data-c="cardio" data-k="type" aria-label="Appareil de cardio">'
    + [...new Set(CARDIOS.concat(c.type ? [c.type] : []))].map(x => '<option' + (x === c.type ? ' selected' : '') + '>' + esc(x) + '</option>').join('') + '</select><input class="nin" id="c-min" inputmode="numeric" value="' + fv(c.min) + '" data-c="cardio" data-k="min" aria-label="Minutes de cardio"><span class="sub">min</span><button class="okb" data-a="cardio-ok" aria-pressed="' + !!c.ok + '" aria-label="Valider le cardio">' + ic('check') + '</button></div></article>';
  w.ex.forEach((e, ei) => {
    const d = dernierExo(S.workouts, e.n, w.type);
    h += '<article class="exo"><header>' + vignette(e.n) + '<h3>' + esc(e.n) + '</h3>' + (PHOTOS.ok && !PHOTOS.url(e.n) ? '<label class="ibtn filebtn" aria-label="Ajouter une photo de ' + esc(e.n) + '">' + ic('camera') + '<input type="file" accept="image/*" data-c="exo-photo-f" data-n="' + esc(e.n) + '"></label>' : '') + '<button class="ibtn" data-a="exo-menu" data-e="' + ei + '" aria-label="Modifier ' + esc(e.n) + '">' + ic('pencil') + '</button></header>';
    if (d) h += '<p class="sub num">Le ' + fmtJ(d.d) + ' : ' + esc(resumeSets(d.e.sets)) + '</p>';
    e.sets.forEach((s, si) => {
      h += '<div class="setrow' + (s.ok ? ' ok' : '') + '" style="grid-template-columns:22px 1fr auto 1fr auto 46px"><span class="sn">' + (si + 1) + '</span><input class="nin" id="s' + ei + '-' + si + '-r" inputmode="numeric" value="' + fv(s.reps) + '" data-c="set" data-e="' + ei + '" data-s="' + si + '" data-k="reps" aria-label="Répétitions, série ' + (si + 1) + '"><span class="sub">×</span>'
        + '<input class="nin" id="s' + ei + '-' + si + '-k" inputmode="decimal" value="' + fv(s.kg) + '" data-c="set" data-e="' + ei + '" data-s="' + si + '" data-k="kg" aria-label="Charge en kilos, série ' + (si + 1) + '"><span class="sub">kg</span><button class="okb" data-a="set-ok" data-e="' + ei + '" data-s="' + si + '" aria-pressed="' + !!s.ok + '" aria-label="Valider la série ' + (si + 1) + '">' + ic('check') + '</button></div>';
    });
    h += '<div class="exo-f"><button class="link" data-a="set-add" data-e="' + ei + '">Ajouter une série</button>' + (e.sets.length > 1 ? '<button class="link" data-a="set-del" data-e="' + ei + '">Retirer la dernière</button>' : '') + '</div></article>';
  });
  return h + '</div><div class="acts"><button class="btn line" data-a="exo-add">Ajouter un exercice</button></div><div class="acts"><button class="btn wide" data-a="seance-fin">Terminer la séance</button></div><p style="text-align:center;margin-top:6px"><button class="link" data-a="seance-abandon">Abandonner cette séance</button></p></section>';
}
function majSeance(fn, o) { const w = brouillon(); return w ? mutate('workouts/' + w.id, fn, o) : false; }
CHANGES.set = el => {
  const brut = num(el.value), k = el.dataset.k, ei = +el.dataset.e, si = +el.dataset.s, suivies = [];
  const v = brut == null || brut < 0 ? 0 : k === 'reps' ? Math.round(brut) : Math.min(brut, 999);
  majSeance(w => {
    const sets = w.ex[ei] && w.ex[ei].sets; if (!sets || !sets[si]) return;
    const avant = sets[si][k]; sets[si][k] = v;
    for (let j = si + 1; j < sets.length; j++) if (!sets[j].ok && sets[j][k] === avant) { sets[j][k] = v; suivies.push(j); }
  }, { quiet: true });
  for (const j of suivies) { const i = $('#s' + ei + '-' + j + '-' + (k === 'kg' ? 'k' : 'r')); if (i) i.value = fv(v); }
};
CHANGES.cardio = el => majSeance(w => { w.cardio = w.cardio || {}; w.cardio[el.dataset.k] = el.dataset.k === 'min' ? clamp(Math.round(num(el.value) || 0), 0, 300) : el.value; }, { quiet: true });
ACTIONS['set-ok'] = el => { let on = false; if (majSeance(w => { const s = w.ex[+el.dataset.e].sets[+el.dataset.s]; s.ok = !s.ok; on = s.ok; }) && on) { eclat(el, 'var(--yellow)'); lancerRepos(suiteTexte(brouillon(), +el.dataset.e)); } };
ACTIONS['cardio-ok'] = el => { let on = false; if (majSeance(w => { w.cardio = w.cardio || {}; w.cardio.ok = !w.cardio.ok; on = w.cardio.ok; }) && on) eclat(el, 'var(--yellow)'); };
ACTIONS['set-add'] = el => majSeance(w => { const e = w.ex[+el.dataset.e], l = e.sets[e.sets.length - 1] || { kg: 0, reps: 10 }; e.sets.push({ kg: l.kg, reps: l.reps, ok: false }); });
ACTIONS['set-del'] = el => majSeance(w => { const e = w.ex[+el.dataset.e]; if (e.sets.length > 1) e.sets.pop(); });
ACTIONS['seance-abandon'] = () => confirmer('Abandonner la séance ?', 'Les séries déjà validées ne seront pas gardées.', 'Abandonner', () => { const w = brouillon(); if (w) mutate('workouts/' + w.id, () => null); stopRepos(); });
ACTIONS['seance-fin'] = () => {
  const w = brouillon(); if (!w) return;
  if (!w.ex.some(e => e.sets.some(s => s.ok)) && !(w.cardio && w.cardio.ok)) return toast('Valide au moins une série ou le cardio avant de terminer.');
  openSheet('fin', { dur: clamp(Math.round((Date.now() - w.t0) / 60000), 1, 600), feel: null });
};
SHEETS.fin = s => {
  const w = brouillon(); if (!w) return { t: 'Séance', h: '' };
  const fait = { cardio: w.cardio && w.cardio.ok ? w.cardio : null, ex: w.ex.map(e => ({ sets: e.sets.filter(x => x.ok) })) };
  return { t: 'Terminer la séance ' + TYPES_L[w.type], h: ficheSeance(fait) + '<form data-f="fin" id="f-fin">' + fld('dur', 'Durée (min)', s.dur, { mode: 'numeric' })
    + '<div class="f"><span class="flabel">Ressenti <small class="sub">de 1 (très dur) à 5 (très facile)</small></span><div class="dots">' + [1, 2, 3, 4, 5].map(n => '<button type="button" data-a="fin-feel" data-n="' + n + '" aria-pressed="' + (s.feel === n) + '">' + n + '</button>').join('') + '</div></div>'
    + '<div class="f"><label for="note">Note (facultatif)</label><textarea class="in" id="note" name="note" data-i="fin-note">' + esc(s.note || '') + '</textarea></div></form>', f: '<button class="btn" form="f-fin">Enregistrer la séance</button>' };
};
INPUTS['fin-note'] = el => { SHEET.note = el.value; };
ACTIONS['fin-feel'] = el => { const f = $('#dur'); if (f) SHEET.dur = f.value; SHEET.feel = SHEET.feel === +el.dataset.n ? null : +el.dataset.n; renderSheet(); };
FORMS.fin = f => {
  const w = brouillon(); if (!w) return closeSheet();
  const dur = clamp(Math.round(num(f.dur.value) || 0), 1, 600), note = f.note.value.trim().slice(0, 400), feel = SHEET.feel;
  closeSheet(true);
  mutate('workouts/' + w.id, x => {
    x.ex = x.ex.map(e => ({ id: e.id, n: e.n, sets: e.sets.filter(s => s.ok && s.reps > 0).map(s => ({ kg: s.kg || 0, reps: s.reps })) })).filter(e => e.sets.length);
    if (x.cardio && x.cardio.ok) x.cardio = { type: x.cardio.type, min: x.cardio.min }; else delete x.cardio;
    x.done = true; x.dur = dur; x.t1 = Date.now(); if (feel) x.feel = feel; if (note) x.note = note;
  }, { quiet: true });
  const faits = (S.workouts[w.id] || {}).ex || [];
  mutate('program', p => { for (const e of faits) { const pe = (p[w.type] || []).find(x => norm(x.n) === norm(e.n)); if (pe) pe.sets = e.sets.map(s => ({ kg: s.kg, reps: s.reps })); } }, { quiet: true });
  stopRepos(); UI.sport = 'historique'; UI.top = true; render();
  openSheet('victoire', { id: w.id });
};
/* Fin de séance : une scène, avec l'avatar du rang sur sa carte, les chiffres en tuiles et où en est la semaine. */
SHEETS.victoire = s => {
  const w = S.workouts[s.id]; if (!w) return { t: 'Séance enregistrée', h: '', f: '<button class="btn" data-a="close">Continuer</button>' };
  const sem = RANG && RANG.semaine, a = RANG ? AVATARS.pour(RANG.idx) : -1, reste = sem ? Math.max(0, sem.n - sem.s) : 0;
  const xps = sem ? '+' + Math.round(XP.seances / sem.n) + ' XP. ' : '';
  const mot = !sem ? 'Séance enregistrée dans ton historique.' : reste ? xps + 'Séance ' + sem.s + ' sur ' + sem.n + ' cette semaine. Encore ' + pl(reste, 'séance', 'séances') + ' pour valider la semaine.' : sem.s > sem.n ? 'Semaine déjà validée : cette séance, c’est du bonus.' : xps + 'Semaine validée : ' + sem.s + ' séances sur ' + sem.n + '. Ta série de sport tient.';
  return { t: 'Séance enregistrée', h: '<div class="vic' + (RANG ? ' r-' + RANG.lettre : '') + '"><p class="vic-k">Séance ' + TYPES_L[w.type] + '</p><p class="vic-t">Terminée !</p>'
    + (a >= 0 ? '<p class="lvl-a"><img src="' + AVATARS.url(a) + '" alt="Ton avatar"></p>' : '') + tuilesSeance(w) + '<p class="vic-p num">' + mot + '</p></div>',
    f: '<button class="btn" data-a="close">Continuer</button>' };
};

/* Minuteur de repos entre deux séries.
   Le décompte suit l'heure : il reste juste si l'appli a été mise de côté un moment, et il se termine même sur une autre rubrique.
   À la fin, le téléphone prévient : il vibre si l'appli est à l'écran, et une notification part si l'appli est installée et les notifications autorisées.
   La notification part du service worker (sw.js), qui compte de son côté et continue quand l'appli passe à l'arrière-plan ; l'appli lui
   redit l'heure de fin toutes les 20 s, ce qui le garde éveillé. L'écran reste allumé pendant le repos : un téléphone endormi ne compte plus. */
let repos = null;
const REPOS = {
  verrou: null, dite: null,
  possible() { return AUTONOME && 'serviceWorker' in navigator && 'Notification' in window; },
  /* Il faut aussi que le service worker tienne déjà la page : sans lui, personne pour annoncer, et il ne reste que la vibration. */
  notif() { return this.possible() && Notification.permission === 'granted' && !!navigator.serviceWorker.controller && !!S.profile && S.profile.reposNotif !== false; },
  dire(m) { try { const sw = navigator.serviceWorker.controller; if (sw) sw.postMessage({ pause: m }); } catch (e) { /* service worker indisponible : le décompte continue dans l'appli */ } },
  armer() { if (!repos || !this.notif()) return; repos.arme = Date.now(); this.dire({ id: repos.id, fin: repos.fin, titre: 'Repos terminé', texte: repos.suite }); },
  /* L'annonce de fin n'a plus lieu d'être dès qu'on est revenu dans l'appli : elle est retirée du téléphone. */
  ranger() { if (!this.dite) return; const id = this.dite; this.dite = null; this.dire({ id, stop: true }); },
  async veiller() {
    if (!repos || this.verrou || document.hidden || !navigator.wakeLock) return;
    try {
      const v = await navigator.wakeLock.request('screen');
      if (!repos || this.verrou) { v.release().catch(() => {}); return; }
      this.verrou = v; v.addEventListener('release', () => { if (this.verrou === v) this.verrou = null; });
    } catch (e) { /* refusé (économie d'énergie, par exemple) : le décompte continue */ }
  },
  relacher() { const v = this.verrou; this.verrou = null; if (v) v.release().catch(() => {}); },
};
/* « Développé couché, série 3 sur 4 : 10 × 40 kg » : ce que dit la notification de fin de repos. */
function suiteTexte(w, ei) {
  const s = suiteSeance(w, ei); if (!s) return 'Toutes tes séries sont validées : tu peux terminer ta séance.';
  const quoi = s.reps > 0 ? (s.kg > 0 ? s.reps + ' × ' + kgTxt(s.kg) + ' kg' : pl(s.reps, 'répétition', 'répétitions')) : '';
  return (s.autre ? 'Exercice suivant : ' : '') + s.n + ', série ' + (s.si + 1) + ' sur ' + s.total + (quoi ? ' : ' + quoi : '');
}
function lancerRepos(suite) {
  const s = S.profile.repos == null ? 90 : S.profile.repos; if (!s) return;
  const avant = repos; if (avant) clearInterval(avant.t);
  REPOS.ranger();
  repos = { id: newId(), fin: Date.now() + s * 1000, t: setInterval(ticRepos, 500), suite: suite || '', arme: 0 };
  REPOS.armer(); if (avant && avant.arme && !repos.arme) REPOS.dire({ id: avant.id, stop: true });          // le repos d'avant, remplacé, ne doit plus rien annoncer
  REPOS.veiller(); renderRest();
}
function arreterRepos() { if (repos) clearInterval(repos.t); repos = null; REPOS.relacher(); }
/* Repos passé, séance terminée ou abandonnée : plus rien à annoncer. */
function stopRepos() { const r = repos; arreterRepos(); if (r && r.arme) REPOS.dire({ id: r.id, stop: true }); REPOS.ranger(); renderRest(); }
function finRepos() {
  const r = repos, tard = Date.now() - r.fin > 5000;                  // l'appli dormait : le moment est passé
  arreterRepos(); toast('Repos terminé');
  // la vibration ne dépend ni du mode silencieux des notifications ni de leur autorisation ; elle n'a d'effet que si l'appli est à l'écran
  if (!tard && !document.hidden) { try { if (navigator.vibrate) navigator.vibrate([220, 110, 220, 110, 420]); } catch (e) { /* pas de vibreur */ } }
  if (r.arme) {
    // le service worker a sans doute déjà annoncé la fin ; l'appli le lui redit au cas où il aurait été relancé entre-temps (il n'annonce qu'une fois)
    if (!tard) { REPOS.dire({ id: r.id, fin: r.fin, titre: 'Repos terminé', texte: r.suite }); REPOS.dite = r.id; }
    else if (!document.hidden) REPOS.dire({ id: r.id, stop: true });   // l'appli vient d'être rouverte : inutile de sonner, et l'annonce partie entre-temps est retirée
    else REPOS.dite = r.id;
  }
  renderRest();
}
function ticRepos() {
  if (!repos) return;
  if (Date.now() >= repos.fin) return finRepos();
  if (repos.arme && Date.now() - repos.arme >= 20000) REPOS.armer();
  renderRest();
}
function renderRest() {
  const el = $('#rest');
  if (!repos || UI.tab !== 'sport') { if (el.firstChild) el.textContent = ''; return; }
  const r = Math.max(0, Math.ceil((repos.fin - Date.now()) / 1000));
  if (!el.firstChild) el.innerHTML = '<div class="restbar" role="timer" aria-label="Minuteur de repos"><b></b><span>de repos</span><button data-a="repos-plus">+ 30 s</button><button data-a="repos-stop">Passer</button></div>';
  $('b', el).textContent = Math.floor(r / 60) + ':' + String(r % 60).padStart(2, '0');
}
ACTIONS['repos-plus'] = () => { if (repos) { repos.fin += 30000; REPOS.armer(); renderRest(); } };
ACTIONS['repos-stop'] = () => stopRepos();
/* Réglages : ce que fait le téléphone à la fin du repos. La case n'apparaît que là où une notification est possible. */
function reglagesRepos(p) {
  if (!REPOS.possible()) return '<p class="hint" id="r-repos-t" style="max-width:62ch">À la fin du décompte, l’appli l’annonce à l’écran. Pour une notification sur le téléphone, il faut l’appli installée.</p>';
  const perm = Notification.permission, on = perm === 'granted' && p.reposNotif !== false;
  return '<label class="check"><input type="checkbox" id="r-reposnotif" data-c="repos-notif"' + (on ? ' checked' : '') + (perm === 'denied' ? ' disabled' : '') + '><span>Notification à la fin du repos</span></label>'
    + '<p class="hint" id="r-repos-t" style="max-width:62ch">' + (perm === 'denied' ? 'Les notifications de Rang S sont bloquées sur ce téléphone. Autorise-les dans les réglages du téléphone (Applications, Rang S, Notifications), puis reviens ici.'
      : on ? 'À la fin du décompte, ton téléphone te prévient et t’indique la série suivante. L’écran reste allumé pendant le repos. Si tu verrouilles le téléphone ou passes sur une autre appli, la notification peut arriver en retard.'
      : perm === 'granted' ? 'Sans notification, le téléphone vibre seulement, à la fin du décompte, quand l’appli est à l’écran.'
      : 'Coche la case pour être prévenu à la fin du décompte : ton téléphone te demandera d’autoriser les notifications.') + '</p>';
}
CHANGES.theme = el => { THEME.choisir(el.value); scheduleRender(); };
CHANGES['repos-notif'] = async el => {
  const veut = el.checked; let perm = Notification.permission;
  if (veut && perm === 'default') { try { perm = await Notification.requestPermission(); } catch (e) { perm = 'default'; } }
  mutate('profile', p => { if (!veut) p.reposNotif = false; else if (perm === 'granted') delete p.reposNotif; }, { quiet: true });
  if (SHEET && SHEET.name === 'reglages') renderSheet();
};

/* ---------- Photos d'exercice ----------
   Une photo par exercice, choisie par la personne (appareil photo ou galerie) pour reconnaître la machine et le mouvement.
   Elle est rangée dans le navigateur de cet appareil (IndexedDB) : jamais envoyée, ni dans la sauvegarde, ni dans le dépôt.
   La clé est le nom de l'exercice. Si ce stockage n'est pas disponible, la fonction ne s'affiche pas. */
const PHOTOS = {
  ok: false, db: null, urls: {},
  ouvrir() {
    return new Promise(fin => {
      try {
        const r = indexedDB.open('rang-s', 1);
        r.onupgradeneeded = () => { r.result.createObjectStore('photos'); };
        r.onsuccess = () => { PHOTOS.db = r.result; PHOTOS.ok = true; fin(true); };
        r.onerror = r.onblocked = () => fin(false);
      } catch (e) { fin(false); }
    });
  },
  depot(mode) { return PHOTOS.db.transaction('photos', mode).objectStore('photos'); },
  async charger() {
    if (!(await PHOTOS.ouvrir())) return 0;
    return new Promise(fin => {
      let n = 0;
      try {
        const c = PHOTOS.depot('readonly').openCursor();
        c.onsuccess = () => { const k = c.result; if (!k) return fin(n); if (k.value instanceof Blob) { PHOTOS.urls[k.key] = URL.createObjectURL(k.value); n++; } k.continue(); };
        c.onerror = () => fin(n);
      } catch (e) { fin(n); }
    });
  },
  url(nom) { return PHOTOS.urls[norm(nom)] || ''; },
  lire(cle) { return new Promise(fin => { try { const q = PHOTOS.depot('readonly').get(cle); q.onsuccess = () => fin(q.result instanceof Blob ? q.result : null); q.onerror = () => fin(null); } catch (e) { fin(null); } }); },
  ecrire(cle, blob) { return new Promise(fin => { try { const d = PHOTOS.depot('readwrite'), q = blob ? d.put(blob, cle) : d.delete(cle); q.onsuccess = () => fin(true); q.onerror = () => fin(false); } catch (e) { fin(false); } }); },
  lacher(cle) { if (PHOTOS.urls[cle]) { try { URL.revokeObjectURL(PHOTOS.urls[cle]); } catch (e) { /* rien */ } delete PHOTOS.urls[cle]; } },
  async mettre(nom, blob) { const k = norm(nom); if (!PHOTOS.ok || !k || !(await PHOTOS.ecrire(k, blob))) return false; PHOTOS.lacher(k); PHOTOS.urls[k] = URL.createObjectURL(blob); return true; },
  async oter(nom) { const k = norm(nom); if (!PHOTOS.ok || !(await PHOTOS.ecrire(k, null))) return false; PHOTOS.lacher(k); return true; },
  /* L'exercice change de nom dans le programme : sa photo le suit, sauf si le nouveau nom en a déjà une. */
  async renommer(ancien, neuf) {
    const a = norm(ancien), b = norm(neuf); if (!PHOTOS.ok || !b || a === b || !PHOTOS.urls[a] || PHOTOS.urls[b]) return false;
    const blob = await PHOTOS.lire(a); if (!blob || !(await PHOTOS.ecrire(b, blob))) return false;
    await PHOTOS.ecrire(a, null); PHOTOS.lacher(a); PHOTOS.urls[b] = URL.createObjectURL(blob); return true;
  },
};
/* Vignette d'un exercice qui a une photo : bouton qui l'ouvre en grand, ou simple image dans une ligne déjà cliquable. */
function vignette(nom, fixe) {
  const u = PHOTOS.url(nom); if (!u) return '';
  return fixe ? '<span class="exo-ph"><img src="' + u + '" alt=""></span>' : '<button class="exo-ph" data-a="exo-photo" data-n="' + esc(nom) + '" aria-label="Voir la photo de ' + esc(nom) + '"><img src="' + u + '" alt=""></button>';
}
function boutonPhoto(nom, texte) { return '<label class="btn line sm filebtn">' + ic('camera', 's') + texte + '<input type="file" accept="image/*" data-c="exo-photo-f" data-n="' + esc(nom) + '"></label>'; }
ACTIONS['exo-photo'] = el => openSheet('photo', { n: el.dataset.n });
SHEETS.photo = s => {
  const u = PHOTOS.url(s.n);
  return { t: s.n, h: (u ? '<img class="photo grande" src="' + u + '" alt="Photo de l’exercice ' + esc(s.n) + '">' : '<p class="empty">Pas encore de photo pour cet exercice.</p>') + '<p class="hint">Cette photo reste sur cet appareil : elle n’est ni envoyée, ni comprise dans la sauvegarde.</p>',
    f: boutonPhoto(s.n, u ? 'Changer' : 'Ajouter une photo') + (u ? '<button class="btn quiet sm" data-a="exo-photo-suppr" data-n="' + esc(s.n) + '">Retirer</button>' : '') };
};
CHANGES['exo-photo-f'] = async el => {
  const f = el.files && el.files[0], nom = el.dataset.n; el.value = ''; if (!f || !nom) return;
  let img; try { img = await reduire(f, 1000); } catch (e) { return toast('Cette image n’est pas lisible. Essaie une autre photo.'); }
  if (!(await PHOTOS.mettre(nom, img))) return toast('La photo n’a pas pu être enregistrée sur cet appareil.');
  toast('Photo enregistrée'); if (SHEET) renderSheet(); scheduleRender();
};
ACTIONS['exo-photo-suppr'] = el => { const nom = el.dataset.n; confirmer('Retirer la photo ?', 'Elle sera effacée de cet appareil.', 'Retirer', async () => { await PHOTOS.oter(nom); toast('Photo retirée'); scheduleRender(); }); };

/* ---------- Avatars de rang ----------
   Un avatar par rang, de E à S : celui du rang atteint s'affiche dans la case du jour, et il change quand le rang monte.
   Les images sont celles de la personne. Elles sont rangées avec les photos d'exercice, dans le navigateur de cet appareil :
   jamais envoyées, ni dans la sauvegarde, ni dans le dépôt. Une planche qui réunit les six dessins est découpée d'un coup
   (lirePlanche), dans l'ordre de lecture ; chaque rang peut aussi recevoir sa propre image. */
const AVATARS = {
  cle: i => '\u0001avatar/' + i,                                       // une clé qu'aucun nom d'exercice ne peut prendre
  url: i => PHOTOS.urls[AVATARS.cle(i)] || '',
  nb: () => RANGS.reduce((a, x, i) => a + (AVATARS.url(i) ? 1 : 0), 0),
  /* L'avatar à montrer à un rang donné : le sien, sinon celui du rang le plus proche en dessous. */
  pour(idx) { for (let i = Math.min(idx, RANGS.length - 1); i >= 0; i--) if (AVATARS.url(i)) return i; return -1; },
  mettre: (i, blob) => PHOTOS.mettre(AVATARS.cle(i), blob),
  oter: i => PHOTOS.oter(AVATARS.cle(i)),
  async echanger(i, j) {
    const a = await PHOTOS.lire(AVATARS.cle(i)), b = await PHOTOS.lire(AVATARS.cle(j));
    const un = b ? await AVATARS.mettre(i, b) : await AVATARS.oter(i), deux = a ? await AVATARS.mettre(j, a) : await AVATARS.oter(j);
    return !!(un && deux);
  },
};
async function ouvrirImage(blob) { try { return await createImageBitmap(blob, { imageOrientation: 'from-image' }); } catch (e) { try { return await createImageBitmap(blob); } catch (e2) { throw { code: 'image_rejected' }; } } }
/* Découpe une image en n avatars de même cadre, détourés. La lecture se fait sur une copie réduite. La découpe et le détourage se font
   dans l'image d'origine, point pour point : un trait fin adouci par un changement de taille ne fermerait plus son contour. L'image
   n'est réduite qu'ensuite, une fois le personnage séparé de son fond. */
async function cadrerAvatars(fichier, n) {
  const bmp = await ouvrirImage(fichier), W = bmp.width, H = bmp.height;
  try {
    const k = Math.min(1, 900 / Math.max(W, H)), w = Math.max(1, Math.round(W * k)), h = Math.max(1, Math.round(H * k));
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    const cx = cv.getContext('2d', { willReadFrequently: true }); cx.fillStyle = '#fff'; cx.fillRect(0, 0, w, h); cx.drawImage(bmp, 0, 0, w, h);
    const P = lirePlanche(cx.getImageData(0, 0, w, h).data, w, h, n), kx = W / w, ky = H / h;
    if (!P || P.cadre.h * ky < 96) throw { code: 'petite' };
    // cadre de travail : à la taille de l'image d'origine (1400 px de haut au plus, pour les très grandes images)
    const q = Math.min(1, 1400 / (P.cadre.h * ky)), tw = Math.max(1, Math.round(P.cadre.w * kx * q)), th = Math.max(1, Math.round(P.cadre.h * ky * q));
    const f = Math.min(1, 720 / th), ow = Math.max(1, Math.round(tw * f)), oh = Math.max(1, Math.round(th * f)), out = [];
    out.teintes = [];                                                   // la teinte de chaque avatar détouré (null sans aura nette, ou sans détourage)
    for (const c of P.cases) {
      const o = document.createElement('canvas'); o.width = tw; o.height = th;
      const ox = o.getContext('2d', { willReadFrequently: true }); ox.fillStyle = 'rgb(' + P.fond.join(',') + ')'; ox.fillRect(0, 0, tw, th); ox.imageSmoothingQuality = 'high';
      const sx = Math.round(c.x0 * kx), sy = Math.round(c.y0 * ky), sw = Math.round(c.x1 * kx) - sx, sh = Math.round(c.y1 * ky) - sy;
      ox.drawImage(bmp, sx, sy, sw, sh, Math.round(c.dx * kx * q), Math.round(c.dy * ky * q), q === 1 ? sw : sw * q, q === 1 ? sh : sh * q);
      // le personnage est détouré pour tenir dans n'importe quel décor ; si le dessin ne s'y prête pas, l'image est fondue vers ses bords
      const im = ox.getImageData(0, 0, tw, th), det = P.uni ? detourer(im.data, tw, th, P.fond) : null;
      out.teintes.push(det ? teinteAvatar(det, tw, th) : null);
      im.data.set(det || fondreBords(im.data, tw, th)); ox.putImageData(im, 0, 0);
      let fin = o;
      if (f < 1) { fin = document.createElement('canvas'); fin.width = ow; fin.height = oh; const fx = fin.getContext('2d'); fx.imageSmoothingQuality = 'high'; fx.drawImage(o, 0, 0, ow, oh); }
      out.push(await new Promise((ok, ko) => fin.toBlob(b => (b ? ok(b) : ko({ code: 'image_rejected' })), 'image/webp', 0.92)));          // WebP garde la transparence ; un navigateur qui ne sait pas l'écrire rend un PNG
    }
    return out;
  } finally { if (bmp.close) bmp.close(); }
}
/* L'image réunit-elle un dessin par rang, bien séparés sur un fond uni ? Sert quand on choisit une planche là où une seule image est attendue. */
async function estPlanche(fichier) {
  let bmp; try { bmp = await ouvrirImage(fichier); } catch (e) { return false; }
  try {
    const k = Math.min(1, 900 / Math.max(bmp.width, bmp.height)), w = Math.max(1, Math.round(bmp.width * k)), h = Math.max(1, Math.round(bmp.height * k));
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    const cx = cv.getContext('2d', { willReadFrequently: true }); cx.fillStyle = '#fff'; cx.fillRect(0, 0, w, h); cx.drawImage(bmp, 0, 0, w, h);
    const P = lirePlanche(cx.getImageData(0, 0, w, h).data, w, h, RANGS.length);
    return !!(P && P.net);
  } catch (e) { return false; } finally { if (bmp.close) bmp.close(); }
}
const avatarErreur = e => toast(e && e.code === 'petite' ? 'Cette image est trop petite. Essaie un fichier plus grand.' : 'Cette image n’est pas lisible. Essaie un autre fichier.');
ACTIONS.avatars = el => openSheet('avatars', { de: (el && el.dataset && el.dataset.de) || (SHEET && SHEET.de) || '' });
SHEETS.avatars = s => {
  const n = AVATARS.nb();
  const planche = txt => '<label class="btn filebtn">' + ic('image', 's') + txt + '<input type="file" accept="image/*" data-c="avatars-planche"></label>';
  const h = '<p style="margin-top:10px;max-width:62ch">Un avatar par rang, de E à S. Celui de ton rang s’affiche sur l’accueil, et il change quand tu montes.</p>'
    + (n ? '' : '<div class="ava-depart">' + planche('Choisir ma planche de 6 avatars') + '<p class="hint">Une seule image qui réunit tes six avatars : l’appli la découpe et remplit les six rangs d’un coup.</p></div><p class="ava-ou">Ou une image à la fois, en touchant un rang :</p>')
    + '<div class="ava-grille">' + RANGS.map((x, i) => { const u = AVATARS.url(i); return '<button class="ava-c r-' + x[0] + (u ? '' : ' vide') + '" data-a="avatar" data-i="' + i + '" aria-label="Avatar du rang ' + x[0] + (u ? '' : ', pas encore d’image') + '"><span>' + (u ? '<img src="' + u + '" alt="">' : ic('plus')) + '</span><b>Rang ' + x[0] + '</b></button>'; }).join('') + '</div>'
    + '<label class="check"><input type="checkbox" id="ava-mot" data-c="avatar-mot"' + (S.profile.avatarMot === false ? '' : ' checked') + '><span>Mon avatar me dit un mot chaque jour</span></label>'
    + '<p class="hint" style="max-width:62ch">Une planche est une seule image qui réunit les six avatars, sur un fond uni et clair. L’appli la découpe, détoure chaque personnage et les range dans l’ordre de lecture, de gauche à droite puis ligne après ligne : le premier va au rang E, le dernier au rang S. Si deux avatars voisins portent chacun la couleur du rang de l’autre (un bleu au rang rouge, un rouge au rang bleu), l’appli les échange. Touche un rang pour choisir, changer ou déplacer son image.</p>'
    + '<p class="hint" style="max-width:62ch">Tes images restent sur cet appareil : elles ne sont ni envoyées, ni comprises dans la sauvegarde.</p>';
  return { t: 'Avatars de rang', back: s.de === 'rang' ? 'rang' : 'reglages', h,
    f: n ? planche('Autre planche') + '<button class="btn quiet" data-a="avatars-vider">Tout retirer</button>' : '' };
};
/* Une planche : découpée, détourée, rangée dans l'ordre de lecture. Deux voisins qui portent chacun la couleur du rang de l'autre sont échangés. */
function importerPlanche(f, de) {
  const ranger = async () => {
    toast('Découpe de la planche…'); await new Promise(r => setTimeout(r, 60));          // le temps d'afficher le message : découper et détourer occupe le téléphone quelques secondes
    let imgs; try { imgs = await cadrerAvatars(f, RANGS.length); } catch (e) { openSheet('avatars', { de }); return avatarErreur(e); }
    const ordre = imgs.slice(), paires = accordRangs(imgs.teintes);
    for (const [i, j] of paires) { const x = ordre[i]; ordre[i] = ordre[j]; ordre[j] = x; }
    let n = 0; for (let i = 0; i < ordre.length; i++) if (await AVATARS.mettre(i, ordre[i])) n++;
    toast(n !== RANGS.length ? 'Les avatars n’ont pas pu être enregistrés sur cet appareil.'
      : paires.length ? 'Six avatars rangés. ' + paires.map(p => RANGS[p[0]][0] + ' et ' + RANGS[p[1]][0]).join(', ') + ' échangés, chacun à la couleur de son rang' : 'Six avatars rangés, du rang E au rang S');
    openSheet('avatars', { de }); scheduleRender();
  };
  if (AVATARS.nb()) confirmer('Remplacer tes avatars ?', 'Les images déjà rangées seront remplacées par celles de la planche.', 'Remplacer', ranger); else ranger();
}
CHANGES['avatars-planche'] = el => { const f = el.files && el.files[0], de = SHEET && SHEET.de; el.value = ''; if (f) importerPlanche(f, de); };
ACTIONS['avatars-vider'] = () => { const de = SHEET && SHEET.de; confirmer('Retirer tous les avatars ?', 'Les images seront effacées de cet appareil.', 'Tout retirer', async () => { for (let i = 0; i < RANGS.length; i++) await AVATARS.oter(i); toast('Avatars retirés'); openSheet('avatars', { de }); scheduleRender(); }); };
ACTIONS.avatar = el => openSheet('avatar', { i: +el.dataset.i, de: (SHEET && SHEET.de) || '' });
SHEETS.avatar = s => {
  const i = clamp(s.i | 0, 0, RANGS.length - 1), L = RANGS[i][0], u = AVATARS.url(i), repli = AVATARS.pour(i);
  const voisin = j => (j >= 0 && j < RANGS.length && (u || AVATARS.url(j)) ? '<button class="btn line sm" data-a="avatar-echange" data-i="' + i + '" data-j="' + j + '">' + ic('arrow-left-right', 's') + 'Échanger avec le rang ' + RANGS[j][0] + '</button>' : '');
  const h = (u ? '<p class="ava-grand r-' + L + '"><img src="' + u + '" alt="Avatar du rang ' + L + '"></p>' : '<p class="empty">Pas encore d’image pour le rang ' + L + '.' + (repli >= 0 ? ' En attendant, c’est celle du rang ' + RANGS[repli][0] + ' qui s’affiche.' : '') + '</p>'
      + '<p class="hint" style="text-align:center;max-width:44ch;margin-inline:auto">Tu peux choisir ici une image de ce seul avatar, ou ta planche de six : l’appli la reconnaît, la découpe et remplit tous les rangs.</p>')
    + (voisin(i - 1) || voisin(i + 1) ? '<div class="acts" style="justify-content:center">' + voisin(i - 1) + voisin(i + 1) + '</div>' : '');
  return { t: 'Avatar du rang ' + L, back: 'avatars', h,
    f: '<label class="btn filebtn">' + ic('image', 's') + (u ? 'Changer l’image' : 'Choisir une image') + '<input type="file" accept="image/*" data-c="avatar-f" data-i="' + i + '"></label>' + (u ? '<button class="btn quiet" data-a="avatar-suppr" data-i="' + i + '">Retirer</button>' : '') };
};
CHANGES['avatar-mot'] = el => { mutate('profile', p => { if (el.checked) delete p.avatarMot; else p.avatarMot = false; }); };
CHANGES['avatar-f'] = async el => {
  const f = el.files && el.files[0], i = +el.dataset.i, de = SHEET && SHEET.de; el.value = ''; if (!f) return;
  if (await estPlanche(f)) return importerPlanche(f, de);                 // une planche de six choisie pour un seul rang : on remplit les six
  toast('Détourage de l’image…'); await new Promise(r => setTimeout(r, 60));
  let img; try { img = (await cadrerAvatars(f, 1))[0]; } catch (e) { return avatarErreur(e); }
  if (!(await AVATARS.mettre(i, img))) return toast('L’image n’a pas pu être enregistrée sur cet appareil.');
  toast('Avatar du rang ' + RANGS[i][0] + ' enregistré'); if (SHEET) renderSheet(); scheduleRender();
};
ACTIONS['avatar-suppr'] = el => { const i = +el.dataset.i, de = SHEET && SHEET.de; confirmer('Retirer cet avatar ?', 'L’image du rang ' + RANGS[i][0] + ' sera effacée de cet appareil.', 'Retirer', async () => { await AVATARS.oter(i); toast('Avatar retiré'); openSheet('avatars', { de }); scheduleRender(); }); };
/* L'image passe au rang voisin, et la feuille la suit : on peut la déplacer de proche en proche. */
ACTIONS['avatar-echange'] = async el => {
  const i = +el.dataset.i, j = +el.dataset.j, de = SHEET && SHEET.de;
  if (!(await AVATARS.echanger(i, j))) return toast('L’échange n’a pas pu être enregistré sur cet appareil.');
  toast('Rangs ' + RANGS[Math.min(i, j)][0] + ' et ' + RANGS[Math.max(i, j)][0] + ' échangés'); openSheet('avatar', { i: j, de }); scheduleRender();
};

/* Exercice : dans la séance en cours (ctx « seance ») ou dans le programme (ctx « prog ») */
ACTIONS['exo-add'] = () => openSheet('exo', { ctx: 'seance' });
ACTIONS['exo-menu'] = el => openSheet('exo', { ctx: 'seance', e: +el.dataset.e });
ACTIONS['prog-add'] = el => openSheet('exo', { ctx: 'prog', type: el.dataset.t });
ACTIONS['prog-exo'] = el => openSheet('exo', { ctx: 'prog', type: el.dataset.t, e: +el.dataset.e });
SHEETS.exo = s => {
  const neuf = s.e == null;
  if (s.nom == null) {
    if (neuf) { s.nom = ''; s.sets = [{ kg: 0, reps: 10 }, { kg: 0, reps: 10 }, { kg: 0, reps: 10 }]; }
    else if (s.ctx === 'seance') { s.nom = brouillon().ex[s.e].n; s.sets = null; }
    else { const e = S.program[s.type][s.e]; s.nom = e.n; s.sets = clone(e.sets && e.sets.length ? e.sets : [{ kg: 0, reps: 10 }]); }
    s.nom0 = s.nom;                                             // nom enregistré : c'est lui qui porte la photo
  }
  let h = '<form data-f="exo" id="f-exo">' + fld('exo-n', 'Exercice', s.nom, { list: 'exos', ph: 'Presse pour les pectoraux', i: 'exo-n' }) + '<datalist id="exos">' + EXERCICES.map(x => '<option value="' + esc(x) + '">').join('') + '</datalist>';
  if (s.ctx === 'prog') {
    h += '<span class="flabel">Séries prévues</span>' + s.sets.map((x, i) => '<div class="setrow" style="grid-template-columns:22px 1fr auto 1fr auto"><span class="sn">' + (i + 1) + '</span><input class="nin" id="ps' + i + '-r" inputmode="numeric" value="' + fv(x.reps) + '" data-c="pset" data-s="' + i + '" data-k="reps" aria-label="Répétitions, série ' + (i + 1) + '"><span class="sub">×</span><input class="nin" id="ps' + i + '-k" inputmode="decimal" value="' + fv(x.kg) + '" data-c="pset" data-s="' + i + '" data-k="kg" aria-label="Charge en kilos, série ' + (i + 1) + '"><span class="sub">kg</span></div>').join('')
      + '<div class="exo-f"><button type="button" class="link" data-a="pset-add">Ajouter une série</button>' + (s.sets.length > 1 ? '<button type="button" class="link" data-a="pset-del">Retirer la dernière</button>' : '') + '</div>';
  }
  h += '</form>';
  if (!neuf && PHOTOS.ok) {
    const u = PHOTOS.url(s.nom0);
    h += '<div class="f"><span class="flabel">Photo de l’exercice</span>' + (u ? '<img class="photo" src="' + u + '" alt="Photo de l’exercice">' : '') + '<div class="acts" style="margin:8px 0 0">' + boutonPhoto(s.nom0, u ? 'Changer la photo' : 'Ajouter une photo') + (u ? '<button type="button" class="btn quiet sm" data-a="exo-photo-suppr" data-n="' + esc(s.nom0) + '">Retirer la photo</button>' : '') + '</div><span class="hint">Prends la machine en photo, ou choisis une image de ta galerie. Elle reste sur cet appareil.</span></div>';
  }
  if (!neuf) {
    const seance = s.ctx === 'seance';
    h += '<div class="f"><span class="flabel">' + (seance ? 'Ordre dans cette séance' : 'Ordre dans le programme') + '</span><div class="acts" style="margin:8px 0 0"><button class="btn quiet sm" data-a="exo-bouge" data-n="-1">Monter</button><button class="btn quiet sm" data-a="exo-bouge" data-n="1">Descendre</button>' + (seance ? '<button class="btn quiet sm" data-a="exo-bouge" data-n="fin">À la fin</button>' : '') + '</div></div>'
      + '<div class="acts"><button class="btn line sm" data-a="exo-suppr">' + (seance ? 'Retirer de cette séance' : 'Retirer du programme') + '</button></div>'
      + (seance ? '<p class="hint" style="max-width:62ch">Machine prise ou pas le temps : change l’ordre ou retire l’exercice. Cela ne vaut que pour cette séance, ton programme reste tel quel.</p>' : '');
  }
  return { t: neuf ? 'Nouvel exercice' : 'Modifier l’exercice', h, f: '<button class="btn" form="f-exo">' + (neuf ? 'Ajouter' : 'Enregistrer') + '</button>' };
};
INPUTS['exo-n'] = el => { SHEET.nom = el.value; };
CHANGES.pset = el => { const v = num(el.value), k = el.dataset.k; SHEET.sets[+el.dataset.s][k] = v == null || v < 0 ? 0 : k === 'reps' ? Math.round(v) : Math.min(v, 999); };
ACTIONS['pset-add'] = () => { const l = SHEET.sets[SHEET.sets.length - 1]; SHEET.sets.push({ kg: l.kg, reps: l.reps }); renderSheet(); };
ACTIONS['pset-del'] = () => { if (SHEET.sets.length > 1) SHEET.sets.pop(); renderSheet(); };
FORMS.exo = () => {
  const s = SHEET, nom = String(s.nom || '').trim().slice(0, 80); if (!nom) return toast('Donne un nom à l’exercice.');
  closeSheet(true);
  if (s.ctx === 'seance') {
    majSeance(w => {
      if (s.e != null) { w.ex[s.e].n = nom; return; }
      const d = dernierExo(S.workouts, nom), src = d ? d.e.sets.filter(x => x.ok !== false) : [{ kg: 0, reps: 10 }, { kg: 0, reps: 10 }, { kg: 0, reps: 10 }];
      w.ex.push({ id: newId(), n: nom, sets: src.map(x => ({ kg: x.kg || 0, reps: x.reps || 0, ok: false })) });
    });
  } else {
    if (s.e != null && S.program[s.type] && S.program[s.type][s.e]) PHOTOS.renommer(S.program[s.type][s.e].n, nom).then(ok => { if (ok) scheduleRender(); });
    mutate('program', p => { p[s.type] = p[s.type] || []; const e = { n: nom, sets: s.sets.filter(x => x.reps > 0).map(x => ({ kg: x.kg || 0, reps: x.reps })) }; if (!e.sets.length) e.sets = [{ kg: 0, reps: 10 }]; if (s.e != null) p[s.type][s.e] = e; else p[s.type].push(e); });
  }
};
ACTIONS['exo-suppr'] = () => { const s = SHEET; closeSheet(true); if (s.ctx === 'seance') { if (majSeance(w => { w.ex.splice(s.e, 1); })) toast('Retiré de cette séance, ton programme ne change pas'); } else if (mutate('program', p => { p[s.type].splice(s.e, 1); })) toast('Retiré du programme'); };
/* Monter, descendre ou envoyer à la fin : dans la séance en cours (pour aujourd'hui seulement) ou dans le programme. La fiche reste ouverte. */
ACTIONS['exo-bouge'] = el => {
  const s = SHEET, seance = s.ctx === 'seance', a = seance ? (brouillon() || {}).ex : (S.program || {})[s.type]; if (!a || s.e == null) return;
  const fin = el.dataset.n === 'fin', j = fin ? a.length - 1 : s.e + (+el.dataset.n), de = s.e;
  if (j < 0) return toast('Déjà en premier'); if (j >= a.length || j === de) return toast('Déjà en dernier');
  const bouger = l => { const x = l.splice(de, 1)[0]; l.splice(j, 0, x); };
  if (!(seance ? majSeance(w => bouger(w.ex)) : mutate('program', p => bouger(p[s.type])))) return;
  s.e = j; toast(fin ? 'Placé à la fin de la séance' : j < de ? 'Monté d’un rang' : 'Descendu d’un rang');
};

function vProgramme() {
  const prog = S.program || DEFAUT.program(), c = prog.cardio || { type: 'Vélo', min: 20 }; let h = '';
  for (const t of ['push', 'pull']) {
    const l = prog[t] || [];
    h += '<section class="sec" style="margin-top:' + (t === 'push' ? 16 : 28) + 'px"><div class="sec-h"><h2>' + TYPES_L[t] + '</h2><span class="sub">' + pl(l.length, 'exercice', 'exercices') + '</span></div><div class="rows">'
      + (l.length ? l.map((e, i) => '<button class="row" data-a="prog-exo" data-t="' + t + '" data-e="' + i + '">' + vignette(e.n, true) + '<span class="row-m"><span class="row-t">' + esc(e.n) + '</span><span class="sub num">' + esc(resumeSets(e.sets)) + '</span></span>' + ic('chevron-right') + '</button>').join('') : '<p class="empty">Aucun exercice pour l’instant.</p>')
      + '</div><div class="acts"><button class="btn line sm" data-a="prog-add" data-t="' + t + '">Ajouter un exercice</button></div></section>';
  }
  h += '<p class="hint" style="margin-top:14px;max-width:62ch">Après chaque séance, les charges et répétitions réalisées remplacent celles du programme : il reste toujours à jour.</p><section class="sec"><div class="sec-h"><h2>Avant chaque séance</h2></div><div class="grid2"><div class="f"><label for="pc-type">Cardio</label><select class="in" id="pc-type" data-c="prog-cardio" data-k="type">' + [...new Set(CARDIOS.concat([c.type]))].map(x => '<option' + (x === c.type ? ' selected' : '') + '>' + esc(x) + '</option>').join('') + '</select></div>'
    + '<div class="f"><label for="pc-min">Durée (min)</label><input class="in" id="pc-min" inputmode="numeric" value="' + fv(c.min) + '" data-c="prog-cardio" data-k="min"></div></div></section>';
  h += '<section class="sec"><div class="sec-h"><h2>Mettre à jour depuis une capture</h2></div><p class="hint" style="max-width:62ch">Quand ton programme change dans l’appli de ta salle, importe une capture d’écran de la séance : les exercices, charges et répétitions sont relus, puis tu valides.</p><div class="acts">'
    + (aiImg() ? '<button class="btn line" data-a="prog-import">Importer une capture d’écran</button>' : '<span class="hint">La lecture d’images n’est pas disponible dans cette vue.</span>') + '</div></section>';
  return h;
}
CHANGES['prog-cardio'] = el => mutate('program', p => { p.cardio = Object.assign({ type: 'Vélo', min: 20 }, p.cardio); p.cardio[el.dataset.k] = el.dataset.k === 'min' ? clamp(Math.round(num(el.value) || 0), 0, 300) : el.value; }, { quiet: true });
ACTIONS['prog-modele'] = () => {
  const m = n => ({ n, sets: [{ kg: 0, reps: 10 }, { kg: 0, reps: 10 }, { kg: 0, reps: 10 }] });
  if (mutate('program', p => { p.push = ['Presse pour les pectoraux', 'Développé couché avec haltères sur banc incliné', 'Machine papillon', 'Élévation latérale avec haltères', 'Extensions des triceps avec poulie', 'Machine à dips'].map(m); p.pull = ['Cable Lat Pulldown', 'Seated cable row', 'Face Pull - Cable - Rope', 'Seated bicep curl', 'Curl marteau'].map(m); })) { UI.sport = 'programme'; toast('Modèle chargé : règle tes charges'); }
};
const PROMPT_PROG = 'Tu lis une ou plusieurs captures d’écran d’une application de salle de sport montrant une séance de musculation. Relève les exercices dans l’ordre, avec chaque série (répétitions et charge en kg). Ignore les boutons, la publicité et les statistiques globales. Les appareils de cardio (vélo, tapis, rameur, elliptique) vont dans "cardio" et pas dans "exercices". Si une même série apparaît sur deux captures qui se chevauchent, ne la compte qu’une fois. Ne devine rien : ce qui est illisible est laissé de côté. Réponds avec un seul objet JSON, sans texte autour : {"titre":"nom de la séance s’il est visible, sinon vide","cardio":{"type":"Vélo","min":20},"exercices":[{"nom":"Machine papillon","series":[{"reps":10,"kg":65}]}]} (cardio vaut null s’il n’y en a pas).';
ACTIONS['prog-import'] = () => openSheet('progimport', { dest: 'push' });
SHEETS.progimport = s => {
  if (s.res) {
    return { t: 'Vérifie la lecture', h: '<p class="hint" style="padding:8px 0">' + pl(s.res.exercices.length, 'exercice lu', 'exercices lus') + (s.res.cardio ? ', cardio : ' + esc(s.res.cardio.type) + ' ' + s.res.cardio.min + ' min' : '') + '. Tu pourras corriger chaque ligne ensuite dans le programme.</p><div class="rows">'
      + s.res.exercices.map(e => '<div class="kv"><span>' + esc(e.n) + '</span><b class="num" style="text-align:right">' + esc(resumeSets(e.sets)) + '</b></div>').join('') + '</div><div class="f"><span class="flabel">Ranger dans</span><div class="chips">'
      + ['push', 'pull'].map(t => '<button class="chip" data-a="progimport-dest" data-t="' + t + '" aria-pressed="' + (s.dest === t) + '">' + TYPES_L[t] + '</button>').join('') + '</div></div>',
      f: '<button class="btn" data-a="progimport-ok">Remplacer le programme ' + TYPES_L[s.dest] + '</button>' };
  }
  return { t: 'Importer un programme', h: '<p style="padding:10px 0;max-width:62ch">Choisis une ou plusieurs captures d’écran d’une même séance. Claude relit les exercices, les charges et les répétitions, puis tu vérifies avant d’enregistrer.</p>' + (s.msg ? '<p class="empty">' + esc(s.msg) + '</p>' : '')
    + '<label class="btn wide filebtn">' + (s.busy ? 'Lecture en cours…' : 'Choisir les captures') + '<input type="file" id="progimport-f" accept="image/*" multiple data-c="progimport-f"' + (s.busy ? ' disabled' : '') + '></label>' };
};
CHANGES['progimport-f'] = async el => {
  const max = (AI.lim && AI.lim.images && AI.lim.images.maxCount) || 4, files = Array.from(el.files || []).slice(0, max);
  if (!files.length || !aiImg()) return;
  const sh = SHEET; sh.busy = true; sh.msg = ''; sh.ctl = new AbortController(); renderSheet();
  try {
    const r = await aiJson(PROMPT_PROG, { images: files, signal: sh.ctl.signal });
    if (SHEET !== sh) return;
    const ex = (r && Array.isArray(r.exercices) ? r.exercices : []).map(e => ({ n: String((e && e.nom) || '').trim().slice(0, 80), sets: (e && Array.isArray(e.series) ? e.series : []).map(x => ({ kg: clamp(num(x && x.kg) || 0, 0, 999), reps: clamp(Math.round(num(x && x.reps) || 0), 0, 200) })).filter(x => x.reps > 0).slice(0, 12) })).filter(e => e.n && e.sets.length).slice(0, 30);
    if (!ex.length) throw { code: 'invalid_json' };
    sh.res = { exercices: ex, cardio: r.cardio && r.cardio.type ? { type: String(r.cardio.type).slice(0, 30), min: clamp(Math.round(num(r.cardio.min) || 20), 1, 300) } : null };
    sh.dest = /pull|tirage|dos/i.test(String(r.titre || '')) ? 'pull' : 'push';
  } catch (e) { if (SHEET !== sh) return; sh.msg = aiErr(e); }
  sh.busy = false; renderSheet();
};
ACTIONS['progimport-dest'] = el => { SHEET.dest = el.dataset.t; renderSheet(); };
ACTIONS['progimport-ok'] = () => { const s = SHEET; closeSheet(true); if (mutate('program', p => { p[s.dest] = s.res.exercices; if (s.res.cardio) p.cardio = s.res.cardio; })) { UI.sport = 'programme'; toast('Programme ' + TYPES_L[s.dest] + ' mis à jour'); } };

function vHistorique() {
  const done = seancesFaites(S.workouts);
  if (!done.length) return '<div style="margin-top:16px">' + vide('Tes séances terminées apparaîtront ici, avec la progression de chaque exercice.') + '</div>';
  const noms = [...new Set(done.flatMap(w => (w.ex || []).map(e => e.n)))];
  if (!noms.includes(UI.exo)) UI.exo = noms[0];
  let h = '';
  if (UI.exo) {
    const hx = histoExo(S.workouts, UI.exo), zero = hx.every(x => !x.kg), l = hx[hx.length - 1], best = hx.reduce((a, x) => (x.v > a.v ? x : a), hx[0]);
    h += '<section class="sec" style="margin-top:16px"><div class="sec-h"><h2>Progression</h2></div><div class="f"><label for="exo-choix">Exercice</label><select class="in" id="exo-choix" data-c="exo-choix">' + noms.map(n => '<option' + (n === UI.exo ? ' selected' : '') + '>' + esc(n) + '</option>').join('') + '</select></div>';
    h += '<div class="rows"><div class="kv"><span>Meilleure série, le ' + fmtJ(l.d) + '</span><b class="num">' + l.reps + ' × ' + kgTxt(l.kg) + ' kg</b></div>' + (zero ? '' : '<div class="kv"><span>Force estimée sur une répétition</span><b class="num">' + nf(l.v, 1) + ' kg</b></div>') + (hx.length > 1 ? '<div class="kv"><span>Record</span><b class="num">' + best.reps + ' × ' + kgTxt(best.kg) + ' kg, le ' + fmtJ(best.d) + '</b></div>' : '') + '</div>';
    h += hx.length > 1 ? '<div class="chart" data-chart="exo"></div>' : '<p class="hint">La courbe se dessine à partir de la deuxième séance avec cet exercice.</p>';
    if (!zero) h += '<p class="hint" style="max-width:62ch">La force estimée est la charge que tu soulèverais une seule fois, calculée d’après ta meilleure série (formule d’Epley). Elle permet de comparer des séries de longueurs différentes.</p>';
    h += '</section>';
  }
  h += '<section class="sec"><div class="sec-h"><h2>Séances</h2><span class="sub num">' + done.length + '</span></div><div class="rows">' + done.slice().reverse().slice(0, 60).map(w => { const r = resumeSeance(w); return '<button class="row" data-a="seance-voir" data-id="' + esc(w.id) + '"><span class="row-m"><span class="row-t">' + TYPES_L[w.type] + ', ' + fmtJ(w.date, { weekday: 'short', day: 'numeric', month: 'short' }) + '</span><span class="sub num">' + (w.dur ? w.dur + ' min, ' : '') + pl(r.series, 'série', 'séries') + ', ' + kgTxt(r.vol) + ' kg déplacés</span></span>' + ic('chevron-right') + '</button>'; }).join('') + '</div></section>';
  return h;
}
CHANGES['exo-choix'] = el => { UI.exo = el.value; scheduleRender(60); el.blur(); };
CHARTS.exo = el => {
  const hx = histoExo(S.workouts, UI.exo), zero = hx.every(x => !x.kg);
  lineChart(el, { series: [{ name: zero ? 'Répétitions' : 'Force estimée', color: 'var(--s1)', pts: hx.map(x => ({ x: dayNum(x.d), y: zero ? x.reps : +x.v.toFixed(1) })) }], fmt: v => nf(v, zero ? 0 : 1), unit: zero ? 'rép.' : 'kg', area: true, h: 180, label: 'Progression de ' + UI.exo });
};
ACTIONS['seance-voir'] = el => openSheet('seance', { id: el.dataset.id });
SHEETS.seance = s => {
  const w = S.workouts[s.id]; if (!w) return { t: 'Séance', h: '<p class="empty">Cette séance n’existe plus.</p>' };
  let h = ficheSeance(w) + (w.note ? '<p class="hint" style="margin-top:8px">' + esc(w.note) + '</p>' : '') + '<h3 style="margin-top:18px">Exercices</h3><div class="rows">' + (w.ex || []).map(e => '<div class="kv"><span>' + esc(e.n) + '</span><b class="num" style="text-align:right">' + esc(resumeSets(e.sets)) + '</b></div>').join('') + '</div>';
  return { t: TYPES_L[w.type] + ', ' + fmtJ(w.date, { weekday: 'short', day: 'numeric', month: 'short' }), h, f: '<button class="btn line" data-a="seance-suppr">Supprimer</button><button class="btn" data-a="close">Fermer</button>' };
};
ACTIONS['seance-suppr'] = () => { const id = SHEET.id; confirmer('Supprimer cette séance ?', 'Elle disparaîtra de l’historique et des courbes de progression.', 'Supprimer', () => mutate('workouts/' + id, () => null)); };

/* ---------- Corps ---------- */
VIEWS.corps = () => seg('corps', [['suivi', 'Suivi'], ['bilans', 'Bilans']]) + (UI.corps === 'bilans' ? vBilans() : vSuivi());
function dansPlage(a) { const n = UI.plage === '1m' ? 31 : UI.plage === '3m' ? 92 : 1e6, t = dayNum(TODAY) - n; return a.filter(x => dayNum(x.d) >= t); }
function vSuivi() {
  const pts = dansPlage(serie(S.body, 'p')), ta = serie(S.body, 't'), tp = dansPlage(ta), obj = S.profile.obj || {}, bl = dansPlage(bilans(S.body)), lw = latestWeight(S.body);
  let h = '<div class="chips" style="margin-top:14px" role="group" aria-label="Période affichée">' + [['1m', '1 mois'], ['3m', '3 mois'], ['tout', 'Tout']].map(o => '<button class="chip" data-a="sub" data-k="plage" data-v="' + o[0] + '" aria-pressed="' + (UI.plage === o[0]) + '">' + o[1] + '</button>').join('') + '</div>';
  h += '<section class="sec" style="margin-top:14px"><div class="sec-h"><h2>Poids</h2><span class="sub num">' + nf(lw.v, 1) + ' kg le ' + fmtJ(lw.d) + '</span></div>' + (pts.length > 1 ? '<div class="chart" data-chart="poids"></div>' : vide('Une seule pesée sur la période : la courbe se dessine à partir de la deuxième. Pèse-toi 2 à 3 fois par semaine, le matin à jeun.')) + '<div class="acts"><button class="btn" data-a="mesure">Noter une mesure</button></div></section>';
  h += '<section class="sec"><div class="sec-h"><h2>Tour de taille</h2>' + (ta.length ? '<span class="sub num">' + nf(ta[ta.length - 1].v, 1) + ' cm le ' + fmtJ(ta[ta.length - 1].d) + '</span>' : '') + '</div>';
  if (!ta.length) h += vide('Pas encore de mesure. Mesure-toi au niveau du nombril, debout, en fin d’expiration, sans serrer le mètre.');
  else h += (obj.taille ? '<div class="tape" data-tape="taille"></div>' : '') + (tp.length > 1 ? '<div class="chart" data-chart="taille"></div>' : '<p class="hint">La courbe se dessine à partir de la deuxième mesure.</p>');
  h += '<p class="hint" style="max-width:62ch">Repère santé : moins de 94 cm chez l’homme, moins de 80 cm chez la femme.</p></section>';
  h += '<section class="sec"><div class="sec-h"><h2>Graisse et muscle</h2></div>' + (bl.length > 1 ? '<p class="sub">Écart depuis le bilan du ' + fmtJ(bl[0].d) + '</p><div class="chart" data-chart="compo"></div>' : vide('Ce graphique compare tes bilans : il apparaîtra au deuxième. Il montrera si le poids perdu vient bien de la graisse, en tenant compte de la marge d’erreur de la balance.')) + '</section>';
  /* Objectifs */
  const lb = latestBilan(S.body), tr = tendance(serie(S.body, 'p'), TODAY, 21);
  h += '<section class="sec"><div class="sec-h"><h2>Objectifs</h2><button class="link" data-a="objectifs">Modifier</button></div><div class="rows">'
    + '<div class="kv"><span>Poids</span><b class="num">' + (obj.poids ? nf(obj.poids, 1) + ' kg' : 'à définir') + '</b></div><div class="kv"><span>Taux de masse grasse</span><b class="num">' + (obj.graisse ? nf(obj.graisse, 1) + ' %' + (lb && lb.tg != null ? ' <small class="sub">(' + nf(lb.tg, 1) + ' % au dernier bilan)</small>' : '') : 'à définir') + '</b></div>'
    + '<div class="kv"><span>Tour de taille</span><b class="num">' + (obj.taille ? nf(obj.taille, 1) + ' cm' : 'à définir') + '</b></div>'
    + (obj.date ? '<div class="kv"><span>Date visée pour le poids</span><b class="num">' + fmtJ(obj.date, { day: 'numeric', month: 'long', year: 'numeric' }) + '</b></div>' : '') + '</div>';
  if (TG.plan && !TG.plan.atteint && !TG.plan.passe) h += '<p class="hint" style="max-width:62ch">Ton plan demande ' + nf(TG.plan.parSemaine, 2) + ' kg par semaine' + (TG.plan.limite ? ', mais l’appli plafonne à ' + nf(TG.parSemaine, 2) + ' kg pour protéger ton muscle' + (TG.plan.arrivee ? ' : arrivée vers le ' + fmtJ(TG.plan.arrivee, { day: 'numeric', month: 'long', year: 'numeric' }) : '') : ' : tes calories sont calculées pour tenir ce rythme') + '.</p>';
  else if (obj.poids && lw.v > obj.poids + 0.2) {
    const v = tr && tr.semaine < -0.1 ? -tr.semaine : TG.parSemaine;
    if (v > 0.05) { const d = addDays(TODAY, Math.round((lw.v - obj.poids) / v * 7)); h += '<p class="hint" style="max-width:62ch">' + (tr && tr.semaine < -0.1 ? 'À ton rythme actuel' : 'Au rythme prévu') + ' (' + nf(v, 1) + ' kg par semaine), tu atteindrais ' + nf(obj.poids, 1) + ' kg vers le ' + fmtJ(d, { day: 'numeric', month: 'long', year: 'numeric' }) + '.</p>'; }
  }
  h += '</section>';
  const ms = mesures(S.body).reverse().slice(0, 12);
  h += '<section class="sec"><div class="sec-h"><h2>Mesures notées</h2></div><div class="rows">' + ms.map(m => '<button class="row" data-a="mesure" data-d="' + esc(m.d) + '"><span class="row-m"><span class="row-t">' + cap(fmtJ(m.d, { weekday: 'short', day: 'numeric', month: 'long' })) + '</span></span><span class="row-v num">' + (m.p != null ? nf(m.p, 1) + ' kg' : '') + (m.p != null && m.t != null ? ', ' : '') + (m.t != null ? nf(m.t, 1) + ' cm' : '') + '</span>' + ic('chevron-right') + '</button>').join('') + '</div></section>';
  return h;
}
const jx = a => a.map(x => ({ x: dayNum(x.d), y: x.v }));
/* Ligne du plan daté, aux dates données (et bornée au plan). */
function lignePlan(dates) {
  const plan = TG && TG.plan; if (!plan || plan.passe || plan.atteint) return null;
  const xs = [...new Set(dates.filter(d => d >= plan.de.d && d <= plan.fin))].sort();
  return xs.length > 1 ? { name: 'Plan', dash: true, pts: xs.map(d => ({ x: dayNum(d), y: +poidsPlan(plan, d).toFixed(2) })) } : null;
}
CHARTS.poids = el => {
  const all = serie(S.body, 'p'), pts = dansPlage(all), obj = (S.profile.obj || {}).poids, dates = new Set(pts.map(p => p.d));
  const series = pts.length >= 8 ? [{ name: 'Moyenne sur 7 jours', color: 'var(--s1)', pts: jx(lissage(all).filter(x => dates.has(x.d))) }, { name: 'Pesées', line: false, pts: jx(pts) }] : [{ name: 'Poids', color: 'var(--s1)', pts: jx(pts) }];
  const lp = lignePlan(pts.map(p => p.d)); if (lp) series.push(lp);
  lineChart(el, { series, refs: obj ? [{ y: obj, label: 'Objectif ' + nf(obj, 1) + ' kg' }] : [], unit: 'kg', area: pts.length < 8, label: 'Évolution du poids' });
};
/* Accueil : avec un plan daté, la courbe va du départ à la date visée, pour voir le chemin entier. */
CHARTS['poids-accueil'] = el => {
  const all = serie(S.body, 'p'), plan = TG && TG.plan && !TG.plan.passe && !TG.plan.atteint ? TG.plan : null, obj = (S.profile.obj || {}).poids;
  if (plan) {
    const pts = all.filter(x => x.d >= plan.de.d), lp = lignePlan(pts.map(p => p.d).concat([plan.de.d, plan.fin]));
    return lineChart(el, { series: [{ name: 'Poids', color: 'var(--s1)', pts: jx(pts.length ? pts : all.slice(-1)) }].concat(lp ? [lp] : []), unit: 'kg', area: true, h: 190, label: 'Poids depuis le départ du plan, et ligne du plan jusqu’à l’objectif' });
  }
  const t = dayNum(TODAY) - 92, pts = all.filter(x => dayNum(x.d) >= t), src = pts.length > 1 ? pts : all.slice(-2);
  lineChart(el, { series: [{ name: 'Poids', color: 'var(--s1)', pts: jx(src) }], refs: obj ? [{ y: obj, label: 'Objectif ' + nf(obj, 1) + ' kg' }] : [], unit: 'kg', area: true, h: 170, label: 'Évolution du poids sur trois mois' });
};
CHARTS.taille = el => { const obj = (S.profile.obj || {}).taille; lineChart(el, { series: [{ name: 'Tour de taille', color: 'var(--s1)', pts: jx(dansPlage(serie(S.body, 't'))) }], refs: obj ? [{ y: obj, label: 'Objectif ' + nf(obj, 1) + ' cm' }] : [], unit: 'cm', area: true, h: 180, label: 'Évolution du tour de taille' }); };
CHARTS.compo = el => {
  const bl = dansPlage(bilans(S.body)), b0 = bl[0], M = Object.assign({}, MARGES, S.profile.marges || {}), mg = Math.max(M.mg, M.mm);
  lineChart(el, { series: [{ name: 'Masse grasse', color: 'var(--s1)', pts: bl.filter(b => b.mg != null).map(b => ({ x: dayNum(b.d), y: +(b.mg - b0.mg).toFixed(2) })) }, { name: 'Masse musculaire', color: 'var(--s2)', pts: bl.filter(b => b.mm != null).map(b => ({ x: dayNum(b.d), y: +(b.mm - b0.mm).toFixed(2) })) }],
    band: { lo: -mg, hi: mg, label: 'marge d’erreur ±' + nf(mg, 1) + ' kg' }, fmt: v => sgn(v, 1), unit: 'kg', label: 'Écart de masse grasse et de masse musculaire depuis le premier bilan affiché' });
};

/* Mesure rapide : poids et tour de taille */
ACTIONS.mesure = el => openSheet('mesure', { d: (el && el.dataset.d) || TODAY });
SHEETS.mesure = s => {
  const m = (S.body && S.body.m && S.body.m[s.d]) || {};
  return { t: 'Noter une mesure', h: '<form data-f="mesure" id="f-mesure">' + fld('date', 'Date', s.d, { type: 'date', max: TODAY, c: 'mesure-date' }) + '<div class="grid2">' + fld('poids', 'Poids (kg)', fv(m.p), { mode: 'decimal', ph: '80,0' }) + fld('tour', 'Tour de taille (cm)', fv(m.t), { mode: 'decimal', ph: 'facultatif' }) + '</div>'
    + '<p class="hint" style="max-width:62ch">Toujours dans les mêmes conditions : le matin à jeun, après les toilettes. Le tour de taille se prend au niveau du nombril, en fin d’expiration.</p></form>',
    f: (m.p != null || m.t != null ? '<button class="btn line" data-a="mesure-suppr">Supprimer</button>' : '') + '<button class="btn" form="f-mesure">Enregistrer</button>' };
};
CHANGES['mesure-date'] = el => { if (!el.value || el.value > TODAY) return; SHEET.d = el.value; const f = el.form, m = (S.body && S.body.m && S.body.m[el.value]) || {}; if (!f.poids.value && !f.tour.value) { f.poids.value = fv(m.p); f.tour.value = fv(m.t); } };
FORMS.mesure = f => {
  const d = f.date.value, p = num(f.poids.value), t = num(f.tour.value);
  if (!d || d > TODAY) return toast('Choisis une date passée ou aujourd’hui.');
  if (p == null && t == null) return toast('Indique au moins une valeur.');
  if (p != null && (p < 30 || p > 300)) return toast('Ce poids ne semble pas correct.');
  if (t != null && (t < 40 || t > 200)) return toast('Ce tour de taille ne semble pas correct.');
  closeSheet(true);
  if (mutate('body', b => { b.m = b.m || {}; const m = {}; if (p != null) m.p = p; if (t != null) m.t = t; b.m[d] = m; })) toast('Mesure enregistrée');
};
ACTIONS['mesure-suppr'] = () => { const d = SHEET.d; if (serie(S.body, 'p').length <= 1 && S.body.m[d] && S.body.m[d].p != null) return toast('Garde au moins une pesée : elle sert au calcul de tes cibles.'); closeSheet(true); mutate('body', b => { delete b.m[d]; }); };

ACTIONS.objectifs = () => openSheet('objectifs');
/* Point de départ d'un plan daté : gardé tant que le poids visé et la date ne changent pas, sinon repris à aujourd'hui. */
function departPlan(poids, date) {
  const o = S.profile.obj || {}; if (o.de && o.poids === poids && o.date === date) return o.de;
  const li = lissage(serie(S.body, 'p')), cur = li[li.length - 1];
  return cur ? { d: TODAY, v: +cur.v.toFixed(1) } : null;
}
function apercuPlan(v) {
  const poids = num(v.poids), date = v.date;
  if (!poids || !date) return '<p class="hint">Indique un poids et une date : l’appli calcule le rythme et les calories qui vont avec.</p>';
  const de = departPlan(poids, date), prof = Object.assign(clone(S.profile), { rythme: 'date', obj: { poids, date, de } }), T = computeTargets(prof, S.body, TODAY), plan = T && T.plan;
  if (!plan) return '<p class="hint">Choisis une date à plus de deux semaines d’ici.</p>';
  if (plan.atteint) return '<p class="hint">Ce poids est déjà atteint : tes cibles resteront au maintien.</p>';
  let t = nf(plan.kg, 1) + ' kg à perdre en ' + Math.round(plan.jours / 7) + ' semaines, soit ' + nf(plan.parSemaine, 2) + ' kg par semaine. ';
  if (plan.limite) t += 'C’est plus rapide que ce que l’appli accepte pour protéger ton muscle : elle plafonne à ' + nf(T.parSemaine, 2) + ' kg par semaine' + (plan.arrivee ? ', ce qui mène vers le ' + fmtJ(plan.arrivee, { day: 'numeric', month: 'long', year: 'numeric' }) : '') + '. ';
  return '<p class="hint num">' + t + (v.auto ? 'Cibles : ' + nf(T.repos) + ' kcal les jours de repos, ' + nf(T.sport) + ' les jours de séance.' : 'Coche la case ci-dessous pour que tes calories suivent ce plan.') + '</p>';
}
SHEETS.objectifs = s => {
  const o = S.profile.obj || {};
  if (!s.val) s.val = { poids: fv(o.poids), date: o.date || '', auto: S.profile.rythme === 'date' || !o.date, graisse: fv(o.graisse), taille: fv(o.taille) };
  const v = s.val;
  return { t: 'Tes objectifs', h: '<form data-f="objectifs" id="f-obj"><div class="grid2">' + fld('poids', 'Poids visé (kg)', v.poids, { mode: 'decimal', i: 'obj' }) + fld('date', 'Pour le', v.date, { type: 'date', min: o.date && o.date < addDays(TODAY, 14) ? o.date : addDays(TODAY, 14), max: addDays(TODAY, 1095), c: 'obj' }) + '</div><div id="obj-plan">' + apercuPlan(v) + '</div>'
    + '<label class="check"><input type="checkbox" id="auto" name="auto" data-c="obj"' + (v.auto ? ' checked' : '') + '><span>Calculer mes calories d’après cette date</span></label>'
    + fld('graisse', 'Taux de masse grasse visé (%)', v.graisse, { mode: 'decimal', i: 'obj' }) + fld('taille', 'Tour de taille visé (cm)', v.taille, { mode: 'decimal', i: 'obj', hint: 'Repère santé : moins de 94 cm chez l’homme, moins de 80 cm chez la femme.' }) + '</form>'
    + '<p class="hint" style="max-width:62ch">Laisse une case vide pour ne pas suivre cet objectif. L’appli ne dépasse jamais 1 % de ton poids par semaine ni 25 % de déficit, quelle que soit la date.</p>', f: '<button class="btn" form="f-obj">Enregistrer</button>' };
};
/* La saisie met à jour l'aperçu sur place, sans redessiner la feuille. */
function majApercuPlan(el) { const f = el.form, v = SHEET.val; Object.assign(v, { poids: f.poids.value, date: f.date.value, auto: f.auto.checked, graisse: f.graisse.value, taille: f.taille.value }); $('#obj-plan').innerHTML = apercuPlan(v); }
INPUTS.obj = majApercuPlan; CHANGES.obj = majApercuPlan;
FORMS.objectifs = f => {
  const o = { poids: num(f.poids.value), graisse: num(f.graisse.value), taille: num(f.taille.value) }, h = S.profile.taille / 100, date = f.date.value, auto = f.auto.checked;
  if (o.poids != null && (o.poids < 35 || o.poids > 300)) return toast('Ce poids visé ne semble pas correct.');
  if (o.poids != null && o.poids / (h * h) < 18.5) return toast('Ce poids correspond à un IMC sous 18,5. Choisis un objectif plus haut, ou parles-en à un médecin.');
  if (o.graisse != null && (o.graisse < (S.profile.sexe === 'f' ? 14 : 8) || o.graisse > 60)) return toast('Ce taux de masse grasse est trop bas pour être un objectif sain.');
  if (o.taille != null && (o.taille < 50 || o.taille > 200)) return toast('Ce tour de taille ne semble pas correct.');
  if (date && date !== (S.profile.obj || {}).date && (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < addDays(TODAY, 14) || date > addDays(TODAY, 1095))) return toast('Choisis une date entre deux semaines et trois ans d’ici.');
  if (date && o.poids != null) { o.date = date; const de = departPlan(o.poids, date); if (de) o.de = de; }
  const suit = auto && !!o.date;
  closeSheet(true);
  if (mutate('profile', p => { p.obj = o; if (suit) p.rythme = 'date'; else if (p.rythme === 'date') p.rythme = 'progressif'; })) toast(suit ? 'Objectif enregistré, calories recalculées' : 'Objectifs enregistrés');
};

/* Bilans de composition corporelle */
const CHAMPS = [['poids', 'Poids', 'kg', 1], ['tg', 'Taux de masse grasse', '%', 1], ['mg', 'Masse grasse', 'kg', 1], ['mm', 'Masse musculaire', 'kg', 1], ['os', 'Masse osseuse', 'kg', 1], ['eau', 'Eau corporelle', '%', 1], ['visc', 'Graisse viscérale', 'niveau', 1], ['bmr', 'Métabolisme de base', 'kcal', 0], ['agem', 'Âge métabolique', 'ans', 0], ['imc', 'IMC', '', 1]];
const SEGS = [['mt', 'Muscle du tronc', 'kg', 1], ['mb', 'Muscle des bras', 'kg', 2], ['mj', 'Muscle des jambes', 'kg', 2], ['gt', 'Graisse du tronc', '%', 1], ['gb', 'Graisse des bras', '%', 2], ['gj', 'Graisse des jambes', '%', 2]];
function ficheBilan(b) {
  let h = '<div class="rows">' + CHAMPS.filter(c => b[c[0]] != null).map(c => '<div class="kv"><span>' + c[1] + '</span><b class="num">' + nf(b[c[0]], c[0] === 'visc' && b.visc % 1 === 0 ? 0 : c[3]) + (c[2] && c[2] !== 'niveau' ? ' ' + c[2] : '') + '</b></div>').join('');
  if (b.seg) h += SEGS.filter(c => b.seg[c[0]] != null).map(c => { const v = b.seg[c[0]]; return '<div class="kv"><span>' + c[1] + '</span><b class="num">' + (Array.isArray(v) ? v.map(x => nf(x, 1)).join(' et ') + ' ' + c[2] + (c[2] === 'kg' ? ' <small class="sub">(' + nf(segSomme(v), 1) + ' au total)</small>' : '') : nf(v, 1) + ' ' + c[2]) + '</b></div>'; }).join('');
  return h + '</div>' + (b.visc != null ? '<p class="hint" style="margin-top:6px">Graisse viscérale : Tanita situe la zone saine entre les niveaux 1 et 12.</p>' : '');
}
function vBilans() {
  const bl = bilans(S.body), M = Object.assign({}, MARGES, S.profile.marges || {});
  /* Deux entrées séparées : réservé au PDF, le premier bouton ouvre les fichiers du téléphone (et non la galerie de photos, où un PDF n'apparaît pas). */
  let h = '<label class="btn wide filebtn" style="margin-top:14px">Importer le PDF Tanita<input type="file" id="bilan-pdf" accept="application/pdf,.pdf" data-c="bilan-f"></label>'
    + '<div class="acts" style="margin-top:12px"><label class="btn line filebtn">Photo ou capture<input type="file" id="bilan-f" accept="image/*" data-c="bilan-f"></label><button class="btn line" data-a="bilan-new">Saisir à la main</button></div>';
  h += '<p class="hint" style="margin-top:8px">Le PDF de ta feuille Tanita se lit sur place, sans clé ni crédit. Une photo ou une capture d’écran sont relues par Claude, avec ta clé. Dans tous les cas, tu valides avant d’enregistrer.</p>';
  if (!bl.length) return h + vide('Aucun bilan pour l’instant. Le premier sert de point de départ.');
  const b = bl.find(x => x.d === UI.cmpB) || bl[bl.length - 1];
  if (bl.length >= 2) {
    const a = bl.find(x => x.d === UI.cmpA && x.d < b.d) || bl[Math.max(0, bl.indexOf(b) - 1)], lg = comparer(a, b, S.profile.marges);
    const o = (id, cur, liste) => '<select class="in" id="' + id + '" data-c="cmp" data-k="' + id + '" aria-label="' + (id === 'cmpA' ? 'Premier bilan' : 'Second bilan') + '">' + liste.map(x => '<option value="' + esc(x.d) + '"' + (x.d === cur.d ? ' selected' : '') + '>' + fmtJ(x.d, { day: 'numeric', month: 'short', year: 'numeric' }) + '</option>').join('') + '</select>';
    h += '<section class="sec"><div class="sec-h"><h2>Comparer deux bilans</h2></div><div class="grid2">' + o('cmpA', a, bl.filter(x => x.d < b.d)) + o('cmpB', b, bl.slice(1)) + '</div>';
    const dg = lg.find(l => l.id === 'mg'), dm = lg.find(l => l.id === 'mm'), dp = lg.find(l => l.id === 'poids'), fb = fiabiliteBilans(a, b, S.profile.marges);
    if (fb.rapide) {          // trop rapproché pour juger le muscle : on le dit, au lieu d'annoncer une perte ou un gain
      const perdu = fb.d < 0, jours = fb.jours + ' jour' + (fb.jours > 1 ? 's' : '');
      h += '<div class="note" id="cmp-rapide" style="margin-top:10px"><span class="t-info">' + ic('info') + '</span><b>Bilans trop rapprochés pour juger le muscle</b><p>Ces deux bilans n’ont que ' + jours + ' d’écart, et la balance affiche ' + sgn(fb.d, 1) + ' kg de muscle. Le corps ne peut pas en ' + (perdu ? 'perdre' : 'gagner') + ' autant si vite : l’écart vient surtout de la mesure.'
        + ' La balance estime le muscle d’après l’eau du corps, qui varie avec l’hydratation, un repas, une séance ou l’heure. Quand elle lit ' + (perdu ? 'moins' : 'plus') + ' d’eau, elle compte ' + (perdu ? 'moins' : 'plus') + ' de muscle et, du même coup, ' + (perdu ? 'plus' : 'moins') + ' de graisse.'
        + (fb.eau != null && Math.abs(fb.eau) >= 0.3 && (fb.eau < 0) === perdu ? ' L’eau mesurée a d’ailleurs ' + (perdu ? 'baissé' : 'monté') + ' de ' + nf(Math.abs(fb.eau), 1) + ' kg.' : '')
        + (dp ? ' Le poids, lui, est sûr : ' + sgn(dp.d, 1) + ' kg.' : '') + ' Pour juger graisse et muscle, compare des bilans espacés de trois à quatre semaines, pris dans les mêmes conditions.</p></div>';
    } else if (dg && dp && dp.d < -M.poids && dg.d < 0) h += '<p style="margin-top:10px;max-width:62ch">Sur ' + nf(-dp.d, 1) + ' kg perdus, ' + nf(Math.min(100, Math.round(dg.d / dp.d * 100))) + ' % viennent de la masse grasse' + (dm ? (dm.lec === 'marge' ? ', et ta masse musculaire est stable.' : dm.d < 0 ? ', mais ta masse musculaire recule aussi.' : ', et ta masse musculaire progresse.') : '.') + '</p>';
    h += '<div class="rows" style="margin-top:6px">' + lg.map(l => {
      const txt = l.lec === 'marge' ? 'dans la marge d’erreur (±' + nf(l.marge, 1) + ')' : l.lec === 'eau' ? 'trop rapide pour être réel' : (l.lec === 'baisse' ? 'baisse réelle' : 'hausse réelle');
      return '<div class="row"><div class="row-m"><span class="row-t">' + l.nom + '</span>' + pill(l.lec === 'marge' || l.bon == null ? 'info' : l.bon ? 'ok' : 'warn', txt) + '</div><div class="row-v num"><b>' + sgn(l.d, 1) + (l.unite ? ' ' + l.unite : '') + '</b><br><span class="sub">' + nf(l.a, 1) + ' → ' + nf(l.b, 1) + '</span></div></div>';
    }).join('') + '</div></section>';
  }
  h += '<section class="sec"><div class="sec-h"><h2>Bilan du ' + fmtJ(b.d, { day: 'numeric', month: 'long' }) + '</h2><button class="link" data-a="bilan-edit" data-d="' + esc(b.d) + '">Modifier</button></div>' + ficheBilan(b) + '</section>';
  if (bl.length < 2) h += '<section class="sec"><div class="sec-h"><h2>Comparer deux bilans</h2></div>' + vide('La comparaison apparaîtra au deuxième bilan. Un bilan par mois suffit.') + '</section>';
  h += '<section class="sec"><div class="sec-h"><h2>Lire un bilan sans se tromper</h2></div><p style="max-width:62ch">Une balance à impédance estime la graisse et le muscle à partir de l’eau du corps. D’un jour à l’autre, l’hydratation, un repas ou une séance déplacent le résultat. Tant qu’un écart reste sous la marge, il ne dit rien : ±'
    + nf(M.mg, 1) + ' kg pour la masse grasse, ±' + nf(M.mm, 1) + ' kg pour la masse musculaire, ±' + nf(M.bras, 1) + ' kg pour les bras.</p><p class="hint" style="margin-top:8px;max-width:62ch">Pour des bilans comparables : même balance, même heure, à jeun ou à distance d’un repas, pas juste après une séance, et bien hydraté la veille. Les marges se règlent dans les réglages.</p></section>';
  if (bl.length > 1) h += '<section class="sec"><div class="sec-h"><h2>Tous les bilans</h2></div><div class="rows">' + bl.slice().reverse().map(x => '<button class="row" data-a="bilan-edit" data-d="' + esc(x.d) + '"><span class="row-m"><span class="row-t">' + fmtJ(x.d, { day: 'numeric', month: 'long', year: 'numeric' }) + '</span><span class="sub num">' + nf(x.poids, 1) + ' kg' + (x.mg != null ? ', graisse ' + nf(x.mg, 1) + ' kg' : '') + (x.mm != null ? ', muscle ' + nf(x.mm, 1) + ' kg' : '') + '</span></span>' + ic('chevron-right') + '</button>').join('') + '</div></section>';
  return h;
}
CHANGES.cmp = el => { UI[el.dataset.k] = el.value; scheduleRender(60); el.blur(); };
ACTIONS['bilan-new'] = () => openSheet('bilan', { val: { date: TODAY } });
ACTIONS['bilan-edit'] = el => { const b = S.body.b[el.dataset.d]; if (b) openSheet('bilan', { val: Object.assign({ date: el.dataset.d }, clone(b)), orig: el.dataset.d }); };
SHEETS.bilan = s => {
  const v = s.val || {}, sg = v.seg || {}, deux = k => { const a = Array.isArray(sg[k]) ? sg[k] : []; return [a[0], a[1]]; };
  let h = (s.url ? '<img class="photo" src="' + esc(s.url) + '" alt="Bilan importé">' : '') + (s.busy ? '<p class="empty">Lecture du bilan en cours…</p>' : '') + (s.msg ? '<p class="empty">' + esc(s.msg) + '</p>' : '') + (s.lu === 'pdf' ? '<p class="hint" id="bilan-lu" style="padding-top:8px">Valeurs lues directement dans le PDF, sans passer par Claude. Jette un œil, puis enregistre.</p>' : s.lu ? '<p class="hint" id="bilan-lu" style="padding-top:8px">Valeurs relues par Claude : compare-les à la feuille et corrige ce qui ne colle pas.</p>' : '')
    + (s.dateLue ? '<p class="hint" id="bilan-date" style="padding-top:6px">' + pill('warn', 'Date à vérifier') + ' La feuille indique « ' + esc(s.dateLue) + ' ». ' + (s.dateOk ? 'Je l’ai lue comme le ' + fmtJ(s.dateOk, { day: 'numeric', month: 'long', year: 'numeric' }) + '.' : 'Je n’ai pas su la lire : choisis la date du bilan.') + '</p>' : '');
  h += '<form data-f="bilan" id="f-bilan">' + fld('date', 'Date du bilan', v.date || TODAY, { type: 'date', max: TODAY }) + '<div class="grid2">'
    + CHAMPS.map(c => fld('b-' + c[0], c[1] + (c[2] ? ' (' + c[2] + ')' : ''), fv(v[c[0]]), { mode: 'decimal' })).join('') + '</div>'
    + '<h3 style="margin-top:14px">Analyse par segment <small class="sub">facultatif</small></h3><div class="grid2">' + fld('s-mt', 'Muscle du tronc (kg)', fv(sg.mt), { mode: 'decimal' }) + fld('s-gt', 'Graisse du tronc (%)', fv(sg.gt), { mode: 'decimal' })
    + fld('s-mb0', 'Muscle, bras 1 (kg)', fv(deux('mb')[0]), { mode: 'decimal' }) + fld('s-mb1', 'Muscle, bras 2 (kg)', fv(deux('mb')[1]), { mode: 'decimal' }) + fld('s-mj0', 'Muscle, jambe 1 (kg)', fv(deux('mj')[0]), { mode: 'decimal' }) + fld('s-mj1', 'Muscle, jambe 2 (kg)', fv(deux('mj')[1]), { mode: 'decimal' })
    + fld('s-gb0', 'Graisse, bras 1 (%)', fv(deux('gb')[0]), { mode: 'decimal' }) + fld('s-gb1', 'Graisse, bras 2 (%)', fv(deux('gb')[1]), { mode: 'decimal' }) + fld('s-gj0', 'Graisse, jambe 1 (%)', fv(deux('gj')[0]), { mode: 'decimal' }) + fld('s-gj1', 'Graisse, jambe 2 (%)', fv(deux('gj')[1]), { mode: 'decimal' }) + '</div></form>';
  return { t: s.orig ? 'Modifier le bilan' : 'Nouveau bilan', h, f: (s.orig ? '<button class="btn line" data-a="bilan-suppr">Supprimer</button>' : '') + '<button class="btn" form="f-bilan"' + (s.busy ? ' disabled' : '') + '>Enregistrer le bilan</button>' };
};
FORMS.bilan = f => {
  const d = f.date.value, b = {}, g = id => num(f.elements[id].value);
  if (!d || d > TODAY) return toast('Choisis la date du bilan.');
  for (const c of CHAMPS) { const x = g('b-' + c[0]); if (x != null && x >= 0) b[c[0]] = x; }
  if (b.poids == null || b.poids < 30 || b.poids > 300) return toast('Indique au moins le poids du bilan.');
  if (b.tg != null && (b.tg < 2 || b.tg > 70)) return toast('Le taux de masse grasse ne semble pas correct.');
  if (b.mg == null && b.tg != null) b.mg = +(b.poids * b.tg / 100).toFixed(1);
  if (b.tg == null && b.mg != null) b.tg = +(b.mg / b.poids * 100).toFixed(1);
  const seg = {}, un = k => { const x = g('s-' + k); if (x != null && x > 0) seg[k] = x; }, paire = k => { const a = g('s-' + k + '0'), c = g('s-' + k + '1'); if (a != null && c != null && a > 0 && c > 0) seg[k] = [a, c]; };
  un('mt'); un('gt'); paire('mb'); paire('mj'); paire('gb'); paire('gj');
  if (Object.keys(seg).length) b.seg = seg;
  const orig = SHEET.orig; closeSheet(true);
  if (mutate('body', bo => { bo.b = bo.b || {}; bo.m = bo.m || {}; if (orig && orig !== d) delete bo.b[orig]; bo.b[d] = b; bo.m[d] = Object.assign({}, bo.m[d], { p: b.poids }); })) { UI.cmpB = null; UI.cmpA = null; toast('Bilan enregistré'); }
};
ACTIONS['bilan-suppr'] = () => { const d = SHEET.orig; confirmer('Supprimer ce bilan ?', 'Les valeurs de ce bilan seront effacées. La pesée du même jour est conservée.', 'Supprimer', () => mutate('body', b => { delete b.b[d]; })); };

const PROMPT_BILAN = 'Tu lis la photo, la capture ou le PDF d’une feuille de résultats de balance à impédance (Tanita ou équivalent). Relève uniquement les valeurs imprimées de la colonne des résultats, sans rien estimer ni calculer, et sans confondre avec les colonnes « désirable » ou « objectifs ». Réponds avec un seul objet JSON, sans texte autour, avec exactement ces clés, null quand la valeur n’apparaît pas : '
  + '{"titre":"titre imprimé en haut de la feuille","date":"date de la mesure, recopiée telle qu’elle est imprimée, sans la convertir","poids":kg,"tg":taux de masse grasse en %,"mg":masse grasse en kg,"mm":masse musculaire en kg,"os":masse osseuse en kg,"imc":nombre,"agem":âge métabolique,"eau":eau corporelle totale en %,"bmr":métabolisme de base en kcal,"visc":niveau de graisse viscérale,"seg":{"mt":muscle du tronc en kg,"mb":[bras à gauche de la feuille, bras à droite],"mj":[jambe à gauche, jambe à droite],"gt":graisse du tronc en %,"gb":[bras à gauche, bras à droite],"gj":[jambe à gauche, jambe à droite]}} '
  + 'Pièges fréquents : sur certaines feuilles, la ligne « Masse maigre » de 2 à 4 kg est en réalité la masse osseuse, à ranger dans "os". Le point peut servir de séparateur de milliers : « 1.850 kcal » vaut 1850 kcal. Ne devine pas l’ordre du jour et du mois : recopie la date comme elle est écrite.';
function chargerScript(src) { return new Promise((ok, ko) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => ko(new Error('script')); document.head.appendChild(s); }); }
async function pdfVersImage(file) {
  const base = AUTONOME ? 'vendor/' : 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';      // sur le téléphone, la bibliothèque est livrée avec l'appli
  if (!window.pdfjsLib) await chargerScript(base + 'pdf.min.js');
  const lib = window.pdfjsLib; lib.GlobalWorkerOptions.workerSrc = base + 'pdf.worker.min.js';
  const pdf = await lib.getDocument({ data: new Uint8Array(await file.arrayBuffer()), isEvalSupported: false }).promise, page = await pdf.getPage(1);
  const v0 = page.getViewport({ scale: 1 }), vp = page.getViewport({ scale: Math.min(3, 1900 / Math.max(v0.width, v0.height)) });
  let textes = [];          // morceaux de texte et leur place, en fraction de la page : une feuille Tanita se lit ainsi sans passer par Claude
  try { const tc = await page.getTextContent(); textes = (tc.items || []).filter(i => i.str && i.str.trim() && i.transform).map(i => ({ s: i.str, x: i.transform[4] / v0.width, y: 1 - i.transform[5] / v0.height, w: (i.width || 0) / v0.width })); } catch (e) { textes = []; }
  const cv = document.createElement('canvas'); cv.width = Math.round(vp.width); cv.height = Math.round(vp.height);
  await page.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise;
  return { img: await new Promise((ok, ko) => cv.toBlob(b => (b ? ok(b) : ko(new Error('image'))), 'image/jpeg', 0.9)), textes };
}
function nettoyerBilan(r) {
  const v = {}, n = (x, lo, hi) => { const y = num(x); return y != null && y >= lo && y <= hi ? y : null; };
  if (r && /^\d{4}-\d{2}-\d{2}$/.test(r.date || '') && r.date <= TODAY) v.date = r.date;
  const lim = { poids: [30, 300], tg: [2, 70], mg: [1, 200], mm: [10, 150], os: [0.5, 8], imc: [10, 70], agem: [10, 99], eau: [20, 80], bmr: [600, 5000], visc: [1, 59] };
  for (const k of Object.keys(lim)) { const x = n(r && r[k], lim[k][0], lim[k][1]); if (x != null) v[k] = x; }
  const sg = (r && r.seg) || {}, seg = {};
  for (const k of ['mt', 'gt']) { const x = n(sg[k], 0.5, 90); if (x != null) seg[k] = x; }
  for (const k of ['mb', 'mj', 'gb', 'gj']) if (Array.isArray(sg[k]) && sg[k].length === 2) { const a = n(sg[k][0], 0.3, 90), c = n(sg[k][1], 0.3, 90); if (a != null && c != null) seg[k] = [a, c]; }
  if (Object.keys(seg).length) v.seg = seg;
  return v;
}
CHANGES['bilan-f'] = async el => {
  const file = el.files && el.files[0]; el.value = ''; if (!file) return;
  openSheet('bilan', { val: { date: TODAY }, busy: true });
  const sh = SHEET, estPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name); let img = file, textes = null;
  const modif = file.lastModified ? isoOf(new Date(file.lastModified)) : null;
  /* La date lue sur la feuille, résolue ; s'il reste un doute (jour et mois permutables) ou qu'elle est illisible, la fiche le dit. */
  const dater = (imprime, moisDabord) => { const dt = dateFeuille(imprime, { today: TODAY, modif, moisDabord }); if (imprime && (dt.doute || !dt.date)) { sh.dateLue = String(imprime).slice(0, 40); sh.dateOk = dt.date; } return dt.date; };
  try { if (estPdf) { const r = await pdfVersImage(file); img = r.img; textes = r.textes; } }
  catch (e) { if (SHEET !== sh) return; sh.busy = false; sh.msg = 'Ce PDF ne peut pas être lu ici. Fais une capture d’écran du bilan et importe l’image, ou saisis les valeurs ci-dessous.'; return renderSheet(); }
  if (SHEET !== sh) return;
  sh.url = URL.createObjectURL(img);
  const direct = textes && textes.length ? lireTanitaTexte(textes) : null;          // feuille Tanita en PDF : les valeurs sont dans le fichier
  if (direct) { const v = nettoyerBilan(Object.assign({}, direct.v, { date: dater(direct.date, true) })); if (v.poids != null) { sh.val = Object.assign({ date: TODAY }, v); sh.lu = 'pdf'; sh.busy = false; return renderSheet(); } }
  const parPdf = estPdf ? '' : ' Si tu as le PDF de la feuille, passe plutôt par « Importer le PDF Tanita » : il se lit sans clé ni crédit.';
  if (!aiImg()) { sh.busy = false; sh.msg = (AUTONOME && !estPdf ? 'Pour relire une photo, il faut une clé API, à régler dans les réglages.' : 'La lecture automatique n’est pas disponible dans cette vue.') + ' Recopie les valeurs de la feuille ci-dessous.' + parPdf; return renderSheet(); }
  renderSheet(); sh.ctl = new AbortController();
  try {
    const r = await aiJson(PROMPT_BILAN, { images: [img], signal: sh.ctl.signal, cote: AUTONOME ? 2000 : 0 });
    if (SHEET !== sh) return;
    const v = nettoyerBilan(Object.assign({}, r, { date: dater(r && r.date, /body\s+composition\s+analy/i.test((r && r.titre) || '')) })); if (v.poids == null) throw { code: 'invalid_json' };
    sh.val = Object.assign({ date: TODAY }, v); sh.lu = true;
  } catch (e) { if (SHEET !== sh) return; sh.msg = (aiErr(e) || 'Lecture interrompue.') + ' Tu peux aussi remplir les cases à la main.' + parPdf; }
  sh.busy = false; renderSheet();
};

/* ---------- Coach ---------- */
function noteHtml(c) {
  return '<div class="note"><span class="' + TON[c.ton][1] + '">' + ic(TON[c.ton][0]) + '</span><b>' + esc(c.titre) + '</b><p>' + esc(c.texte) + '</p>' + (c.action ? '<button class="btn sm" data-a="coach-act" data-id="' + c.id + '">' + esc(c.action.label) + '</button>' : '') + '</div>';
}
let chatLive = null;
VIEWS.coach = () => {
  const an = analyse(S, TODAY), T = an.T, st = an.st, tr = an.tr, d14 = addDays(TODAY, -14), nb = seancesFaites(S.workouts).filter(w => w.date > d14).length;
  let h = '<section class="sec" style="margin-top:16px"><div class="sec-h"><h2>Où tu en es</h2></div><div class="rows">' + an.cartes.map(noteHtml).join('') + '</div></section>';
  h += '<section class="sec"><div class="sec-h"><h2>Sept derniers jours</h2></div><div class="rows">'
    + '<div class="kv"><span>Tendance du poids</span><b class="num">' + (tr ? sgn(tr.semaine, 1) + ' kg par semaine' : 'pas encore lisible') + '</b></div>'
    + '<div class="kv"><span>Énergie moyenne</span><b class="num">' + (st.n ? nf(r10(st.k)) + ' kcal <small class="sub">sur ' + st.n + ' jour' + (st.n > 1 ? 's' : '') + '</small>' : 'journal vide') + '</b></div>'
    + '<div class="kv"><span>Protéines moyennes</span><b class="num">' + (st.n ? nf(Math.round(st.p)) + ' g <small class="sub">pour ' + T.prot + '</small>' : 'journal vide') + '</b></div>'
    + '<div class="kv"><span>Séances sur 14 jours</span><b class="num">' + nb + (T.seances ? ' <small class="sub">pour ' + T.seances * 2 + ' prévues</small>' : '') + '</b></div></div>'
    + '<div class="chart" data-chart="semaine"></div></section>';
  h += '<section class="sec"><div class="sec-h"><h2>Tes cibles</h2><button class="link" data-a="cibles">Le calcul</button></div><div class="rows">'
    + '<div class="kv"><span>Jour de repos</span><b class="num">' + nf(T.repos) + ' kcal</b></div><div class="kv"><span>Jour de séance</span><b class="num">' + nf(T.sport) + ' kcal</b></div><div class="kv"><span>Protéines</span><b class="num">' + T.prot + ' g par jour</b></div>'
    + '<div class="kv"><span>Perte prévue</span><b class="num">' + (T.def > 0 ? 'environ ' + nf(T.parSemaine, 1) + ' kg par semaine' : 'aucune, maintien') + '</b></div>'
    + (S.profile.adj ? '<div class="kv" style="align-items:center"><span>Ajustement du coach</span><span><b class="num">' + sgn(S.profile.adj) + ' kcal</b> <button class="link" data-a="adj-zero">Annuler</button></span></div>' : '') + '</div></section>';
  h += '<section class="sec"><div class="sec-h"><h2>Demander au coach</h2>' + (aiOk() && ((S.coach && S.coach.chat) || []).length ? '<button class="link" data-a="chat-raz">Effacer</button>' : '') + '</div>';
  if (aiOk()) {
    const chat = (S.coach && S.coach.chat) || [];
    if (!chat.length && !chatLive) h += '<div class="chips">' + ['Une idée de dîner rapide ce soir', 'J’ai faim en soirée, que faire ?', 'Que manger avant ma séance ?', 'Fais le point sur ma semaine'].map(q => '<button class="chip" data-a="chat-sug">' + q + '</button>').join('') + '</div>';
    h += '<div class="chat" id="chat" aria-live="polite">' + chat.map(m => '<div class="bubble ' + (m.r === 'u' ? 'u' : 'a') + '">' + esc(m.t) + '</div>').join('') + (chatLive ? '<div class="bubble a" id="chat-live">' + esc(chatLive.text || 'Réflexion en cours…') + '</div>' : '') + '</div>';
    h += '<form data-f="chat" class="ask"><textarea class="in" name="q" id="chat-q" placeholder="Pose ta question" aria-label="Ta question au coach"></textarea>' + (chatLive ? '<button type="button" class="btn line" data-a="chat-stop">Arrêter</button>' : '<button class="btn" aria-label="Envoyer">' + ic('send') + '</button>') + '</form>';
    h += '<p class="hint" style="margin-top:8px;max-width:62ch">Les réponses viennent de Claude, à partir de tes cibles, de ton journal et de tes préférences. ' + (AUTONOME ? 'Elles passent par ta clé API.' : 'Elles utilisent ton quota Claude.') + '</p>';
  } else h += AUTONOME ? '<p class="empty">Pour poser tes questions au coach, ajoute ta clé API dans les réglages. L’analyse ci-dessus fonctionne sans elle.</p><div class="acts"><button class="btn line" data-a="reglages">Ouvrir les réglages</button></div>' : '<p class="empty">Les questions libres ne sont pas disponibles dans cette vue. L’analyse ci-dessus, elle, fonctionne toujours.</p>';
  return h + '</section><p class="hint" style="margin-top:22px;max-width:62ch">Cette appli accompagne, elle ne remplace pas un avis médical. En cas de douleur, de malaise ou de maladie, vois un médecin ou un diététicien.</p>';
};
CHARTS.semaine = el => {
  const it = []; for (let i = 6; i >= 0; i--) { const d = addDays(TODAY, -i), t = totalJour(S.days[d]); it.push({ label: cap(fmtJ(d, { weekday: 'narrow' })), long: cap(fmtJ(d, { weekday: 'long', day: 'numeric', month: 'long' })), v: t.k }); }
  barChart(el, { items: it, ref: { y: TG.moyenne, label: 'Cible moyenne ' + nf(TG.moyenne) }, color: 'var(--s1)', unit: 'kcal', name: 'Énergie', label: 'Énergie notée par jour sur sept jours' });
};
ACTIONS['coach-act'] = el => {
  const c = analyse(S, TODAY).cartes.find(x => x.id === el.dataset.id); if (!c || !c.action) return;
  const a = c.action;
  if (a.type === 'pause') return confirmer('Semaine de maintenance', 'Pendant 7 jours, tes cibles remontent à ton niveau de maintien (environ ' + nf(TG.tdee) + ' kcal). Le déficit reprend ensuite tout seul.', 'Lancer la semaine', () => { mutate('profile', p => { p.pause = addDays(TODAY, 6); p.pauses = (p.pauses || []).concat([TODAY]).slice(-10); }); toast('Semaine de maintenance lancée'); });
  if (a.delta < 0 && !peutBaisser(S.profile, TG, TODAY)) return toast('Pas de baisse possible pour l’instant.');
  const apres = computeTargets(appliquerAdj(clone(S.profile), a.delta, TODAY, a.pourquoi), S.body, TODAY);
  confirmer(a.label + ' ?', 'Ta cible passe de ' + nf(TG.repos) + ' à ' + nf(apres.repos) + ' kcal les jours de repos, et de ' + nf(TG.sport) + ' à ' + nf(apres.sport) + ' kcal les jours de séance. Les menus et la liste de courses s’adaptent.', 'Appliquer', () => { mutate('profile', p => { appliquerAdj(p, a.delta, TODAY, a.pourquoi); }); toast('Cibles mises à jour'); });
};
ACTIONS['adj-zero'] = () => confirmer('Annuler l’ajustement ?', 'Tes cibles reviennent au calcul de base.', 'Annuler l’ajustement', () => mutate('profile', p => { p.adj = 0; }));
ACTIONS.cibles = () => openSheet('cibles');
SHEETS.cibles = () => {
  const T = TG, kv = (a, b) => '<div class="kv"><span>' + a + '</span><b class="num" style="text-align:right">' + b + '</b></div>';
  return { t: 'Le calcul de tes cibles', h: '<div class="rows">' + kv('Métabolisme de base, formule', nf(T.bmrM) + ' kcal') + (T.bmrT ? kv('Métabolisme de base, Tanita', nf(T.bmrT) + ' kcal') : '') + kv('Valeur retenue', nf(T.bmr) + ' kcal')
    + kv('Dépense quotidienne estimée', nf(T.tdee) + ' kcal') + (T.plan && !T.plan.passe ? kv('Plan', nf(T.plan.cible, 1) + ' kg le ' + fmtJ(T.plan.fin, { day: 'numeric', month: 'long', year: 'numeric' })) : '') + kv('Rythme choisi', RYTHMES[T.rythme][1] + (T.def > 0 ? ', −' + Math.round(T.def * 100) + ' %' : '')) + (T.adj ? kv('Ajustement du coach', sgn(T.adj) + ' kcal') : '') + kv('Cible moyenne', nf(T.moyenne) + ' kcal')
    + kv('Plancher', nf(T.plancher) + ' kcal') + kv('Protéines', T.prot + ' g') + kv('Lipides', T.lip + ' g') + kv('Glucides', T.glRepos + ' à ' + T.glSport + ' g') + '</div>'
    + '<p class="hint" style="margin-top:12px;max-width:62ch">Protéines (' + EX_MACRO['Protéines'] + ') : elles entretiennent le muscle. Glucides (' + EX_MACRO['Glucides'] + ') : l’énergie de la journée et de la séance. Lipides (' + EX_MACRO['Lipides'] + ') : les graisses, utiles en petite quantité et très caloriques.</p>'
    + '<p class="hint" style="margin-top:12px;max-width:62ch">Métabolisme retenu : ' + esc(T.src) + '. La dépense quotidienne multiplie ce chiffre par ' + nf(T.fact, 2) + ' (activité de tous les jours et ' + T.seances + ' séance' + (T.seances > 1 ? 's' : '') + ' par semaine). Les jours de séance reçoivent 200 kcal de plus, surtout en glucides.</p>'
    + '<p class="hint" style="margin-top:8px;max-width:62ch">Protéines : ' + (T.lbm ? '2,3 g par kilo de masse maigre' : '1,8 g par kilo de poids') + ', pour protéger le muscle pendant la perte. Garde-fous : jamais sous le plancher (le plus haut entre ton métabolisme de base et 75 % de ta dépense), jamais plus de 1 % de ton poids perdu par semaine, et pas de baisse des calories à moins de 14 jours d’intervalle.</p>' };
};

/* Questions libres au coach */
function contexteCoach() {
  const T = TG, p = S.profile, lb = latestBilan(S.body), an = analyse(S, TODAY), tot = totalJour(S.days[TODAY]), pj = planJour(TODAY), type = typeOf(TODAY), cj = cibleJour(T, type), prog = S.program || {};
  return JSON.stringify({
    date: TODAY, sexe: p.sexe === 'f' ? 'femme' : 'homme', age: T.age, taille_cm: p.taille, poids_kg: T.poids, objectif: { poids_kg: (p.obj || {}).poids || null, taux_graisse_pct: (p.obj || {}).graisse || null, tour_de_taille_cm: (p.obj || {}).taille || null, date: (p.obj || {}).date || null },
    plan: T.plan && !T.plan.passe ? { depart: T.plan.de, rythme_demande_kg_par_semaine: +T.plan.parSemaine.toFixed(2), plafonne: !!T.plan.limite } : null, rang_de_regularite: RANG ? RANG.lettre : null, dernier_bilan: lb ? { date: lb.d, masse_grasse_kg: lb.mg, taux_pct: lb.tg, masse_musculaire_kg: lb.mm, graisse_viscerale: lb.visc } : null,
    cibles: { repos_kcal: T.repos, seance_kcal: T.sport, proteines_g: T.prot, lipides_g: T.lip, plancher_kcal: T.plancher, maintien_kcal: T.tdee, perte_prevue_kg_par_semaine: +T.parSemaine.toFixed(2) },
    aujourdhui: { type, cible_kcal: cj.k, mange_kcal: Math.round(tot.k), proteines_g: Math.round(tot.p), eau_ml: (S.days[TODAY] || {}).eau || 0, menu_prevu: SLOTS.map(s => SLOTS_L[s] + ' : ' + pj.slots[s].meal.n) },
    sept_jours: { jours_notes: an.st.n, kcal_moyennes: an.st.k ? Math.round(an.st.k) : null, proteines_moyennes_g: an.st.p ? Math.round(an.st.p) : null, faim_sur_5: an.st.faim, energie_sur_5: an.st.ener, recuperation_sur_5: an.st.recup },
    tendance_poids_kg_par_semaine: an.tr ? +an.tr.semaine.toFixed(2) : null, constats: an.cartes.map(c => c.titre),
    seances_par_semaine: T.seances, programme: { push: (prog.push || []).map(e => e.n), pull: (prog.pull || []).map(e => e.n) }, complements: Object.keys(p.suivi || {}).filter(k => p.suivi[k]).map(k => (k === 'crea' ? 'créatine' : k)),
    preferences_alimentaires: p.prefs || 'aucune indiquée',
  });
}
const REGLES_COACH = 'Tu es le coach nutrition et musculation intégré à une application personnelle de suivi. Réponds en français, en tutoyant, en six phrases au plus ou en une courte liste à tirets, en texte simple : pas de Markdown, pas de titres, pas de gras.\n'
  + 'Règles : conseils prudents, progressifs et concrets. Ne propose jamais un apport sous le plancher indiqué, ni un déficit de plus de 25 %, ni jeûne prolongé, régime très restrictif, produit « brûle-graisse » ou dopant. Tu ne donnes pas d’avis médical : pour un symptôme, une douleur, un traitement ou une maladie, renvoie vers un médecin ou un diététicien. Si la personne parle de se priver fortement, de se faire vomir ou de compenser ses repas, ne donne aucun chiffre et encourage-la avec douceur à en parler à un professionnel de santé.\n'
  + 'Respecte strictement ses préférences alimentaires. Propose des aliments simples, peu chers, faciles à trouver en supermarché, en mesures ménagères (verre, cuillère, poignée, tranche) plutôt qu’en grammes. Appuie-toi sur ses données ci-dessous sans les réciter. Si une information te manque, dis-le au lieu d’inventer.\n';
async function demander(q) {
  if (!aiOk() || chatLive) return;
  const hist = ((S.coach && S.coach.chat) || []).slice(-8);
  if (!mutate('coach', c => { c.chat = (c.chat || []).concat([{ r: 'u', t: q }]).slice(-16); }, { quiet: true })) return;
  chatLive = { text: '', ctl: new AbortController() }; render();
  const turns = [{ role: 'user', content: REGLES_COACH + 'Données de la personne : ' + contexteCoach() }].concat(hist.map(m => ({ role: m.r === 'u' ? 'user' : 'assistant', content: m.t })), [{ role: 'user', content: q }]);
  let fin = '';
  try {
    const r = await AI.fn(turns, { cache: false, signal: chatLive.ctl.signal, onText: u => { if (!chatLive) return; chatLive.text = u.text; const b = $('#chat-live'); if (b) { b.textContent = u.text; b.scrollIntoView({ block: 'nearest' }); } } });
    fin = r.text + (r.truncated ? '\n(Réponse coupée : pose une question plus précise.)' : '');
  } catch (e) { const m = aiErr(e); fin = (e && e.code !== 'refused' && e.text ? e.text + '\n' : '') + (m ? '(' + m + ')' : ''); }
  chatLive = null;
  if (fin.trim()) mutate('coach', c => { c.chat = (c.chat || []).concat([{ r: 'a', t: fin.trim().slice(0, 4000) }]).slice(-16); }, { quiet: true });
  render();
}
FORMS.chat = f => { const q = f.q.value.trim().slice(0, 800); if (!q) return; f.q.value = ''; f.q.blur(); demander(q); };
ACTIONS['chat-sug'] = el => demander(el.textContent);
ACTIONS['chat-stop'] = () => { if (chatLive) chatLive.ctl.abort(); };
ACTIONS['chat-raz'] = () => { if (chatLive) chatLive.ctl.abort(); mutate('coach', c => { c.chat = []; }); };

/* ---------- Réglages ---------- */
ACTIONS.reglages = () => openSheet('reglages');
const eauTxt = p => { const e = eauDe(p); return e.max ? 'Objectif atteint dès ' + litres(e.min) + ' L, sans dépasser ' + litres(e.max) + ' L : la même fourchette tous les jours. Vide « Au plus » pour une cible unique.' : 'Cible unique de ' + litres(e.min) + ' L, et un demi-litre de plus les jours de séance. Remplis « Au plus » pour une fourchette.'; };
const ciblesTxt = T => (T ? 'Cibles actuelles : ' + nf(T.repos) + ' kcal les jours de repos, ' + nf(T.sport) + ' les jours de séance' + (T.def > 0 ? ', soit environ ' + nf(T.parSemaine, 1) + ' kg par semaine.' : ', sans déficit.') : '');
SHEETS.reglages = sh => {
  const p = S.profile, T = TG, M = Object.assign({}, MARGES, p.marges || {}), sv = p.suivi || {};
  const etat = Sync.mode === 'cloud' ? (Sync.synced ? (Sync.dirty.size ? 'Sauvegarde en cours…' : 'Tes données sont sauvegardées en ligne, dans un espace que toi seul peux lire.') : 'Connexion à la sauvegarde en cours…') : Sync.mode === 'miroir' ? 'Lecture seule : sauvegarde en ligne injoignable.' : 'Tes données sont gardées sur cet appareil uniquement.';
  let h = '<h3 style="margin-top:14px">Profil</h3>' + fld('r-prenom', 'Prénom', p.prenom || '', { c: 'reg' }) + '<div class="grid2">' + sel('r-sexe', 'Sexe', p.sexe, [['h', 'Homme'], ['f', 'Femme']], 'reg') + fld('r-naissance', 'Année de naissance', p.naissance, { mode: 'numeric', c: 'reg' }) + '</div>' + fld('r-taille', 'Taille (cm)', p.taille, { mode: 'numeric', c: 'reg' });
  h += '<h3 style="margin-top:18px">Apparence</h3>' + sel('r-theme', 'Thème', THEME.lire(), [['', 'Automatique, comme le téléphone'], ['light', 'Clair'], ['dark', 'Sombre']], 'theme')
    + (PHOTOS.ok ? '<div class="kv" style="align-items:center;margin-top:12px"><span>Avatars de rang<br><small class="sub">' + (AVATARS.nb() ? AVATARS.nb() + ' sur ' + RANGS.length + ', gardés sur cet appareil' : 'Une image par rang, affichée sur l’accueil') + '</small></span><button class="btn line sm" data-a="avatars">' + (AVATARS.nb() ? 'Gérer' : 'Ajouter') + '</button></div>' : '');
  h += '<h3 style="margin-top:18px">Rythme et activité</h3>' + sel('r-rythme', 'Rythme de perte', p.rythme || 'progressif', Object.keys(RYTHMES).filter(k => k !== 'date' || (p.obj && p.obj.date)).map(k => [k, RYTHMES[k][1] + (RYTHMES[k][0] ? ' (−' + Math.round(RYTHMES[k][0] * 100) + ' %)' : '')]), 'reg') + sel('r-activite', 'Au quotidien, hors sport', p.activite || 'assis', Object.keys(ACTIVITES).map(k => [k, ACTIVITES[k][1]]), 'reg');
  h += '<p class="hint" id="r-cibles">' + ciblesTxt(T) + '</p>';
  h += '<span class="flabel" style="display:block;margin-top:14px">Jours de séance habituels</span><div class="grid3">' + JOURS.map(j => sel('r-j-' + j, JOURS_L[j].slice(0, 3) + '.', (p.jours || {})[j] || 'repos', [['repos', 'Repos'], ['push', 'Push'], ['pull', 'Pull']], 'reg')).join('') + '</div>';
  h += '<h3 style="margin-top:18px">Alimentation</h3><div class="f"><label for="r-prefs">Préférences et aliments à éviter</label><textarea class="in" id="r-prefs" data-c="reg">' + esc(p.prefs || '') + '</textarea><span class="hint">Le coach les respecte dans ses réponses.</span></div>'
    + '<div class="grid2">' + fld('r-eau', 'Eau par jour, au moins (L)', fv(eauDe(p).min / 1000), { mode: 'decimal', c: 'reg' }) + fld('r-eaumax', 'Au plus (L)', eauDe(p).max ? fv(eauDe(p).max / 1000) : '', { mode: 'decimal', c: 'reg' }) + '</div>'
    + '<p class="hint" id="r-eau-t">' + esc(eauTxt(p)) + '</p>'
    + fld('r-repos', 'Repos entre séries (s)', p.repos == null ? 90 : p.repos, { mode: 'numeric', c: 'reg' }) + reglagesRepos(p)
    + '<label class="check"><input type="checkbox" id="r-crea" data-c="reg"' + (sv.crea ? ' checked' : '') + '><span>Suivre la créatine</span></label><label class="check"><input type="checkbox" id="r-whey" data-c="reg"' + (sv.whey ? ' checked' : '') + '><span>Suivre la whey</span></label>';
  h += reglagesHeures(p);
  h += '<h3 style="margin-top:18px">Marges d’erreur des bilans</h3><div class="grid2">' + fld('r-m-mg', 'Masse grasse (± kg)', fv(M.mg), { mode: 'decimal', c: 'reg' }) + fld('r-m-mm', 'Masse musculaire (± kg)', fv(M.mm), { mode: 'decimal', c: 'reg' }) + '</div>';
  if (AUTONOME) h += reglagesAssistant() + reglagesRappels(sh);
  const exp = LS.get('fj1:export');
  h += '<h3 style="margin-top:22px">Tes données</h3><p class="hint" style="margin-top:4px">' + etat + (AUTONOME ? ' Exporte une sauvegarde de temps en temps : si tu changes de téléphone ou vides les données du navigateur, elle seule permet de tout retrouver.' + (exp ? ' Dernier export le ' + new Date(exp).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) + '.' : '') : '') + '</p>'
    + '<div class="acts"><button class="btn line" data-a="export">Exporter mes données</button>' + (Sync.mode === 'local' ? '<button class="btn line" data-a="importer">Importer</button>' : '') + '</div>';
  if (AUTONOME && !estInstallee()) h += '<h3 style="margin-top:22px">Installer Rang S</h3>' + (INSTALL ? '<div class="acts"><button class="btn line" data-a="installer">Installer sur l’écran d’accueil</button></div>' : '<p class="hint" style="margin-top:4px">Dans Chrome, ouvre le menu ⋮ puis « Ajouter à l’écran d’accueil ». Rang S s’ouvre ensuite comme une appli, même sans réseau.</p>');
  h += MAJ.possible() ? reglagesMaj() : '<p class="hint" style="margin-top:22px">Rang S, version du ' + VERSION + '.</p>';
  return { t: 'Réglages', h };
};

/* Horaires des repas : heure habituelle et heure à ne pas dépasser, coucher, délai entre deux repas. */
const limiteTxt = H => 'Dîner conseillé avant ' + hTexte(H.din.fin) + ', soit deux heures et demie avant ton coucher. Après un repas pris tard, les suivants se décalent sans dépasser cette heure. Un repas en retard se note quand même : ces horaires sont des repères.';
function reglagesHeures(p) {
  const H = heuresDe(p), t = (id, label, v) => fld(id, label, hhmm(v), { type: 'time', c: 'reg' });
  let h = '<h3 style="margin-top:18px">Horaires des repas</h3><label class="check"><input type="checkbox" id="r-hon" data-c="reg"' + (H.on ? ' checked' : '') + '><span>Suivre des horaires de repas</span></label>';
  for (const s of SLOTS.slice(0, -1)) h += '<div class="grid2">' + t('r-h-' + s, SLOTS_L[s], H[s].h) + t('r-f-' + s, 'Au plus tard', H[s].fin) + '</div>';
  h += '<div class="grid2">' + t('r-h-din', SLOTS_L.din, H.din.h) + t('r-coucher', 'Coucher', H.coucher) + '</div>'
    + sel('r-ecart', 'Délai entre deux repas', H.ecart, ECARTS.map(m => [m, dureeTexte(m).replace(/\u00a0/g, ' ')]), 'reg') + '<p class="hint" id="r-limite">' + esc(limiteTxt(H)) + '</p>';
  return h;
}

/* Assistant sur le téléphone : la clé API personnelle */
const nomModele = n => { const m = (LS.get('fj1:modeles') || {})[n]; return m && m.nom ? m.nom : API.secours[n][1]; };
function reglagesAssistant() {
  const cle = Cle.get(), msg = (SHEET && SHEET.iaMsg) || '';
  let h = '<h3 style="margin-top:22px">Assistant : photos et coach</h3>';
  if (cle) {
    h += '<p class="hint" style="margin-top:4px">Clé enregistrée sur ce téléphone : <code class="k">' + esc(cle.slice(0, 10)) + '…' + esc(cle.slice(-4)) + '</code></p>'
      + sel('r-ia', 'Modèle utilisé', niveauIA(), [['precis', 'Précis : ' + nomModele('precis')], ['eco', 'Économique : ' + nomModele('eco')]], 'ia')
      + '<p class="hint" id="r-ia-msg" role="status">' + esc(msg) + '</p><div class="acts"><button class="btn line sm" data-a="cle-test">Tester la clé</button><button class="btn quiet sm" data-a="cle-suppr">Retirer la clé</button></div>';
  } else {
    h += '<p class="hint" style="margin-top:4px;max-width:62ch">Pour estimer un repas en photo, lire un bilan ou répondre à tes questions, l’appli appelle Claude avec ta clé API personnelle. Sans clé, tout le reste fonctionne.</p>'
      + '<form data-f="cle" class="ask" style="margin-top:10px"><input class="in" type="password" name="cle" id="r-cle" placeholder="sk-ant-…" aria-label="Clé API Claude" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn">Enregistrer</button></form><p class="hint" id="r-ia-msg" role="status" style="margin-top:8px">' + esc(msg) + '</p>';
  }
  return h + '<p class="hint" style="max-width:62ch">La clé se crée sur <a href="https://platform.claude.com/keys/api-keys" target="_blank" rel="noopener noreferrer">platform.claude.com</a>, rubrique API keys. Elle reste sur ce téléphone : elle n’est envoyée qu’à Anthropic, avec tes photos et tes questions, sans passer par un autre serveur. L’usage est facturé à part de ton abonnement Claude, de l’ordre d’un à deux centimes par photo ou par question.</p>';
}
FORMS.cle = async f => {
  const v = f.cle.value.trim(), sh = SHEET, dire = t => { if (SHEET !== sh) return; sh.iaMsg = t; const m = $('#r-ia-msg'); if (m) m.textContent = t; };
  if (!/^sk-ant-[A-Za-z0-9_-]{20,}$/.test(v)) return dire('Cette clé ne ressemble pas à une clé API Claude : elle commence par sk-ant-.');
  dire('Vérification de la clé…');
  try { const m = await listerModeles(v); if (!Cle.set(v)) return dire('Ce téléphone refuse d’enregistrer la clé (stockage bloqué).'); LS.set('fj1:modeles', m); }
  catch (e) { return dire(aiErr(e)); }
  await initAI(); if (SHEET === sh) { sh.iaMsg = 'Clé enregistrée. Photos et coach sont actifs.'; renderSheet(); } scheduleRender();
};
ACTIONS['cle-test'] = async () => {
  const sh = SHEET, dire = t => { if (SHEET !== sh) return; sh.iaMsg = t; const m = $('#r-ia-msg'); if (m) m.textContent = t; };
  dire('Vérification de la clé…');
  try { const m = await majModeles(true); dire('Clé valide. Modèles disponibles : ' + [m.precis, m.eco].filter(Boolean).map(x => x.nom).join(', ') + '.'); }
  catch (e) { dire(aiErr(e)); }
};
ACTIONS['cle-suppr'] = () => confirmer('Retirer la clé API ?', 'La clé sera effacée de ce téléphone. Les photos et le coach s’arrêtent, le reste continue de fonctionner.', 'Retirer', () => { Cle.set(''); try { localStorage.removeItem('fj1:modeles'); } catch (e) { /* rien */ } initAI(); toast('Clé retirée'); });
CHANGES.ia = el => { LS.set('fj1:ia', { niveau: el.value === 'eco' ? 'eco' : 'precis' }); };
let INSTALL = null;
const estInstallee = () => !!(window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;

/* ---------- Mise à jour à la demande ----------
   L'appli se met à jour toute seule à l'ouverture (voir demarrerAppli). Le bouton des Réglages va chercher la dernière version tout de suite,
   attend qu'elle soit en place, puis recharge la page. L'icône de l'écran d'accueil, elle, appartient au téléphone : aucune page ne peut la remplacer. */
const MAJ = {
  enCours: false, msg: '',
  empreinte: (VERSION.match(/\(([0-9a-f]{8})\)/) || [])[1] || '',
  possible: () => AUTONOME && 'serviceWorker' in navigator && 'caches' in window && (location.protocol === 'https:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname)),
  dire(m) {                                                    // sans redessiner la feuille : un champ en cours de saisie garde son texte
    MAJ.msg = m; const el = $('#maj-etat'), b = $('button[data-a="maj"]');
    if (el) { el.textContent = m; el.hidden = !m; } if (b) b.disabled = MAJ.enCours;
  },
  attendre: (p, ms) => Promise.race([p, new Promise((_, ko) => setTimeout(() => ko(new Error('delai')), ms))]),
  async chercher() {
    if (MAJ.enCours) return;
    MAJ.enCours = true; MAJ.dire('Recherche d’une nouvelle version…');
    try {
      if (navigator.onLine === false) throw new Error('hors-ligne');
      const reg = await MAJ.attendre(navigator.serviceWorker.getRegistration().then(r => r || navigator.serviceWorker.register('sw.js')), 15000);
      await MAJ.attendre(reg.update(), 30000);
      const sw = reg.installing || reg.waiting;               // présent : le fichier de fond a changé, une nouvelle version s'installe
      if (sw) {
        MAJ.dire('Nouvelle version trouvée, installation en cours…');
        await MAJ.attendre(new Promise((ok, ko) => { const voir = () => { if (sw.state === 'activated') ok(); else if (sw.state === 'redundant') ko(new Error('abandon')); }; sw.addEventListener('statechange', voir); voir(); }), 90000);
      }
      // Sans nouveau fichier de fond, la page peut quand même dater : une version arrivée pendant qu'une feuille était ouverte attend la prochaine ouverture.
      // Chaque version range ses fichiers dans un cache à son empreinte et efface les autres en s'activant : un cache à une autre empreinte que celle de
      // cette page vient donc d'une version plus récente, déjà en place (l'ancien cache peut encore traîner une seconde, d'où ce test plutôt que son absence).
      const autre = (await caches.keys()).some(k => /^rang-s-[0-9a-f]{8}$/.test(k) && k.slice(7) !== MAJ.empreinte);
      if (!sw && !(MAJ.empreinte && autre)) { MAJ.enCours = false; MAJ.dire('Tu as déjà la dernière version.'); return; }
      if (brouillon()) { MAJ.enCours = false; MAJ.dire('Nouvelle version installée. Elle s’affichera à la prochaine ouverture : ta séance en cours n’est pas interrompue.'); return; }
      try { sessionStorage.setItem('fj1:maj', '1'); } catch (e) { /* sans stockage de session : pas de message après le redémarrage */ }
      MAJ.dire('Nouvelle version installée. Rang S redémarre…');           // enCours reste vrai jusqu'au rechargement : un seul redémarrage, un seul message
      setTimeout(() => location.reload(), 700);
    } catch (e) {
      MAJ.enCours = false;
      MAJ.dire(navigator.onLine === false || (e && e.message === 'hors-ligne') ? 'Pas de connexion : réessaie quand tu as du réseau.' : 'La recherche n’a pas abouti. Réessaie dans un instant.');
    }
  }
};
ACTIONS.maj = () => MAJ.chercher();
function reglagesMaj() {
  const tel = estInstallee() && /Android/i.test(navigator.userAgent || '');
  return '<h3 style="margin-top:22px">Mise à jour</h3><p class="hint" style="margin-top:4px">Rang S, version du ' + VERSION + '. L’appli se met à jour toute seule quand tu l’ouvres ; ce bouton va chercher la dernière version tout de suite.</p>'
    + '<div class="acts"><button class="btn line" data-a="maj"' + (MAJ.enCours ? ' disabled' : '') + '>' + ic('refresh-cw', 's') + 'Chercher une mise à jour</button></div>'
    + '<p class="hint" id="maj-etat" role="status" style="margin-top:10px"' + (MAJ.msg ? '' : ' hidden') + '>' + esc(MAJ.msg) + '</p>'
    + (tel ? '<p class="hint" style="margin-top:10px">L’icône de l’écran d’accueil, elle, est gardée par le téléphone : il la remplace de lui-même, en général dans les jours qui suivent.</p>' : '');
}
ACTIONS.installer = async () => { if (!INSTALL) return; const e = INSTALL; INSTALL = null; try { await e.prompt(); } catch (err) { /* refusé */ } if (SHEET && SHEET.name === 'reglages') renderSheet(); };
CHANGES.reg = el => {
  const id = el.id, v = el.value; let relire = false, heures = false, eau = false;
  const ok = mutate('profile', p => {
    if (id === 'r-prenom') p.prenom = v.trim().slice(0, 30);
    else if (id === 'r-sexe') { p.sexe = v; relire = true; }
    else if (id === 'r-naissance') { const n = num(v), an = new Date().getFullYear(); if (n && n >= an - 100 && n <= an - 14) p.naissance = Math.round(n); relire = true; }
    else if (id === 'r-taille') { const n = num(v); if (n && n >= 120 && n <= 230) p.taille = Math.round(n); relire = true; }
    else if (id === 'r-rythme') { p.rythme = v; relire = true; }
    else if (id === 'r-activite') { p.activite = v; relire = true; }
    else if (id.startsWith('r-j-')) { p.jours = Object.assign({}, p.jours); if (v === 'repos') delete p.jours[id.slice(4)]; else p.jours[id.slice(4)] = v; relire = true; }
    else if (id === 'r-prefs') p.prefs = v.trim().slice(0, 600);
    else if (id === 'r-eau' || id === 'r-eaumax') {
      const e = eauDe(p), n = num(v), q = n && n >= 1 && n <= 6 ? Math.round(n * 4) * 250 : null; eau = true;
      if (id === 'r-eau') { if (q) e.min = q; } else e.max = q;                              // « au plus » vidé : cible unique
      p.eau = e.min; p.eauMax = e.max && e.max > e.min ? e.max : 0;
    }
    else if (id === 'r-repos') { const n = num(v); if (n != null && n >= 0 && n <= 600) p.repos = Math.round(n); }
    else if (id === 'r-crea' || id === 'r-whey') { p.suivi = Object.assign({}, p.suivi); p.suivi[id.slice(2)] = el.checked; }
    else if (id === 'r-m-mg' || id === 'r-m-mm') { const n = num(v); if (n != null && n >= 0.1 && n <= 5) { p.marges = Object.assign({}, p.marges); p.marges[id.slice(4)] = n; } }
    else if (id === 'r-hon' || id === 'r-ecart' || id === 'r-coucher' || id.startsWith('r-h-') || id.startsWith('r-f-')) {
      const b = heuresBrutes(p), m = minDe(v), s = id.slice(4); heures = true;
      if (id === 'r-hon') b.on = el.checked;
      else if (id === 'r-ecart') b.ecart = +v;
      else if (m != null) { if (id === 'r-coucher') b.coucher = m; else if (id.startsWith('r-h-')) b.h[s] = m; else b.fin[s] = m; }
      p.heures = b; p.heures = heuresBrutes(p);                                           // remis d'aplomb : un « au plus tard » reste après l'heure habituelle
    }
  }, { quiet: true });
  if (ok && heures) {                                                                     // les champs reprennent les valeurs retenues, sans redessiner toute la feuille
    const H = heuresDe(S.profile), poser = (i, m) => { const c = $('#' + i); if (c) c.value = hhmm(m); };
    for (const s of SLOTS) { poser('r-h-' + s, H[s].h); if (s !== 'din') poser('r-f-' + s, H[s].fin); }
    if (minDe(v) == null && el.type === 'time') el.value = hhmm(id === 'r-coucher' ? H.coucher : id.startsWith('r-h-') ? H[id.slice(4)].h : H[id.slice(4)].fin);
    const l = $('#r-limite'); if (l) l.textContent = limiteTxt(H); scheduleRender();
  }
  if (ok && eau) {                                                                        // les deux champs reprennent ce qui est retenu, et la cible gardée pour aujourd'hui suit
    const e = eauDe(S.profile), a = $('#r-eau'), b = $('#r-eaumax'), t = $('#r-eau-t'); if (a) a.value = fv(e.min / 1000); if (b) b.value = e.max ? fv(e.max / 1000) : ''; if (t) t.textContent = eauTxt(S.profile);
    TG = computeTargets(S.profile, S.body, TODAY); ecAJour(); scheduleRender();
  }
  if (ok && relire) { TG = computeTargets(S.profile, S.body, TODAY); const c = $('#r-cibles'); if (c) c.textContent = ciblesTxt(TG); }
};
ACTIONS.export = async () => {
  const data = { application: 'Rang S', exporte_le: new Date().toISOString(), profil: S.profile, corps: S.body, programme: S.program, menus: S.plan, mes_aliments: S.foods, journal: S.days, seances: S.workouts, rangs: S.rang };
  if (Sync.mode === 'cloud' && Sync.synced) {
    try { const base = 'data/users/' + Sync.uid, a = await Sync.db.doc(base + '/journal').collection('days').limit(1000).get(); const j = {}; for (const d of a.docs) j[d.id] = d.data(); data.journal = Object.assign(j, S.days); } catch (e) { /* on exporte ce qui est chargé */ }
  }
  const txt = JSON.stringify(data, null, 1);
  if (AUTONOME) {
    try { const a = document.createElement('a'), u = URL.createObjectURL(new Blob([txt], { type: 'application/json' })); a.href = u; a.download = 'rang-s-' + TODAY + '.json'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 5000); LS.set('fj1:export', Date.now()); toast('Sauvegarde enregistrée dans tes téléchargements'); }
    catch (e) { openSheet('texte', { t: 'Mes données', txt }); }
    return;
  }
  let dl = null; try { dl = window.claude && window.claude.use ? await window.claude.use('downloads') : null; } catch (e) { dl = null; }
  if (!dl) return openSheet('texte', { t: 'Mes données', txt });
  try { await dl.save({ filename: 'rang-s-' + TODAY + '.json', data: txt }); toast('Export enregistré'); }
  catch (e) { const c = e && e.code; if (c === 'declined') return; if (c === 'rate_limited') return toast('Un enregistrement est déjà en cours.'); openSheet('texte', { t: 'Mes données', txt }); }
};

/* ---------- Importer une sauvegarde (données gardées sur l'appareil uniquement) ----------
   Le fichier est relu champ par champ : seuls les champs connus, aux formats attendus, sont repris. */
const ISO = /^\d{4}-\d{2}-\d{2}$/, IDOK = /^[A-Za-z0-9-]{1,40}$/;
const nb = (x, lo, hi) => { const v = typeof x === 'number' ? x : typeof x === 'string' ? num(x) : null; return v != null && isFinite(v) && v >= lo && v <= hi ? v : null; };
const tx = (x, n) => (typeof x === 'string' ? x.slice(0, n) : '');
const idOk = x => (typeof x === 'string' && IDOK.test(x) ? x : newId());
function nettoyerImport(r) {
  if (!r || typeof r !== 'object' || !r.profil || typeof r.profil !== 'object') throw new Error('format');
  const p0 = r.profil, an = new Date().getFullYear(), taille = nb(p0.taille, 120, 230), naissance = nb(p0.naissance, an - 100, an - 14);
  if (!taille || !naissance) throw new Error('profil');
  const jours = {}; for (const j of JOURS) if (p0.jours && (p0.jours[j] === 'push' || p0.jours[j] === 'pull')) jours[j] = p0.jours[j];
  const o0 = (p0.obj && typeof p0.obj === 'object' ? p0.obj : {}), obj = { poids: nb(o0.poids, 35, 300), graisse: nb(o0.graisse, 5, 60), taille: nb(o0.taille, 50, 200) };
  if (ISO.test(o0.date || '')) obj.date = o0.date;
  if (o0.de && ISO.test(o0.de.d || '') && nb(o0.de.v, 30, 300)) obj.de = { d: o0.de.d, v: nb(o0.de.v, 30, 300) };
  const profile = {
    v: 2, prenom: tx(p0.prenom, 30), sexe: p0.sexe === 'f' ? 'f' : 'h', naissance: Math.round(naissance), taille: Math.round(taille), activite: ACTIVITES[p0.activite] ? p0.activite : 'assis', jours,
    rythme: RYTHMES[p0.rythme] && (p0.rythme !== 'date' || obj.date) ? p0.rythme : 'progressif', adj: nb(p0.adj, -300, 400) || 0,
    adjLog: (Array.isArray(p0.adjLog) ? p0.adjLog : []).filter(a => a && ISO.test(a.d || '') && nb(a.delta, -300, 400) != null).slice(-30).map(a => ({ d: a.d, delta: nb(a.delta, -300, 400), why: tx(a.why, 80) })),
    obj, prefs: tx(p0.prefs, 600), eau: nb(p0.eau, 1000, 6000) || 2500, ...('eauMax' in p0 ? { eauMax: nb(p0.eauMax, 1000, 6000) || 0 } : {}), suivi: { whey: !!(p0.suivi && p0.suivi.whey), crea: !!(p0.suivi && p0.suivi.crea) }, famille: Math.round(nb(p0.famille, 1, 10) || 1), marges: {},
    repos: nb(p0.repos, 0, 600) == null ? 90 : Math.round(nb(p0.repos, 0, 600)), ...(p0.reposNotif === false ? { reposNotif: false } : {}), ...(p0.avatarMot === false ? { avatarMot: false } : {}), depart: ISO.test(p0.depart || '') ? p0.depart : TODAY,
  };
  if (p0.marges && typeof p0.marges === 'object') for (const k of ['mg', 'mm']) { const v = nb(p0.marges[k], 0.1, 5); if (v != null) profile.marges[k] = v; }
  if (p0.heures && typeof p0.heures === 'object') profile.heures = heuresBrutes({ heures: p0.heures });          // horaires des repas, remis d'aplomb
  if (ISO.test(p0.pause || '')) profile.pause = p0.pause;
  if (Array.isArray(p0.pauses)) profile.pauses = p0.pauses.filter(d => ISO.test(d || '')).slice(-10);

  const body = { v: 1, m: {}, b: {} }, c0 = (r.corps && typeof r.corps === 'object' ? r.corps : {});
  for (const d of Object.keys(c0.m || {})) { if (!ISO.test(d) || !c0.m[d]) continue; const m = {}, p = nb(c0.m[d].p, 30, 300), t = nb(c0.m[d].t, 40, 200); if (p != null) m.p = p; if (t != null) m.t = t; if (p != null || t != null) body.m[d] = m; }
  for (const d of Object.keys(c0.b || {})) { if (!ISO.test(d) || !c0.b[d]) continue; const v = nettoyerBilan(c0.b[d]); delete v.date; if (v.poids != null) { const src = tx(c0.b[d].src, 30); if (src) v.src = src; body.b[d] = v; } }

  const series = (a, avecOk) => (Array.isArray(a) ? a : []).slice(0, 12).map(s => { const y = { kg: nb(s && s.kg, 0, 999) || 0, reps: Math.round(nb(s && s.reps, 0, 200) || 0) }; if (avecOk) y.ok = !!(s && s.ok); return y; });
  const exos = a => (Array.isArray(a) ? a : []).slice(0, 40).map(e => ({ n: tx(e && e.n, 80).trim(), sets: series(e && e.sets, false) })).filter(e => e.n);
  const g0 = (r.programme && typeof r.programme === 'object' ? r.programme : {});
  const program = { v: 1, push: exos(g0.push), pull: exos(g0.pull), cardio: { type: tx(g0.cardio && g0.cardio.type, 30) || 'Vélo', min: Math.round(nb(g0.cardio && g0.cardio.min, 0, 300) || 20) } };

  const workouts = {}, s0 = (r.seances && typeof r.seances === 'object' ? r.seances : {});
  for (const id of Object.keys(s0).slice(0, 3000)) {
    const w = s0[id]; if (!IDOK.test(id) || !w || !ISO.test(w.date || '') || (w.type !== 'push' && w.type !== 'pull')) continue;
    const x = { id, date: w.date, type: w.type, done: !!w.done, t0: nb(w.t0, 0, 4e12) || 0, ex: (Array.isArray(w.ex) ? w.ex : []).slice(0, 40).map(e => ({ id: idOk(e && e.id), n: tx(e && e.n, 80).trim(), sets: series(e && e.sets, !w.done) })).filter(e => e.n) };
    const dur = nb(w.dur, 1, 600), t1 = nb(w.t1, 0, 4e12), feel = nb(w.feel, 1, 5);
    if (dur) x.dur = Math.round(dur); if (t1) x.t1 = t1; if (feel) x.feel = Math.round(feel); if (tx(w.note, 400)) x.note = tx(w.note, 400);
    if (w.cardio && typeof w.cardio === 'object') { x.cardio = { type: tx(w.cardio.type, 30) || 'Cardio', min: Math.round(nb(w.cardio.min, 0, 300) || 0) }; if (!w.done) x.cardio.ok = !!w.cardio.ok; }
    workouts[id] = x;
  }

  const aDe = (o, k) => typeof k === 'string' && Object.prototype.hasOwnProperty.call(o, k);
  const alims = a => (Array.isArray(a) ? a : []).filter(f => aDe(F, f)).slice(0, 30);                       // aliments connus, pour les ingrédients retirés
  const item = it => {
    if (!it || typeof it !== 'object') return null; const k = nb(it.k, 0, 5000); if (k == null) return null;
    const o = { id: idOk(it.id), n: tx(it.n, 120) || 'Aliment', k: Math.round(k), p: nb(it.p, 0, 500) || 0, g: nb(it.g, 0, 1000) || 0, l: nb(it.l, 0, 500) || 0, x: nb(it.x, 0.1, 10) || 1 };
    if (aDe(MEAL, it.mid)) o.mid = it.mid; const w = nb(it.w, 0, 10); if (w) o.w = w;
    const hr = typeof it.h === 'number' ? nb(it.h, 0, 1439) : null; if (hr != null) { o.h = Math.round(hr); if (it.tard === true) o.tard = true; }          // heure du repas, en minutes depuis minuit ; pris après son heure limite
    const ing = (Array.isArray(it.ing) ? it.ing : []).slice(0, 40).map(v => (Array.isArray(v) ? (aDe(F, v[0]) && nb(v[1], 0, 5000) ? (v[2] ? [v[0], nb(v[1], 0, 5000), 1] : [v[0], nb(v[1], 0, 5000)]) : null) : plusPropre([v])[0] || null)).filter(Boolean);
    if (ing.length) { o.ing = ing; const sans = alims(it.sans).filter(f => ing.some(v => Array.isArray(v) && !v[2] && v[0] === f)); if (sans.length && sans.length < ing.filter(v => Array.isArray(v) && !v[2]).length) o.sans = sans; }
    return o;
  };
  const days = {}, j0 = (r.journal && typeof r.journal === 'object' ? r.journal : {});
  for (const d of Object.keys(j0).slice(0, 5000)) {
    const j = j0[d]; if (!ISO.test(d) || !j || typeof j !== 'object') continue;
    const day = { date: d, meals: {} };
    for (const s of SLOTS.concat(['extra'])) { const a = (Array.isArray(j.meals && j.meals[s]) ? j.meals[s] : []).slice(0, 40).map(item).filter(Boolean); if (a.length) day.meals[s] = a; }
    const eau = nb(j.eau, 0, 10000), ec = nb(j.ec, 1000, 8000), pc = nb(j.pc, 20, 500); if (eau) day.eau = eau; if (eau && ec) day.ec = Math.round(ec); if (pc) day.pc = Math.round(pc); if (j.crea) day.crea = true; if (j.type === 'push' || j.type === 'pull' || j.type === 'repos') day.type = j.type;
    if (j.saute && typeof j.saute === 'object') { const sa = {}; for (const s of SLOTS) if (j.saute[s] && !day.meals[s]) sa[s] = true; if (Object.keys(sa).length) day.saute = sa; }          // repas sautés
    if (j.ci && typeof j.ci === 'object') { const ci = {}; for (const k of ['f', 'e', 'r']) { const v = nb(j.ci[k], 1, 5); if (v) ci[k] = Math.round(v); } if (Object.keys(ci).length) day.ci = ci; }
    if (j.sans && typeof j.sans === 'object') { const sa = {}; for (const s of SLOTS) { const v = j.sans[s]; if (v && typeof v === 'object' && aDe(MEAL, v.id) && Array.isArray(v.f)) { sa[s] = { id: v.id, f: alims(v.f) }; const pl = plusPropre(v.plus); if (pl.length) sa[s].plus = pl; } } if (Object.keys(sa).length) day.sans = sa; }     // ingrédients retirés ce jour-là
    days[d] = day;
  }

  const plan = { v: 1 }, m0 = (r.menus && typeof r.menus === 'object' ? r.menus : {});
  if (m0.sem && typeof m0.sem === 'object') { const sem = {}; for (const j of JOURS) { const dj = m0.sem[j]; if (!dj || typeof dj !== 'object') continue; const o = {}; for (const c of ['pdj', 'dej', 'col', 'cols', 'din']) if (typeof dj[c] === 'string' && Object.prototype.hasOwnProperty.call(MEAL, dj[c])) o[c] = dj[c]; if (Object.keys(o).length) sem[j] = o; } if (Object.keys(sem).length) plan.sem = sem; }
  if (m0.sans && typeof m0.sans === 'object') { const sa = {}; for (const id of Object.keys(m0.sans).slice(0, 200)) if (aDe(MEAL, id)) { const f = alims(m0.sans[id]); if (f.length) sa[id] = f; } if (Object.keys(sa).length) plan.sans = sa; }          // ta version des plats
  if (m0.plus && typeof m0.plus === 'object') { const pp = {}; for (const id of Object.keys(m0.plus).slice(0, 200)) if (aDe(MEAL, id)) { const pl = plusPropre(m0.plus[id]); if (pl.length) pp[id] = pl; } if (Object.keys(pp).length) plan.plus = pp; }             // ce que tu ajoutes à tes plats
  if (m0.shop && typeof m0.shop === 'object') {
    plan.shop = { ck: {}, extra: [] };
    for (const k of Object.keys(m0.shop.ck || {}).slice(0, 400)) if (k.length <= 60 && !/^(__proto__|constructor|prototype)$/.test(k) && m0.shop.ck[k]) plan.shop.ck[k] = true;
    for (const e of (Array.isArray(m0.shop.extra) ? m0.shop.extra : []).slice(0, 100)) if (e && tx(e.n, 60)) plan.shop.extra.push({ id: idOk(e.id), n: tx(e.n, 60), ck: !!e.ck });
  }
  const foods = { v: 1, list: (Array.isArray(r.mes_aliments && r.mes_aliments.list) ? r.mes_aliments.list : []).slice(0, MAX_MES).map(r0 => { const it = item(r0); if (!it) return null; const o = { id: it.id, n: it.n, k: it.k, p: it.p, g: it.g, l: it.l }, u = tx(r0.u, 30).trim(); if (u) o.u = u; return o; }).filter(Boolean) };
  const rang = { v: 1, w: {} }, w0 = (r.rangs && r.rangs.w && typeof r.rangs.w === 'object' ? r.rangs.w : {});
  for (const k of Object.keys(w0)) if (ISO.test(k) && Array.isArray(w0[k])) rang.w[k] = w0[k].slice(0, 6).map(x => Math.round(nb(x, 0, 7) || 0));
  if (r.rangs && r.rangs.r === REGLES_XP) { rang.r = REGLES_XP; rang.b = Math.round(nb(r.rangs.b, 0, 100000) || 0); }          // XP acquis avant le barème en cours ; une sauvegarde plus ancienne les recalcule
  const e0 = r.rangs && r.rangs.e; if (e0 && typeof e0 === 'object') rang.e = { d: ISO.test(e0.d || '') ? e0.d : null, n: Math.round(nb(e0.n, 0, 100000) || 0), m: Math.round(nb(e0.m, 0, 100000) || 0) };          // registre de la série d'eau
  return { profile, body, program, plan, foods, coach: null, rang, days, workouts };
}
ACTIONS.importer = () => openSheet('importer', {});
SHEETS.importer = s => {
  if (s.data) {
    const d = s.data, np = Object.keys(d.body.m).filter(k => d.body.m[k].p != null).length, nbil = Object.keys(d.body.b).length, ns = Object.values(d.workouts).filter(w => w.done).length, nj = Object.keys(d.days).length;
    return { t: 'Vérifie avant d’importer', back: 'import-retour', h: '<div class="rows" style="margin-top:8px"><div class="kv"><span>Carnet</span><b>' + esc(d.profile.prenom || 'sans prénom') + '</b></div><div class="kv"><span>Pesées</span><b class="num">' + np + '</b></div><div class="kv"><span>Bilans de composition</span><b class="num">' + nbil + '</b></div>'
      + '<div class="kv"><span>Séances terminées</span><b class="num">' + ns + '</b></div><div class="kv"><span>Jours de journal</span><b class="num">' + nj + '</b></div><div class="kv"><span>Programme</span><b class="num">' + d.program.push.length + ' Push, ' + d.program.pull.length + ' Pull</b></div></div>'
      + (S.profile ? '<p style="margin-top:12px;max-width:62ch">' + pill('warn', 'Cette sauvegarde remplacera les données de ce téléphone') + '</p><p class="hint" style="margin-top:6px">Exporte d’abord tes données actuelles si tu veux les garder.</p>' : ''),
      f: '<button class="btn line" data-a="close">Annuler</button><button class="btn" data-a="import-ok">Importer</button>' };
  }
  return { t: 'Importer une sauvegarde', h: '<p style="padding:10px 0;max-width:62ch">Choisis le fichier exporté depuis un autre carnet. Dans Claude : Réglages, puis « Exporter mes données ».</p>' + (s.msg ? '<p class="empty">' + esc(s.msg) + '</p>' : '')
    + '<label class="btn wide filebtn">Choisir le fichier<input type="file" accept=".json,application/json,text/plain" id="import-f" data-c="import-f"></label>'
    + '<div class="f" style="margin-top:20px"><label for="import-t">Ou colle ici le texte de la sauvegarde</label><textarea class="in" id="import-t" name="import-t" data-i="import-t" spellcheck="false">' + esc(s.txt || '') + '</textarea></div>', f: '<button class="btn line" data-a="import-lire">Lire ce texte</button>' };
};
function lireImport(txt) {
  const sh = SHEET; if (!sh || sh.name !== 'importer') return;
  try { if (!txt || txt.length > 8e6) throw new Error('taille'); sh.data = nettoyerImport(JSON.parse(txt)); sh.msg = ''; }
  catch (e) { sh.data = null; sh.msg = 'Ce fichier n’est pas une sauvegarde du carnet, ou il est abîmé.'; }
  renderSheet();
}
INPUTS['import-t'] = el => { SHEET.txt = el.value; };
CHANGES['import-f'] = async el => { const f = el.files && el.files[0]; el.value = ''; if (!f) return; const sh = SHEET; let t = ''; try { t = f.size > 8e6 ? '' : await f.text(); } catch (e) { t = ''; } if (SHEET === sh) lireImport(t); };
ACTIONS['import-lire'] = () => lireImport((SHEET.txt || '').trim());
ACTIONS['import-retour'] = () => { SHEET.data = null; renderSheet(); };
ACTIONS['import-ok'] = () => {
  const d = SHEET && SHEET.data; if (!d || Sync.mode !== 'local') return;
  for (const k of TOP) S[k] = d[k] || null;
  S.days = d.days; S.workouts = d.workouts;
  closeSheet(true); saveMirror(); XP_VU = null;          // un import n'est pas un gain d'XP
  TG = computeTargets(S.profile, S.body, TODAY); if (TG) LS.set('fj1:rangvu:' + Sync.key, rangEtat(S, TODAY).idx);     // pas d'annonce de rang pour des points déjà gagnés
  LS.set('fj1:serievu:' + Sync.key, null);          // ni d'annonce de série pour des jours déjà comptés
  UI.tab = 'accueil'; UI.top = true; render(); toast('Sauvegarde importée');
};

/* ---------- Événements et démarrage ---------- */
document.addEventListener('click', e => { const el = e.target.closest('[data-a]'); if (!el || el.disabled) return; const fn = ACTIONS[el.dataset.a]; if (fn) fn(el, e); });
document.addEventListener('change', e => { const el = e.target.closest('[data-c]'); if (el && CHANGES[el.dataset.c]) CHANGES[el.dataset.c](el, e); });
document.addEventListener('input', e => { const el = e.target.closest('[data-i]'); if (el && INPUTS[el.dataset.i]) INPUTS[el.dataset.i](el, e); });
document.addEventListener('submit', e => { e.preventDefault(); const f = e.target; if (f.dataset.f && FORMS[f.dataset.f]) FORMS[f.dataset.f](f); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && SHEET) closeSheet(); });
document.addEventListener('visibilitychange', () => {
  doigt = false; if (document.hidden) return;
  REPOS.ranger(); if (repos) { REPOS.veiller(); ticRepos(); }           // de retour dans l'appli : l'écran est de nouveau gardé allumé, le décompte se remet à l'heure
  if (isoOf(new Date()) !== TODAY || heureVue()) scheduleRender();
});
document.addEventListener('pointerdown', () => { doigt = true; REPOS.ranger(); }, true);
for (const ev of ['pointerup', 'pointercancel']) document.addEventListener(ev, () => { doigt = false; }, true);
$('#scroll').addEventListener('scroll', () => { defile = Date.now(); }, { passive: true });
setInterval(heureTic, 60000);

/* ---------- Rappels (appli installée) ----------
   Une appli web fermée ne peut pas sonner seule : un envoi programmé sur GitHub la réveille aux heures prévues, sans rien lui dire.
   C'est le téléphone qui choisit le message (voir sw.js), d'après l'état noté ici à chaque affichage : eau bue, cibles des jours à venir, séries.
   Le code d'abonnement (adresse de réveil de ce téléphone et clé d'envoi) ne quitte l'appareil que par le presse-papiers, pour être collé dans GitHub. */
const b64uOctets = s => Uint8Array.from(atob(String(s).replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const RAPPELS = {
  t: 0,
  adr: n => 'https://rang-s.invalid/' + n + '.json',
  possible() { return AUTONOME && 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window && 'caches' in window && !!(window.crypto && crypto.subtle); },
  conf() { const c = LS.get('fj1:rappels'); return c && c.k && c.k.d && c.k.x && c.k.y ? c : null; },
  actif() { const c = this.conf(); return !!(c && c.e) && this.possible() && Notification.permission === 'granted'; },
  async lire(n) { try { const r = await (await caches.open('etat-rang-s')).match(this.adr(n)); return r ? await r.json() : null; } catch (e) { return null; } },
  async ecrire(n, v) { try { const c = await caches.open('etat-rang-s'); if (v == null) await c.delete(this.adr(n)); else await c.put(this.adr(n), new Response(JSON.stringify(v), { headers: { 'content-type': 'application/json' } })); return true; } catch (e) { return false; } },
  /* Ce que le téléphone doit savoir pour choisir son message quand l'appli est fermée. */
  etat() {
    const cibles = {}; for (let i = 0; i < 10; i++) { const d = addDays(TODAY, i); cibles[d] = (S.days[d] && S.days[d].ec) || cibleEau(d); }
    const e = SERIES.eau, s = SERIES.sport;
    return { v: 1, maj: Date.now(), jour: TODAY, bu: e.bu, cibles, base: TG.eau, eau: { n: e.n, auj: e.auj }, sem: mondayOf(TODAY), faites: s.faites, prevues: s.prevues, sport: { n: s.n, auj: s.auj } };
  },
  noter() { clearTimeout(this.t); if (this.actif()) this.t = setTimeout(() => { if (!(SERIES && TG && S.profile)) return; this.ecrire('etat', this.etat()); this.ranger(); }, 500); },
  /* Une notification devenue fausse ne reste pas affichée : celle de l'eau quand la cible est atteinte, celle du sport quand la semaine est validée. */
  async ranger() { try { const reg = await navigator.serviceWorker.ready; for (const [tag, fini] of [['eau', SERIES.eau.auj], ['sport', SERIES.sport.auj]]) if (fini) for (const n of await reg.getNotifications({ tag })) n.close(); } catch (e) { /* rien à ranger */ } },
  /* Verres déclarés depuis une notification (« J'ai bu un verre ») : ajoutés au journal dès que l'appli est ouverte. */
  async reprendre() {
    if (!this.possible() || !S.profile || !TG || !canWrite()) return;
    const v = await this.lire('verres'); if (!v) return;
    let n = 0;
    for (const d of Object.keys(v)) {
      const k = Math.min(40, Math.round(+v[d]) || 0); if (!ISO.test(d) || k < 1) continue;
      const haut = cibleJour(TG, typeOf(d)).eauMax || 10000, avant = (S.days[d] && S.days[d].eau) || 0, apres = Math.max(avant, Math.min(haut, avant + k * 250));          // avec une fourchette, rien ne se compte au-delà du plafond
      if (apres > avant && mutate('days/' + d, day => { day.eau = apres; day.ec = day.ec || cibleEau(d); })) n += Math.round((apres - avant) / 250);
    }
    await this.ecrire('verres', null);
    if (n) toast(pl(n, 'verre ajouté', 'verres ajoutés') + ' depuis tes notifications');
  },
  code() { const c = this.conf(); return c && c.e ? btoa(JSON.stringify({ v: 1, e: c.e, k: c.k })) : ''; },
  /* Au démarrage : l'abonnement existe-t-il toujours ? S'il a changé, le code à coller dans GitHub aussi. */
  async verifier() {
    const c = this.conf(); if (!c || !c.e || !this.possible()) return;
    try {
      const abo = await (await navigator.serviceWorker.ready).pushManager.getSubscription();
      if (abo && abo.endpoint === c.e) return;
      c.e = abo ? abo.endpoint : null; c.change = Date.now(); LS.set('fj1:rappels', c);
      scheduleRender();                                                // l'accueil le signale sous les séries, tant que ce n'est pas réglé
    } catch (e) { /* vérification impossible pour l'instant */ }
  },
};
function reglagesRappels(sh) {
  let h = '<h3 style="margin-top:22px">Rappels sur ce téléphone</h3>';
  if (!RAPPELS.possible()) return h + '<p class="hint" style="margin-top:4px;max-width:62ch">Les rappels demandent l’appli installée sur un téléphone Android et ouverte depuis son icône.</p>';
  const c = RAPPELS.conf(), msg = sh.rpMsg || '';
  if (Notification.permission === 'denied') return h + '<p class="hint" style="margin-top:4px;max-width:62ch">Les notifications de Rang S sont bloquées sur ce téléphone. Autorise-les dans les réglages du téléphone (Applications, Rang S, Notifications), puis reviens ici.</p>';
  if (!RAPPELS.actif()) return h + '<p class="hint" style="margin-top:4px;max-width:62ch">Rang S peut te prévenir quand il te reste de l’eau à boire, le soir quand ta série du jour est en jeu, et le vendredi s’il te manque une séance.' + (c && c.change ? ' L’abonnement de ce téléphone a expiré : réactive les rappels, puis recopie le nouveau code dans GitHub.' : '') + '</p>'
    + '<p class="hint" id="r-rp-msg" role="status">' + esc(msg) + '</p><div class="acts"><button class="btn line" data-a="rappels-on">' + ic('bell', 's') + 'Activer les rappels</button></div>';
  if (sh.rpRecu === undefined) { sh.rpRecu = null; RAPPELS.lire('recu').then(r => { if (SHEET === sh) { sh.rpRecu = (r && r.t) || 0; if (sh.rpRecu) renderSheet(); } }); }
  const recu = sh.rpRecu ? new Date(sh.rpRecu) : null;
  return h + '<p class="hint" style="margin-top:4px;max-width:62ch">Ce téléphone accepte les notifications de Rang S. ' + (recu ? 'Dernier rappel reçu le ' + fmtJ(isoOf(recu), { weekday: 'long', day: 'numeric', month: 'long' }) + ' à ' + String(recu.getHours()).padStart(2, '0') + ' h ' + String(recu.getMinutes()).padStart(2, '0') + '.' : 'Aucun rappel reçu pour l’instant.') + '</p>'
    + '<div class="acts"><button class="btn line sm" data-a="rappels-essai" data-q="eau">Essayer : eau</button><button class="btn line sm" data-a="rappels-essai" data-q="serie">Essayer : série</button><button class="btn line sm" data-a="rappels-essai" data-q="sport">Essayer : sport</button></div>'
    + '<p class="hint" style="margin-top:14px;max-width:62ch">Pour que les rappels arrivent quand l’appli est fermée, copie ce code et colle-le dans GitHub, dans un secret nommé <b>RAPPELS</b>.' + (c.change ? ' <b>Le code a changé</b> : recopie-le.' : '') + ' Il ne sert qu’à réveiller cette appli. Garde-le pour toi.</p>'
    + '<p class="hint" id="r-rp-msg" role="status">' + esc(msg) + '</p><div class="acts"><button class="btn sm" data-a="rappels-code">Copier le code</button><button class="btn quiet sm" data-a="rappels-off">Désactiver les rappels</button></div>';
}
const direRappels = m => { if (SHEET && SHEET.name === 'reglages') { SHEET.rpMsg = m; renderSheet(); } };
ACTIONS['rappels-on'] = async () => {
  if (!RAPPELS.possible()) return;
  try {
    const perm = await Notification.requestPermission();
    if (perm !== 'granted') return direRappels(perm === 'denied' ? '' : 'Autorisation non donnée : touche « Autoriser » quand le téléphone le demande.');
    direRappels('Activation en cours…');
    const reg = await navigator.serviceWorker.ready;
    let c = RAPPELS.conf();
    if (!c) { const paire = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign']), j = await crypto.subtle.exportKey('jwk', paire.privateKey); c = { k: { d: j.d, x: j.x, y: j.y } }; }
    const pub = Uint8Array.from([4, ...b64uOctets(c.k.x), ...b64uOctets(c.k.y)]);
    let abo = await reg.pushManager.getSubscription();
    const meme = abo && abo.options && abo.options.applicationServerKey && String(new Uint8Array(abo.options.applicationServerKey)) === String(pub);
    if (abo && !meme) { await abo.unsubscribe(); abo = null; }
    if (!abo) abo = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: pub });
    c.e = abo.endpoint; c.t = Date.now(); delete c.change; LS.set('fj1:rappels', c);
    RAPPELS.noter(); scheduleRender(); direRappels('Rappels activés sur ce téléphone. Il reste à coller le code dans GitHub.');
  } catch (e) { direRappels('Activation impossible pour l’instant. Vérifie ta connexion, puis réessaie.'); }
};
ACTIONS['rappels-essai'] = async el => {
  try {
    if (SERIES && TG) await RAPPELS.ecrire('etat', RAPPELS.etat());
    const reg = await navigator.serviceWorker.ready; reg.active.postMessage({ rappels: 'essai', quoi: el.dataset.q === 'eau' ? true : el.dataset.q });
    const q = el.dataset.q, s = SERIES || {};
    direRappels(q === 'sport' && s.sport && s.sport.auj ? 'Ta semaine de sport est déjà validée : pas de rappel à montrer.' : q === 'serie' && s.eau && (s.eau.auj || !s.eau.n) ? (s.eau.auj ? 'Ta cible d’eau est atteinte : le rappel de série ne partirait pas ce soir.' : 'Pas de série en cours : c’est le rappel d’eau habituel qui s’affiche.') : 'Notification envoyée : regarde en haut de ton écran.');
  } catch (e) { direRappels('Essai impossible pour l’instant.'); }
};
ACTIONS['rappels-code'] = async () => {
  const code = RAPPELS.code(); if (!code) return;
  try { await navigator.clipboard.writeText(code); const c = RAPPELS.conf(); if (c.change) { delete c.change; LS.set('fj1:rappels', c); scheduleRender(); } direRappels('Code copié. Colle-le dans GitHub, dans le secret RAPPELS.'); }
  catch (e) { openSheet('texte', { t: 'Code des rappels', txt: code }); }
};
ACTIONS['rappels-off'] = () => confirmer('Désactiver les rappels ?', 'Ce téléphone ne recevra plus de notification de Rang S. Tes séries continuent dans l’appli.', 'Désactiver', async () => {
  try { const abo = await (await navigator.serviceWorker.ready).pushManager.getSubscription(); if (abo) await abo.unsubscribe(); } catch (e) { /* déjà désabonné */ }
  try { localStorage.removeItem('fj1:rappels'); } catch (e) { /* rien */ }
  for (const n of ['etat', 'envois', 'recu']) await RAPPELS.ecrire(n, null);
  toast('Rappels désactivés'); if (SHEET && SHEET.name === 'reglages') renderSheet();
});

function start(saved) {
  $('#gear').innerHTML = ic('settings');
  $('#tabs').innerHTML = TABS.map(t => '<button data-a="go" data-tab="' + t[0] + '">' + ic(t[2]) + '<span>' + t[1] + '</span></button>').join('');
  if (saved && saved.ui) for (const k of Object.keys(UI)) if (saved.ui[k] !== undefined) UI[k] = saved.ui[k];
  const h = location.hash.replace('#', ''); if (TABS.some(t => t[0] === h)) UI.tab = h;
  render(); initSync(); initAI();
  PHOTOS.charger().then(() => { if (PHOTOS.ok) scheduleRender(); });
  if (AUTONOME) demarrerAppli();
}
/* Appli installée : fonctionnement hors ligne, stockage durable, proposition d'installation. */
function demarrerAppli() {
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); INSTALL = e; if (SHEET && SHEET.name === 'reglages') renderSheet(); });
  window.addEventListener('appinstalled', () => { INSTALL = null; toast('Rang S est installé sur ton écran d’accueil'); });
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch (e) { /* non géré */ }
  try { if (sessionStorage.getItem('fj1:maj')) { sessionStorage.removeItem('fj1:maj'); setTimeout(() => toast('Rang S est à jour : version du ' + VERSION + '.'), 500); } } catch (e) { /* stockage de session indisponible */ }
  if (!('serviceWorker' in navigator) || !(location.protocol === 'https:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname))) return;
  const avait = !!navigator.serviceWorker.controller; let fait = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!avait || fait || MAJ.enCours) return; fait = true;            // une nouvelle version vient de s'activer (demandée par le bouton des Réglages : c'est lui qui recharge)
    if (!SHEET && !typing() && !brouillon()) location.reload(); else toast('Nouvelle version prête : elle s’affichera à la prochaine ouverture.');
  });
  navigator.serviceWorker.register('sw.js').catch(() => { /* hors ligne ou navigation privée : l'appli marche quand même */ });
  // rappels : verres déclarés depuis une notification, ouverture sur la bonne rubrique, abonnement toujours valable
  navigator.serviceWorker.addEventListener('message', e => { const d = e.data || {}; if (d.rappels === 'verres') RAPPELS.reprendre(); else if (d.rappels === 'ouvrir' && !SHEET) { if (d.tag === 'pause') { if (UI.tab !== 'sport') { UI.sport = 'seance'; go('sport'); } } else if (!brouillon()) go(d.tag === 'sport' ? 'sport' : 'accueil'); } });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) RAPPELS.reprendre(); });
  setTimeout(() => { RAPPELS.reprendre(); RAPPELS.verifier(); if (!repos) REPOS.dire({ stop: true }); }, 900);          // appli rouverte : une annonce de repos restée affichée n'a plus cours
}
if (window.claude && window.claude.hot && window.claude.hot.snapshot) window.claude.hot.snapshot(() => ({ ui: { tab: UI.tab, repas: UI.repas, sport: UI.sport, corps: UI.corps, jour: UI.jour, menuJour: UI.menuJour, plage: UI.plage, exo: UI.exo } }));
if (window.claude && window.claude.hot && window.claude.hot.ready) window.claude.hot.ready(start); else start((window.claude && window.claude.hot && window.claude.hot.data) || {});
