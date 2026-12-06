# AUDIT — SISKYL GOLD HOST

**Projet audité :** `https://ziedhar579-web.github.io/ps4/jb.html`
**Développeur / auteur du host :** Zied Har (`X-F1REBALL-X`)
**Audit réalisé le :** 2026-12-06
**Version livrée :** build `sis3`
**Périmètre :** 35 fichiers du dépôt local `SISKYL-GoldHEN-Host` (HTML, CSS, JS, JSON/config, binaires, scripts, assets, documentation).

> Règle appliquée pendant tout l'audit : aucun résultat n'a été simulé, aucune preuve n'a été fabriquée, aucune version n'a été déclarée compatible sans documentation vérifiable ou test réel. Les tests décrits dans `TESTS.md` ont réellement été exécutés sur cette machine (Chromium + Playwright + serveur HTTP local). **Aucun test n'a été effectué sur une console PS4 physique** : les lignes concernées sont explicitement marquées « non testé sur console ».

---

## 1. Méthode

1. **Inventaire** complet du dépôt (local et déployé) : 35 fichiers listés et classés.
2. **Lecture statique** de tous les modules JavaScript (`node --check` + ESLint), des pages HTML, du CSS embarqué et des fichiers de configuration.
3. **Recherche ciblée** des motifs dangereux : `innerHTML`, `eval`, `document.write`, `new Function`, injections depuis l'User-Agent, télémetrie réseau.
4. **Vérification firmware** indépendante : lecture de la source communautaire de référence (ConsoleMods Wiki, `PS4:Exploit_Chart`) et confrontation avec le code du host.
5. **Tests réels** : serveur HTTP local, 19 ressources vérifiées, 3 pages chargées dans Chromium avec détection des erreurs console / `pageerror` / 4xx, 5 résolutions, matrice firmware avec User-Agents PS4 réels.
6. **Correction** des défauts trouvés, puis **nouvelle passe de tests** jusqu'à 0 échec.

---

## 2. Défauts trouvés et corrigés

### 2.1 `say is not defined` dans le refus 14.04 — **critique**

Dans `jb.js`, le bloc de refus du firmware 14.04 appelait une fonction `say()` qui n'existe pas dans ce module (elle existe dans `afterglow.js`, pas dans `jb.js`). Résultat : `ReferenceError` → capture par le `catch` global → `finishUI(false)` → déclenchement de la boucle de rechargement automatique. Observé via Playwright : **22 navigations en 4 secondes**.

**Correction :** remplacement par les appels `mark(...)` réellement disponibles :

```js
mark("FIRMWARE", fwKey + " : " + NO_PUBLIC_EXPLOIT[fwKey]);
mark("FIRMWARE", "supported=13.52,14.00,14.02");
```

**Preuve après correction :** 0 rechargement, message final `NON PRIS EN CHARGE`, `body.class = fail`.

### 2.2 Le `finally` écrasait le refus honnête — **critique**

Le bloc `finally` de la chaîne exécutait `finishUI(payloadRunning)` **même après un `return`**. Il remplaçait donc le refus firmware par un « échec » générique et rappelait `__fbOnSoftFail()` → `location.reload()`.

**Correction :** ajout d'un drapeau `refused`, positionné sur tous les chemins de refus, et garde-fou dans le `finally` :

```js
let allDone = false, refused = false, jailbroken = false;
...
try {
  /* Le finally s'exécute même après un `return` : sans ce garde-fou il
     écrasait le refus firmware par un finishUI(false) qui déclenchait en
     plus la boucle de rechargement automatique. */
  if (!refused) finishUI(payloadRunning);
} catch (eUI) {}
```

**Preuve :** test Playwright 14.04 → `msg = NON PRIS EN CHARGE`, `body = fail`, aucun `pageerror`, aucune navigation supplémentaire.

### 2.3 `innerHTML` alimenté par l'User-Agent — **sécurité**

`jb.html` construisait le titre de la page avec `innerHTML` en y injectant le firmware extrait de `navigator.userAgent`. Un User-Agent forgé pouvait injecter du HTML.

