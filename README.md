# SISKYL · PS4 GoldHEN Host — 13.52 / 14.00 / 14.02 / **14.04**

## 🔗 Lien à partager (GitHub Pages) — version courte

```
https://ziedhar579-web.github.io/ps4/
```

**C'est le seul lien à donner.** Il redirige automatiquement vers le host (`jb.html`).
Ouvre-le dans le navigateur de la PS4 → **Start**. Rien à installer, aucun PC allumé,
aucun DNS à configurer. HTTPS, à jour, accessible partout.

QR code prêt pour tes vidéos / miniatures : [`qr-code.png`](qr-code.png)

Lien long (équivalent, si tu préfères) :
`https://ziedhar579-web.github.io/SISKYL-GoldHEN-Host/jb.html`

Host web complet, prêt à lancer, pour jailbreak PS4 puis chargement de **GoldHEN**.
Copie autonome du host `siskyl-gold-host.base44.app/host/jb`, débarrassée de tout ce
qui dépendait de Base44 (auth, analytics, favicon distant, tracking) : **tout fonctionne
en local, hors-ligne, sans Internet sur la console**.

## Firmwares couverts

| FW | Chaîne | Table noyau | Patch set | Payload |
|---|---|---|---|---|
| 13.52 | Afterglow | `13.52` | `patchset-1352.bin` | `kylian.bin` |
| 14.00 | Afterglow | `14.00` | `patchset-1400.bin` | `kylian.bin` |
| 14.02 | Afterglow | `14.02` | `patchset-1402.bin` | `kylian.bin` |
| **14.04** | Afterglow | `14.04` (= 14.02) | `patchset-1404.bin` (= 14.02) | `kylian.bin` |

**14.04 est déclaré dans les trois tables d'Afterglow** (`FIRMWARE`, `PATCH_TABLE`,
`BOOTSTRAP_TABLE`) : sans cette déclaration, `setFirmware("14.04")` refusait la chaîne
et le host s'arrêtait sur « no kernel stage for firmware 14.04 ». 14.04 utilise la même
build WebKit que 13.52 et, telles qu'observées, les mêmes adresses noyau que 14.02 :
la colonne 14.02 est donc réutilisée à l'identique, patch set compris. Si un `kdump`
montre un offset déplacé, il suffit de remplacer l'entrée `PS4["14.04"]` dans
`ps4_offsets.js` et `patchset-1404.bin` — rien d'autre à toucher.

## Contenu du dossier

| Fichier | Rôle |
|---|---|
| `index.html` | Page d'entrée, redirige vers `jb.html` |
| `jb.html` | Interface SISKYL (splash, Start, progression, options, historique) |
| `jb.js` | Orchestrateur du jailbreak (stages 1 à 10, chargement du payload) |
| `core.js`, `mem.js`, `int64.js` | Primitives WebKit / mémoire |
| `ps4_offsets.js` | Offsets par firmware, 13.52 → 14.04 |
| `afterglow.js` | Chaîne noyau Afterglow (WebKit + kernel), tables 14.04 incluses |
| `fb_kbase.js`, `fb_kevent.js`, `fb_tables.js` | Tables et helpers kernel |
| `rpc_worker.js` | Worker RPC |
| `patchset-1352/1400/1402/1404.bin` | Patch sets noyau GoldHEN (racine, format upstream) |
| `src/kpatches/*.bin`, `patches/*.bin` | Mêmes blobs, chemins alternatifs acceptés |
| `kylian.bin` | Payload **GoldHEN v2.4b18.14**, 298 776 octets |
| `welcome-siskyl.jpg` | Splash de fin |
| `cache.html` + `cache.appcache` | Mise en cache hors-ligne (AppCache, 27 entrées) |
| `serve.py` | Serveur HTTP local (MIME corrects : `.appcache`, `.bin`) |
| `start-host.sh` / `start-host.ps1` | Lanceurs Linux-macOS / Windows |
| `README.md`, `LICENSE`, `.nojekyll` | Documentation, licence AGPL-3.0 |

