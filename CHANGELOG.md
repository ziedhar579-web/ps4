# CHANGELOG — SISKYL GOLD HOST

## build `sis3` — 2026-12-06 — audit & finalisation


### Corrigé (cause racine « ça ne marche pas sur PS4 »)
- **`jb.html` chargeait `jb.js` en `type="module"`** : le navigateur PS4 (WebKit ancien) ne supporte pas les modules ES, donc la chaîne ne s'exécutait **jamais**. Ajout d'un **bundle ES5 `jb.legacy.js`** (esbuild + Babel, cible IE11, polyfills core-js + regenerator + whatwg-fetch), chargé automatiquement quand le support modules n'est pas prouvé ou que l'User-Agent est une PS4. Validé `es-check es5`.
- **Boucle de rechargement** : 18 rechargements en 9 s sur UA PS4. Ajout de `__fbSafeReload()` (3 rechargements max / 30 s, puis blocage + message), `LIMIT` 10 → 2, délai 100 ms → 1 500 ms, message `ECHEC` explicite.
- **Chien de garde 120 s** : plus d'écran figé sur « Jailbreaking ».
- **Erreurs visibles** : `window.onerror` + `unhandledrejection` affichent le message et la ligne à l'écran.
- **Double instance de `core.js`** (`?v=29` vs `?v=28`) : deux états de leaker séparés. Unifié en `?v=29`.
- **Script externe injecté** (`sites.super.myninja.ai/...`) retiré de `diag.html` : plus aucune dépendance réseau tierce.

### Ajouté (diagnostic)
- `diag.html` : lignes « Modules ES », « Bundle utilisé », `async/await`, `BigInt`, `Symbol`, `Proxy`, `fetch`, `WebAssembly` — permet à l'utilisateur de rapporter ce que sa console supporte réellement.
- `jb.legacy.js` ajouté aux vérifications de fichiers et aux tests HTTP (20 ressources).
- `tests/legacy_check.py` : test réel du chemin PS4 (bundle ES5).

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

## build `sis4` — 2026-12-06 — instrument de diagnostic + correctifs d'honnêteté

### Ajouté
- **`trace.html` + `trace-prim.js`** : page de diagnostic en lecture seule pour la console. Elle affiche (1) les capacités réelles du moteur (modules ES, Promise, fetch, Symbol, Proxy, BigInt, WebAssembly, Worker, stockage), (2) le résultat du téléchargement de chaque fichier du host (`no-store`), (3) un bouton « Tester le primitif » qui exécute réellement le userland WebKit et rend un journal étape par étape, avec un délai de 10 s qui explique l'absence de réponse. Bouton « Copier le rapport » pour transmission.
- `tests/ps4_webkit_run.py` : lance `jb.html` dans **WebKit** avec un User-Agent PS4, clique sur Start et capture état final, erreurs de page et requêtes échouées.

### Corrigé
- **Faux « Almost done » sur un firmware refusé** : le `finally` émettait `PROOF-SUMMARY-FINAL` (tag contenant `FINAL` → libellé « Almost done ») même après un refus. Le marqueur n'est plus émis quand `refused` est vrai, et `#status` est forcé à « Non pris en charge » après `__fbShowRetry()`.
- **Cache du bundle** : `?v=sis3` → `?v=sis4` partout (jb.html, jb.js, afterglow.js, index.html, trace.html), pour que la PS4 ne rejoue pas l'ancien `jb.legacy.js` mis en cache.
- **`index.html`** redirige maintenant vers `jb.html?v=sis4` (avant : `jb.html` sans version, donc cache navigateur possible).

### Vérifié (réel, WebKit + UA PS4)
- `jb.legacy.js` est bien chargé et exécuté (il apparaît dans `document.scripts`), zéro erreur de page, zéro requête en échec.
- 13.52 / 14.02 : la chaîne démarre puis affiche `ECHEC` + explication (le primitif échoue sur le WebKit *moderne* du test, ce qui est attendu et documenté).
- 14.04 : refus immédiat, statut « Non pris en charge », aucune écriture.
- Suite complète : **0 échec**, 22/22 ressources en 200.

### Limite inchangée
- Aucun test sur console physique. `trace.html` existe précisément pour obtenir ce résumé depuis la console de l'utilisateur.