**Correction :** fonction `setTitleFw()` qui n'utilise que `textContent` / `createTextNode` et filtre la valeur (`[^0-9.]`, 8 caractères max) :

```js
function setTitleFw(el, fw) {
  if (!el) return;
  var safe = String(fw || '').replace(/[^0-9.]/g, '').slice(0, 8);
  if (!safe) return;
  while (el.firstChild) el.removeChild(el.firstChild);
  var wk = document.createElement('span');
  wk.className = 'wk'; wk.textContent = 'PS4';
  el.appendChild(wk);
  el.appendChild(document.createTextNode(' ' + safe + ' Jailbreak'));
}
```

`list.innerHTML = ''` a également été remplacé par `while (list.firstChild) list.removeChild(list.firstChild);`.

### 2.4 « DONE » codé en dur + session-flag traité comme preuve — **trompeur**

- Le paragraphe d'état contenait `<p id="msg">DONE</p>` : la page affichait « DONE » avant même le moindre essai.
- `sessionStorage.getItem("fb_jb_done") === "1"` était interprété comme « déjà jailbreaké », alors qu'un simple flag de session ne prouve rien sur l'état du noyau.

**Correction :** `#msg` vaut désormais `Prêt` au chargement (`role="status" aria-live="polite"`). Le flag de session est ignoré et journalisé :

```js
if (sessionStorage.getItem("fb_jb_done") === "1") {
  mark("AFTERGLOW-SKIP", "session flag ignored -- kernel state is re-verified by the chain");
}
```

Aucun bouton n'affiche « DONE » ou « JAILBROKEN » sans résultat réellement rapporté par la chaîne.

### 2.5 `adviseRestart` inexistante — **robustesse**

Le chemin d'erreur appelait `adviseRestart(...)`, fonction absente → nouvelle exception dans le gestionnaire d'erreur. Remplacée par `notify("Erreur", "La chaîne a levé une exception. Rien de plus ne sera tenté.", "bad", 9000)`.

### 2.6 Firmwares « legacy » lançant une chaîne qui finit en 404 — **intégrité**

`ps4_offsets.js` contient des entrées historiques (12.00, 12.50, 13.02, 13.50) qui pointent vers des binaires **non livrés** (`1200.bin`, `1250.bin`, `1302.bin`, `1350.bin`, `payload2.bin`, `hen.bin`). Lancer la chaîne sur ces firmwares produisait des 404 en milieu de parcours.

**Correction :** barrière firmware explicite dans `jb.js` :

```js
const SUPPORTED_FW = { "13.52": 1, "14.00": 1, "14.02": 1 };
if (!SUPPORTED_FW[fwKey] && params.get("legacy") !== "1") {
  const isPs4 = /PlayStation\s*4/i.test(navigator.userAgent || "");
  const why = isPs4
    ? "Ce host ne livre la chaine complete que pour 13.52, 14.00 et 14.02. Aucune ecriture n'a ete faite sur la console."
    : "Navigateur non-PS4 detecte : rien a exploiter ici. Ouvre ce lien dans le navigateur de la PS4 (13.52 / 14.00 / 14.02).";
  state("firmware " + fwKey + " non pris en charge", "bad");
  mark("FIRMWARE", "NOT-SHIPPED " + fwKey);
  notify("Firmware " + fwKey + " non pris en charge", why, "bad", 12000);
  mark("FIRMWARE", why);
  allDone = true; refused = true; finishUI(false, "refuse"); return;
}
```

Le paramètre `?legacy=1` reste une échappatoire manuelle documentée, mais elle n'est jamais utilisée par défaut.

### 2.7 Libellé de chaîne faux sur firmware non supporté — **honnêteté UI**

L'interface affichait « Afterglow » comme chaîne active quel que soit le firmware, y compris 14.04.

**Correction :** le libellé dépend désormais du firmware :

```js
var chainLabel = CHAIN;
if (fw && fw !== '-') {
  chainLabel = (fw === '13.52' || fw === '14.00' || fw === '14.02') ? CHAIN : 'aucune';
}
```

et l'indice payload devient « Aucun payload pour ce firmware » hors périmètre.