## Ce qui a été corrigé pour que GoldHEN démarre vraiment

1. **14.04 déclaré dans Afterglow** (les trois tables) — sinon refus immédiat.
2. **Patch set noyau présent et correct.** `runPatchSet()` cherchait
   `./src/kpatches/<fw>.bin`, absent du host d'origine (404) : la chaîne s'arrêtait sur
   « GoldHEN will not be started without it ». Les blobs officiels d'afterglow-web sont
   maintenant fournis aux trois chemins possibles (`patchset-*.bin`, `src/kpatches/`,
   `patches/`), avec repli automatique.
3. **Patch set appliqué aussi au payload brut.** GoldHEN (`kylian.bin`, forme brute
   commençant par `jmp`) était lancé *sans* ses patches noyau : il démarrait (FTP
   répondait) mais sans ses patchs. `runAfterglow()` applique désormais le patch set
   avant `loadPayload()`, comme le faisait déjà `loadEnabler()`.
4. **Patch sets 14.02/14.04 réels.** Le blob 14.00 écrit à des adresses 14.00
   (`0x2bd79d`, `0x1b7a43`…) : l'utiliser sur 14.02/14.04 aurait écrit dans du code
   noyau différent. Les blobs 14.02 (`0x2bda9d`, `0x1b7c63`…) sont utilisés à la place.
5. **MIME et cache.** `.appcache` en `text/cache-manifest` (sinon AppCache refuse le
   manifeste), `.bin` en `application/octet-stream`, HTML/JS/bin en `no-store`.
6. **Zéro dépendance externe** : plus aucune requête Base44, tout est relatif.


## Notifications à l'écran et affichage GoldHEN 14.04

Le host affiche désormais des **notifications façon PS4** (empilées en haut à gauche,
auto-effacées, cliquables) à chaque étape réelle de la chaîne :

| Notification | Déclencheur |
|---|---|
| « PlayStation 4 détectée — Firmware 14.04 · chaîne Afterglow » | UA PS4 lu |
| « Noyau 14.04 — étape noyau Afterglow lancée » | entrée dans la chaîne kernel |
| « Noyau 14.04 vérifié » / « Noyau 14.04 non reconnu » | **preflight noyau** (voir plus bas) |
| « Patchs noyau appliqués — n octets · FW 14.04 · GoldHEN prêt » | patch set écrit en ring 0 |
| « GoldHEN uploadé — GoldHEN v2.4b18.14 · FW 14.04 — actif » | payload lancé |
| « Jailbreak échoué — nouvelle tentative… » | échec d'une passe |

Le **splash de fin** affiche maintenant le vrai firmware et la vraie version, dessinés
en HTML par-dessus l'image (donc jamais figés) : `GoldHEN`, `v2.4b18.14`, `FW 14.04`.
Les notifications en cours sont effacées au passage sur le splash.

## Le noyau : preflight avant écriture (nouveau)

`afterglow.js` contient maintenant `kernelPreflight()`, exécuté **avant la première
écriture** en ring 0, avec trois lectures seulement :

1. magie ELF (`7f 45 4c 46`) à la base calculée — la base est-elle bien le noyau ?
2. l'ancre rendue par le leak se lit-elle comme un verrou (non nulle) ?
3. le gadget de bascule est-il toujours `xchg rbp,rax ; ret` (octets `0x95`, `0xc3`) ?

Si l'une des trois échoue, la chaîne **s'arrête sans rien écrire** et l'écran affiche
« Noyau non reconnu » avec la raison. C'est ce qui rend 14.04 utilisable sans risque :
la colonne 14.02 est réutilisée, mais elle est confrontée au noyau réel avant tout
patch. Un firmware dont la table serait fausse est refusé proprement au lieu d'être
patché au hasard.

## 1. Lancer en local (recommandé)

PC et PS4 sur le **même réseau**.

```bash
# Linux / macOS
./start-host.sh            # port 8080 par défaut
./start-host.sh 9000       # autre port
```
```powershell
# Windows
.\start-host.ps1
```

