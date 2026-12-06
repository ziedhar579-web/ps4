# CHANGELOG — SISKYL GOLD HOST

## build `sis3` — 2026-12-06 — audit & finalisation

### Corrigé (critique)
- **`jb.js`** : `say()` inexistante dans le refus 14.04 → `ReferenceError` → boucle de rechargement (22 navigations / 4 s observées). Remplacée par `mark(...)`.
- **`jb.js`** : le `finally` écrasait le refus firmware après un `return`. Ajout du drapeau `refused` + garde-fou `if (!refused) finishUI(payloadRunning)`.
- **`jb.js`** : `adviseRestart()` inexistante dans le chemin d'erreur → remplacée par `notify(...)`.
- **`jb.js`** : le flag `sessionStorage.fb_jb_done` n'est plus traité comme preuve de jailbreak ; il est ignoré et journalisé.

### Corrigé (sécurité)
- **`jb.html`** : `innerHTML` alimenté par l'User-Agent (firmware) → remplacé par `setTitleFw()` en `textContent` / `createTextNode` avec filtrage `[^0-9.]`.
- **`jb.html`** : `list.innerHTML = ''` → suppression sûre des nœuds enfants.

### Corrigé (honnêteté de l'interface)
- `#msg` affichait `DONE` en dur → `Prêt` au chargement, `role="status" aria-live="polite"`.
- Libellé de chaîne : « Afterglow » uniquement pour 13.52 / 14.00 / 14.02, sinon « aucune ».
- Indice payload : « Aucun payload pour ce firmware » hors périmètre.

### Ajouté
- **Barrière firmware** dans `jb.js` : `SUPPORTED_FW = {13.52, 14.00, 14.02}`. Tout autre firmware (dont 14.04 et les entrées legacy sans binaires) est refusé avant la moindre écriture. Échappatoire manuelle documentée : `?legacy=1`.
- **`diag.html`** : diagnostic navigateur en lecture seule (environnement, résolution, 13 ressources testées, erreurs JS, journal, copie du rapport). Limites affichées : impossible de lire le firmware exact ni de détecter GoldHEN depuis une page web.
- **`tests/run_tests.py`** : suite de tests réelle (syntaxe, HTTP, pages, liens, responsive, matrice firmware) + `tests/report.json`.
- **`AUDIT.md`**, **`CHANGELOG.md`**, **`TESTS.md`**.
- Lien « diagnostic » dans le pied de page.

### Modifié (fiabilité / cache)
- Imports ES versionnés `?v=sis3` (`mem.js`, `int64.js`, `afterglow.js`).
- `BUILD = "sis3"` dans `afterglow.js` ; fetch binaires en `cache: "no-store"` + `_=sis3`.
- Pied de page : `build sis3` visible.

### Modifié (interface / accessibilité)
- Thème converti vert → **noir & or** (`#ffc94a` / `#0b0b0b`) sur `jb.html` et `index.html`, structure et IDs inchangés.
- Contour de focus visible sur boutons (navigation manette/clavier).
- Media queries `max-width:760px` et `max-height:520px`.
- Toasts repositionnés en bas pendant `running` / `fail`.

### Inchangé (volontairement)
- Chaîne Afterglow et payload `kylian.bin` (travail communautaire, non réécrit).
- Entrées legacy de `ps4_offsets.js` (conservées, neutralisées par la barrière).
- `document.write` (astuce de page blanche historique).
- `.nojekyll`.

---

## build `sis2`
- Correctif cache : modules versionnés + `no-store` sur payload/patchset.

## build précédent
- Cohérence 14.04 non supporté.
- Retrait de l'AppCache (source de version périmée) + serveur `no-store`.
