# TESTS — SISKYL GOLD HOST (build `sis3`)

**Exécutés le :** 2026-12-06
**Environnement :** Debian Linux, Python 3.11, Node.js 20, Chromium (Playwright), serveur HTTP local `http://127.0.0.1:8765`.
**Commande :** `python3 tests/run_tests.py`
**Résultat brut :** `tests/report.json`
**Résultat global : `TOTAL ECHECS: 0`**

> Ces tests sont **réels** : ils exécutent `node --check`, lancent un serveur HTTP, ouvrent les pages dans Chromium et simulent des User-Agents PS4. **Aucun test n'a été effectué sur une console PS4 physique.**

---

## 1. Syntaxe JavaScript — `node --check`

| Fichier | Résultat |
|---|---|
| afterglow.js | OK |
| core.js | OK |
| fb_kbase.js | OK |
| fb_kevent.js | OK |
| fb_tables.js | OK |
| int64.js | OK |
| jb.js | OK |
| mem.js | OK |
| ps4_offsets.js | OK |
| rpc_worker.js | OK |

**10/10 OK.**

---

## 2. Ressources HTTP — code 200 + taille

| Fichier | Statut | Octets |
|---|---|---|
| index.html | 200 | 1 167 |
| jb.html | 200 | 48 424 |
| diag.html | 200 | 9 792 |
| jb.js | 200 | 147 311 |
| jb.legacy.js | 200 | 781 996 |
| afterglow.js | 200 | 106 075 |
| core.js | 200 | 44 295 |
| mem.js | 200 | 26 858 |
| int64.js | 200 | 2 548 |
| ps4_offsets.js | 200 | 18 915 |
| kylian.bin | 200 | 298 776 |
| patchset-1352.bin | 200 | 632 |
| patchset-1400.bin | 200 | 641 |
| patchset-1402.bin | 200 | 641 |
| src/kpatches/1402.bin | 200 | 641 |
| patches/1402.bin | 200 | 641 |
| welcome-siskyl.jpg | 200 | 75 999 |
| qr-code.png | 200 | 15 520 |
| README.md | 200 | 7 341 |
| .nojekyll | 200 | 0 (normal) |

**20/20 en 200.**

---

## 3. Pages — erreurs runtime

Chargement de chaque page dans Chromium, capture de `pageerror`, des erreurs console et des réponses 4xx.

| Page | pageerror | erreurs console | 4xx | Verdict |
|---|---|---|---|---|
| index.html | aucun | aucune | aucun | OK |
| jb.html | aucun | aucune | aucun | OK |
| diag.html | aucun | aucune | aucun | OK |

**3/3 OK.**

---

## 4. Liens internes

| Depuis | Vers | Statut |
|---|---|---|
| index.html | diag.html | 200 |
| jb.html | diag.html | 200 |
| diag.html | jb.html | 200 |
| index.html / jb.html | `https://github.com/X-F1REBALL-X` | externe (non testé) |

**3/3 liens internes OK.**

---

## 5. Responsive — débordement & bouton

| Résolution | Débordement horizontal | Bouton `#run` visible | Taille bouton |
|---|---|---|---|
| 1920×1080 | non | oui | 480×65 |
| 1280×720 | non | oui | 480×65 |
| 1024×768 | non | oui | 480×65 |
| 800×600 | non | oui | 480×65 |
| 640×360 | non | oui | 480×51 |

**5/5 OK.** Captures : `tests/shot_*.png`.

---

## 6. Matrice firmware — User-Agents PS4 réels

Chaque test ouvre `jb.html` avec un User-Agent PS4 portant le firmware indiqué, clique sur `#run`, puis lit `#msg`, `#status` et la classe de `<body>`.

| UA firmware | Attendu | Firmware détecté | Chaîne affichée | `#msg` | `body` | pageerror | Verdict |
|---|---|---|---|---|---|---|---|
| 13.52 | chaîne | 13.52 | Afterglow | Prêt | running | aucun | OK |
| 14.00 | chaîne | 14.00 | Afterglow | Prêt | running | aucun | OK |
| 14.02 | chaîne | 14.02 | Afterglow | Prêt | running | aucun | OK |
| 14.04 | refus | 14.04 | aucune | NON PRIS EN CHARGE | fail | aucun | OK |
| 12.00 | refus | 12.00 | aucune | NON PRIS EN CHARGE | fail | aucun | OK |

**5/5 OK.** Aucune boucle de rechargement sur les refus (correctif `refused` vérifié).

> Note : « running » signifie que la chaîne a **démarré** dans le navigateur de test, pas qu'un jailbreak a réussi. Aucune console PS4 n'était connectée ; le test ne prétend pas à un résultat noyau.

---

## 6 bis. Chemin PS4 réel (bundle ES5)

Test avec User-Agent `PlayStation 4 13.52` / `14.02` / `14.04` : le host doit charger **`jb.legacy.js`** (script classique) et non `jb.js` (modules).

| UA | Scripts demandés | Détection | `#msg` | `body` | pageerror | 4xx |
|---|---|---|---|---|---|---|
| PS4 13.52 | `jb.legacy.js` uniquement | PS4 + FW 13.52 + chaîne Afterglow | Prêt | running | aucun | aucun |
| PS4 14.02 | `jb.legacy.js` uniquement | PS4 + FW 14.02 | Prêt | running | aucun | aucun |
| PS4 14.04 | `jb.legacy.js` uniquement | PS4 + FW 14.04 | NON PRIS EN CHARGE | fail | aucun | aucun |

Contrôle inverse (desktop, sans UA PS4) : `jb.js` + `core.js` + `mem.js` + `int64.js` + `ps4_offsets.js` sont chargés en modules — le bundle ES5 n'est pas utilisé.

**Boucle de rechargement** : avant correctif, 18 rechargements en 9 s (UA PS4) ; après correctif, **3 chargements réels** puis arrêt propre avec message.

**Validation syntaxique du bundle** : `es-check es5 jb.legacy.js` → *« there were no ES version matching errors »*.

---

## 7. Ce que ces tests ne prouvent PAS

- Ils ne prouvent **pas** qu'un jailbreak réussit sur une PS4 réelle (pas de console).
- Ils ne prouvent **pas** que 13.52 / 14.00 / 14.02 fonctionnent sur console : seulement que le host charge, détecte le firmware et démarre la chaîne sans erreur JS.
- Ils ne rendent **pas** 14.04 compatible : aucun exploit public n'existe (ConsoleMods Wiki, `PS4:Exploit_Chart`, révision 99087, 2026-12-06).

## 8. Reproduire

```bash
cd SISKYL-GoldHEN-Host
pip install playwright && playwright install chromium   # si nécessaire
python3 tests/run_tests.py
cat tests/report.json
```