Le script affiche l'adresse à taper sur la PS4, par exemple `http://192.168.1.42:8080/`.
Sans script : `python3 serve.py 8080` (ne pas utiliser `python3 -m http.server`, le
manifeste AppCache serait servi avec le mauvais type).

> Ne pas ouvrir `jb.html` en `file://` : le navigateur PS4 doit passer par HTTP.

## 2. Mettre en ligne (upload)

Dossier 100 % statique : aucun PHP, aucune base, aucun build.

- **GitHub Pages** : upload des fichiers → Settings → Pages → branche `main`, `/root`
  (le `.nojekyll` fourni évite Jekyll).
- **Netlify / Cloudflare Pages / Vercel** : glisser-déposer, pas de build, publish `/`.
- **FTP** : tout déposer dans `www/` ou `public_html/`.

URL à ouvrir sur la PS4 : `https://votre-domaine/` (ou `.../jb.html`).
Vérifier après upload que `https://votre-domaine/patchset-1404.bin` répond bien 200 :
sans ce fichier, GoldHEN n'est pas lancé.

## 3. Utilisation sur la PS4

1. Allumer complètement la console (**pas** en Rest Mode).
2. Navigateur PS4 → URL du host.
3. **Start** → laisser la barre avancer (le log affiche `fw=14.04`, `patch set …`).
4. Succès : **DONE**, splash de bienvenue ~3 s, puis page blanche.
5. Échec : 3 tentatives dans la page, puis rechargement (jusqu'à 10).

Options du panneau de droite : **Auto-start** (lance 3 s après ouverture),
**Clear Log** (efface l'historique), **Model** (mémorisé localement).

### Astuce hors-ligne
Ouvrir une fois `http://<ip>:8080/cache.html` : les 27 fichiers passent en AppCache,
puis bascule sur le host. Ensuite le host se relance sans que le PC serve, tant que le
cache du navigateur PS4 est conservé.

## 4. Vérifications

```
kylian.bin          298776  sha256 c5480587d99efc2e3cc132352d9b7cf052dd3068280f1686e7fbb37d57e9ba8b
patchset-1352.bin      632  sites noyau 0x1b77a3, 0x2fc8ac, 0x6283c4 …
patchset-1400.bin      641  sites noyau 0x1b7a43, 0x2fcb5c, 0x628684 …
patchset-1402.bin      641  sites noyau 0x1b7c63, 0x2fcebc, 0x628b04 …
patchset-1404.bin      641  identique à 1402 (14.04 = table 14.02)
```

Contrôles effectués : module `afterglow.js` importable, `FIRMWARE/PATCH_TABLE/
BOOTSTRAP_TABLE["14.04"]` résolus (15 patchs, bootstrap 628 octets), tous les fichiers
servis en 200 avec le bon `Content-Type`, manifeste AppCache cohérent, aucune référence
externe restante.

## 5. Dépannage

- **Page blanche** : URL terminée par `/`, tester `jb.js` depuis un PC.
- **« no kernel stage for firmware 14.04 »** : `afterglow.js` ancien — utiliser celui-ci.
- **« GoldHEN will not be started without it »** : `patchset-1404.bin` absent (404).
  Le déposer à la racine, ou dans `src/kpatches/`, ou dans `patches/`.
- **« Jailbreak failed »** : redémarrer la console, vider cookies/cache du navigateur
  PS4, réessayer.
- **PC injoignable** : pare-feu → autoriser Python sur le réseau privé.
- **HTTPS** : HTTP en local, ou certificat valide en ligne.

## Crédits

- **well0nez / m0zz** — Afterglow (chaîne WebKit + kernel), patch sets officiels.
- **SiSTR0 / GoldHEN team** — GoldHEN.
- **X-F1REBALL-X** — host d'origine.
- **SISKYL** — habillage, build 14.04, correctifs de lancement GoldHEN.

## Avertissement

Usage éducatif / recherche sur des consoles que vous possédez. Aucune garantie,
utilisation à vos risques. Licence AGPL-3.0 (voir `LICENSE`).