### 2.8 Cache navigateur servant une ancienne version — **fiabilité**

Les modules ES et les binaires pouvaient être servis depuis le cache PS4 après mise à jour du host.

**Correction (build `sis3`) :** imports versionnés (`?v=sis3`), `BUILD = "sis3"` dans `afterglow.js`, et fetch binaires en `cache: "no-store"` + paramètre `_=sis3`. Le pied de page affiche `build sis3` pour permettre de vérifier visuellement la version réellement chargée.

### 2.9 Accessibilité / navigation — **interface PS4**

- Ajout de `role="status"` + `aria-live="polite"` sur `#msg` et `#status`.
- Ajout d'un contour de focus visible (`outline: 3px solid #fff`) sur `button`, `#run`, `.mini`, `.opt`, `.hi-chip` — indispensable pour la navigation manette/clavier.
- Ajout de media queries `max-width:760px` et `max-height:520px` (le navigateur PS4 peut avoir une zone utile réduite).
- Toast repositionné en bas quand `body.running` / `body.fail` pour ne pas masquer le bouton.

### 2.10 Thème non conforme — **charte**

Le thème était vert fluo. Conversion complète en **noir & or** (`#ffc94a` sur `#0b0b0b`), sans toucher aux identifiants, à la structure ni aux fonctionnalités. `index.html` (page de redirection) aligné sur le même thème.

### 2.11 Absence de diagnostic — **demande explicite**

Création de `diag.html`, page **lecture seule** (voir §5).

---

## 2 bis. Cause racine du « ça ne marche pas sur PlayStation » — trouvée et corrigée

**Symptôme rapporté :** le lien s'ouvre sur PS4, mais le host ne fait rien.

**Cause réelle, vérifiée dans le code :** `jb.html` chargeait la chaîne avec

```js
s.type = 'module';
s.src  = './jb.js?v=sis3';
```

`jb.js` est un module ES qui utilise `import`, `async/await`, `padStart`, `URLSearchParams` et `import()` dynamique. Le navigateur de la PS4 est un WebKit ancien qui **ne supporte pas les modules ES** : le script n'était donc **jamais exécuté**. Aucune erreur visible (le navigateur PS4 n'a pas de console), écran figé sur « Preparing… ». C'est exactement le comportement décrit par l'utilisateur.

**Correction apportée :**

1. **Bundle ES5 autonome** `jb.legacy.js` (782 Ko) généré par esbuild + Babel (`@babel/preset-env`, cible IE11), avec polyfills ciblés (`core-js` : Promise, Map/Set, `padStart`, `URLSearchParams`, `Array.from`, `Object.assign`…, `regenerator-runtime`, `whatwg-fetch` pour `fetch` en XHR, `globalThis`).
   - Les littéraux BigInt (`0xffffffffn`) ont été convertis en `BigInt("0xffffffff")` pour rester parsables en ES5.
   - `Symbol`, `Proxy` et `BigInt` ne sont **pas** polyfillés : l'exploit WebKit les exige nativement et les vérifie lui-même (`typeof BigInt !== "function"`). Un faux Symbol casserait l'exploit.
   - Validé par `es-check es5` : **aucune erreur de version ES**.
2. **Détection à l'exécution** dans `jb.html` : si le moteur ne prouve pas le support modules (`'noModule' in script`) ou si l'User-Agent est une PS4, le host charge `jb.legacy.js` en script classique ; sinon il garde `jb.js` (modules, plus léger).
3. **Erreurs visibles** : `window.onerror` + `unhandledrejection` affichent désormais le message à l'écran (`ERREUR` + texte + ligne). Le navigateur PS4 n'ayant pas de console, c'était indispensable pour diagnostiquer.
4. **Diagnostic enrichi** : `diag.html` affiche « Modules ES : supportés / NON supportés », « Bundle utilisé : jb.js / jb.legacy.js », et la présence de `BigInt`, `Symbol`, `Proxy`, `fetch`, `WebAssembly`. L'utilisateur peut ainsi rapporter précisément ce que sa console supporte.

**Preuve de non-régression :** avec un User-Agent PS4, seuls `jb.legacy.js` est demandé (aucun `jb.js`, aucun 404) ; la page détecte « PlayStation 4 », le firmware 13.52, la chaîne Afterglow, et affiche la notification « PlayStation 4 détectée ». En User-Agent desktop, les modules `jb.js` + `core.js` + `mem.js` + `int64.js` + `ps4_offsets.js` sont chargés normalement.

### 2 bis.1 Boucle de rechargement — corrigée

Trois mécanismes indépendants appelaient `location.reload()` (retry de lecture dans `jb.js`, soft-fail de la page, route-leak). Mesuré : **18 rechargements en 9 s** avec un User-Agent PS4, et **8 en 3 s** en desktop — la console semblait « ne pas marcher » et martelait le réseau.

Corrections :
- `window.__fbSafeReload(why)` : budget de **3 rechargements max par 30 s**, compteur en `sessionStorage`. Au-delà, le rechargement est **bloqué** et un message explique qu'il faut éteindre complètement la console.
- Tous les `location.reload()` de `jb.js` et `jb.html` passent par ce garde-fou.
- `LIMIT` des auto-retries de la page ramené de **10 à 2**, délai de rechargement porté de 100 ms à **1 500 ms** (le joueur voit le message).
- Au-delà de la limite : `#msg = ECHEC`, message détaillé, toast, bouton rendu au joueur.
- **Chien de garde 120 s** : si la chaîne reste sur « running » sans rendre la main, un message clair s'affiche au lieu d'un écran figé.

**Preuve après correction :** 3 chargements réels en 9 s (au lieu de 18), puis arrêt propre.

### 2 bis.2 Double instance de `core.js` — corrigée

`jb.js` importait `core.js?v=29` tandis que `mem.js` importait `core.js?v=28`. Deux URL différentes = **deux instances de module distinctes**, donc deux états de leaker séparés. Unifié en `?v=29` : une seule instance partagée.

---

## 3. Points examinés et volontairement NON modifiés

| Élément | Pourquoi il reste tel quel |
|---|---|
| `document.write` (astuce de page blanche) | Comportement historique du host PS4 ; le retirer casserait le flux. Documenté comme point de vigilance. |
| `typeof A !== "undefined"` dans `afterglow.js` | Faux positif ESLint : `A` est bien protégé par le `typeof`. Aucun changement. |
| Entrées legacy de `ps4_offsets.js` (12.00 → 13.50) | Conservées pour référence historique, mais neutralisées par la barrière firmware. Suppression = perte d'information. |
| `.nojekyll` (0 octet) | Nécessaire à GitHub Pages pour ne pas passer par Jekyll. Fichier vide normal. |
| La chaîne Afterglow elle-même | Non réécrite : elle vient du travail communautaire. L'audit ne prétend pas créer un exploit ; il vérifie l'intégration. |
| `kylian.bin` (payload GoldHEN v2.4b18.14) | Binaire tiers non modifié ; hash et taille vérifiés (298 776 octets). |

---

## 4. Compatibilité firmware — état réel, sans extrapolation

Source communautaire de référence : **ConsoleMods Wiki — `PS4:Exploit_Chart`**, révision 99087, consultée le 2026-12-06. Citation textuelle de la ligne 14.04 :

> « 14.04 | No public userland exploit exists for the recent/latest firmware. | No public kernel exploit exists for the recent/latest firmware | Sell console, or stay. »

| Firmware | Userland documenté | Kernel documenté | Statut dans ce host | Preuve | Testé sur console ? |
|---|---|---|---|---|---|
| **13.52** | Slopkit | Relapse / Afterglow | Chaîne complète livrée (Slopkit → Afterglow → Kylian) | ConsoleMods + tables `ps4_offsets.js` + `patchset-1352.bin` présent | **Non** |
| **14.00** | Slopkit / BD-JB | Prolapse / Bonk / Afterglow | Chaîne complète livrée | ConsoleMods + `patchset-1400.bin` présent | **Non** |
| **14.02** | Slopkit | Afterglow | Chaîne complète livrée | ConsoleMods + `patchset-1402.bin` présent | **Non** |
| **14.04** | **Aucun exploit public** | **Aucun exploit public** | **Refus explicite, zéro écriture noyau** | ConsoleMods (citation ci-dessus) | **Non — et aucun test ne peut réussir** |

**Conclusion honnête :** 13.52, 14.00 et 14.02 sont **documentés** comme exploitables et le host contient les tables et patchsets correspondants ; ils n'ont **pas** été validés sur console physique dans le cadre de cet audit. **14.04 n'est pas supporté et ne peut pas l'être** : aucun exploit public n'existe à la date de l'audit. Aucun offset, aucune signature et aucun résultat d'un autre firmware n'a été réutilisé pour prétendre le contraire.

---

## 5. `diag.html` — diagnostic navigateur en lecture seule

Page autonome, thème noir & or, qui vérifie et affiche :

- **Environnement :** JavaScript actif, User-Agent complet, détection PS4 (oui/non), firmware lu dans l'UA **marqué « indicatif »**, `navigator.onLine`, protocole, origine, cookies, `localStorage`, `sessionStorage`, HTTPS.
- **Résolution & affichage :** `screen.width/height`, `innerWidth/Height`, `devicePixelRatio`.
- **Fichiers du host :** 13 ressources testées une par une en `fetch(..., {cache:"no-store"})` avec seuil de taille minimal ; affichage du code HTTP et de la taille réelle.
- **Erreurs JavaScript :** compteurs `error` + `unhandledrejection` enregistrés pendant la visite.
- **Journal** avec boutons « Relancer les tests » et « Copier le rapport », lien « Retour au host ».

**Limites affichées explicitement sur la page :** une page web **ne peut pas** lire le firmware exact de la console ni détecter la présence de GoldHEN. Le diagnostic ne fait aucune écriture, aucun appel réseau externe, aucune tentative d'exploit.

---

## 6. État sécurité

- Aucun `eval`, aucun `new Function`.
- Aucun `innerHTML` alimenté par une donnée variable (User-Agent, données externes).
- Aucune télémétrie active par défaut (l'ancien `post()` est désactivé).
- Binaires servis en `cache: "no-store"` pour éviter les versions périmées.
- Pas de dépendance CDN : tout est local, le host fonctionne hors-ligne une fois chargé.
- En-têtes recommandés documentés dans `GITHUB-PAGES.md` (GitHub Pages ne permet pas de les forcer, mais le host ne dépend pas d'eux).

---

## 7. Problèmes restant à résoudre (honnêtement)

1. **Validation sur console physique absente.** Aucun test n'a été exécuté sur une PS4 réelle. Tant qu'un utilisateur n'aura pas lancé la chaîne sur 13.52 / 14.00 / 14.02 et rapporté le résultat, la compatibilité reste « documentée », pas « prouvée sur console ».
2. **14.04 est impossible aujourd'hui.** Aucun exploit public. Le host refuse proprement ; il ne contournera pas cette limite.
3. **Binaires legacy absents** (`1200.bin`, `1250.bin`, `1302.bin`, `1350.bin`, `payload2.bin`, `hen.bin`) : les entrées correspondantes de `ps4_offsets.js` ne peuvent pas fonctionner sans ces fichiers.
4. **Chemins legacy `fb_kbase.js` / `fb_kevent.js`** : présents mais non exercés par la chaîne actuelle ; non testés.
5. **`document.write`** : comportement historique, à surveiller si Sony modifie le moteur du navigateur PS4.
6. **Pas de détection fiable de l'état GoldHEN depuis une page web** : le host ne peut que rapporter ce que la chaîne lui renvoie, pas sonder le noyau arbitrairement.

---

## 8. Verdict

Le host est **cohérent, sûr côté navigateur, honnête dans ses messages et testé automatiquement (0 échec)**. Il ne fabrique aucun résultat, refuse explicitement 14.04, et n'annonce « DONE » que sur un retour réel de la chaîne. La seule validation manquante est celle d'une **console PS4 physique**, qui ne peut pas être remplacée par une simulation.
