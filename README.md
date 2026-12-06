# SISKYL · PS4 GoldHEN Host — 13.52 / 14.00 / 14.02


## Compatibilite navigateur PS4 — important

Le navigateur de la PS4 est un WebKit ancien : il **ne supporte pas les modules ES**.
Le host charge donc automatiquement un bundle **ES5** (`jb.legacy.js`) quand le moteur
ne prouve pas le support modules, et garde `jb.js` (modules) sur les navigateurs modernes.
Si une erreur survient, elle s'affiche desormais a l'ecran (le navigateur PS4 n'a pas de console).

Pour verifier ce que ta console supporte : ouvre [`diag.html`](diag.html) dans le
navigateur de la PS4 et regarde les lignes *Modules ES*, *Bundle utilise*, *BigInt*,
*Symbol*, *Proxy*.

## Build `sis4` — audit & finalisation

Le navigateur PS4 garde les fichiers `.js` et `.bin` en cache tres longtemps.
Cela pouvait relancer **l'ancien** `afterglow.js` (celui qui aliasait 14.02 sur
14.04) et un **payload perime**, d'ou des echecs inexplicables.

Corrige dans ce build :

- `afterglow.js`, `mem.js`, `int64.js` sont importes avec `?v=sis3`
  (plus de module perime).
- `fetchBytes()` et le chargement du patch set utilisent
  `cache: "no-store"` **et** un parametre `_=sis3` : le payload et le patch set
  sont toujours retelecharges depuis le reseau.
- Le pied de page affiche le build (`build sis3`). Si tu vois autre chose,
  tu es sur une version en cache : recharge la page.
- **Barriere firmware** : seuls 13.52, 14.00 et 14.02 lancent la chaine. Tout
  autre firmware (dont 14.04) est refuse proprement, sans aucune ecriture noyau.
- **Diagnostic** : [`diag.html`](diag.html) verifie en lecture seule le
  navigateur, la resolution, le chargement des fichiers et les erreurs JS.
- Documentation complete : [`AUDIT.md`](AUDIT.md), [`CHANGELOG.md`](CHANGELOG.md),
  [`TESTS.md`](TESTS.md).


## Si ca ne demarre pas : `trace.html`

Ouvre **`trace.html`** dans le navigateur de la PS4 (meme dossier que `jb.html`).
La page ne modifie rien : elle lit les capacites du moteur, verifie que chaque
fichier du host se telecharge, puis execute le primitif WebKit et affiche un
journal etape par etape. Le bouton **Copier le rapport** met ce journal dans le
presse-papiers.

C'est le seul moyen honnete de savoir ou la chaine s'arrete sur une console
donnee : aucun test hors console ne peut le dire a ta place.

## 🔗 Lien à partager (version courte)

```
https://ziedhar579-web.github.io/ps4/
```

Ouvre ce lien dans le navigateur de la PS4 → **Start**. Rien à installer, aucun PC
allumé, aucun DNS à configurer. HTTPS, à jour, accessible partout.

QR code prêt pour les vidéos / miniatures : [`qr-code.png`](qr-code.png)

Lien direct : `https://ziedhar579-web.github.io/ps4/jb.html`

---

## ⚠️ La vérité sur le firmware 14.04 — à lire avant de partager

**Il n'existe aucun exploit public pour le firmware 14.04.** Ni userland, ni kernel.
Sony a corrigé Slopkit et Afterglow dans cette révision. Ce n'est pas une limite de
ce host : c'est l'état réel du jailbreak PS4 aujourd'hui.

Source officielle, ConsoleMods Wiki → *PS4:Exploit Chart* :

> **14.04** — Userland : *« No public userland exploit exists for the recent/latest firmware »*
> Kernel : *« No public kernel exploit exists for the recent/latest firmware »*
> Course of action : *« Sell console, or stay. »*

L'upstream d'Afterglow (`well0nez/afterglow-web`, 81 ★) ne publie d'ailleurs
**aucun** `patchset-1404.bin` : ses patchsets s'arrêtent à 14.02.

### Ce que fait ce host si quelqu'un arrive en 14.04
Il **refuse la chaîne immédiatement**, affiche une notification rouge explicite et
**n'écrit absolument rien** dans la console :

```
[!] 14.04 : Aucun exploit public n'existe pour le firmware 14.04
    (Sony a corrigé Slopkit et Afterglow). Rien n'a été modifié sur la console.
[!] firmwares réellement supportés : 13.52, 14.00, 14.02
```

C'est volontaire et vérifié : réutiliser les offsets 14.02 sur un noyau 14.04
écrirait à des adresses fausses en ring-0, donc **brickerait la console**.
Aucune version de ce host ne doit prétendre le contraire.

**Si un exploit 14.04 sort un jour** : il faudra ajouter les valeurs *mesurées*
dans `FIRMWARE` / `PATCH_TABLE` / `BOOTSTRAP_TABLE`, plus un `patchset-1404.bin`
vérifié. Tant que ce n'est pas fait, 14.04 reste refusé.

---

## Firmwares réellement supportés

| FW | Userland | Kernel | Patch set | Payload | État |
|---|---|---|---|---|---|
| 13.52 | Slopkit (WebKit) | Afterglow | `patchset-1352.bin` | `kylian.bin` | ✅ supporté |
| 14.00 | Slopkit (WebKit) | Afterglow | `patchset-1400.bin` | `kylian.bin` | ✅ supporté |
| 14.02 | Slopkit (WebKit) | Afterglow | `patchset-1402.bin` | `kylian.bin` | ✅ supporté |
| 14.04 | — | — | — | — | ❌ aucun exploit public |

Les trois tables (`FIRMWARE`, `PATCH_TABLE`, `BOOTSTRAP_TABLE`) de ce host sont
**identiques, valeur pour valeur, à l'upstream `well0nez/afterglow-web`** pour
13.52, 14.00 et 14.02. Vérifié par extraction et comparaison automatique.

Les trois patchsets sont **byte-identiques** à l'upstream (sha256) :

| Fichier | Taille | sha256 (16 premiers) |
|---|---|---|
| `patchset-1352.bin` | 632 o | `adfb9771904f71cd` |
| `patchset-1400.bin` | 641 o | `615f275b96831cc0` |
| `patchset-1402.bin` | 641 o | `df2145f21ecb8322` |

Payload `kylian.bin` = GoldHEN v2.4b18.14, 298 776 octets,
sha256 `c5480587d99efc2e…` — identique au `goldhen.bin` de l'upstream.

---

## Ce que le host fait, dans l'ordre

1. **Détection** du firmware via l'User-Agent PS4 → notification *« PlayStation 4 détectée »*.
2. **Refus immédiat** si le FW n'est pas 13.52 / 14.00 / 14.02 (aucune écriture).
3. **Preflight noyau en lecture seule** : magic ELF `7f 45 4c 46` à la base, ancre
   non nulle, gadget `0x95 0xc3` à `swap_rbp`. Si l'un des trois échoue → abandon
   propre, toujours zéro écriture.
4. **WebKit** (Slopkit) → primitive d'écriture/lecture arbitraire.
5. **Kernel** (Afterglow) → fuite de kbase, puis `runPatchSet()` applique le
   `patchset-<fw>.bin` **avant** le payload (sinon GoldHEN démarre sans ses patchs).
6. **Payload** `kylian.bin` (raw, commence par `e9` = jmp rel32) → thread noyau.
7. **Notifications** à chaque étape + écran **GoldHEN v2.4b18.14 · FW réel**.

Ordre de chargement du patchset (triple secours) :
`patchset-<fw>.bin` → `src/kpatches/<fw>.bin` → `patches/<fw>.bin`.

---

## Notifications sur PS4

Toasts style PS4 en haut à gauche (vert = OK, rouge = échec), max 4, auto-disparition,
clic pour fermer :

- *PlayStation 4 détectée* — firmware + chaîne
- *Noyau 14.02* — étape noyau lancée
- *Noyau 14.02 vérifié* — preflight réussi
- *Patchs noyau appliqués* — set chargé
- *GoldHEN uploadé* — payload en cours d'exécution
- *Firmware 14.04 non supporté* — refus, rien de modifié

---

## Contenu du dépôt

| Fichier | Rôle |
|---|---|
| `jb.html` | l'interface (host) |
| `jb.js` | pilote : détection FW, WebKit, orchestration |
| `afterglow.js` | chaîne kernel Afterglow (tables par firmware) |
| `core.js`, `mem.js`, `int64.js` | primitives mémoire / int64 |
| `ps4_offsets.js` | table des offsets par firmware |
| `fb_kbase.js`, `fb_kevent.js`, `fb_tables.js` | helpers kernel |
| `rpc_worker.js` | worker RPC |
| `kylian.bin` | payload GoldHEN v2.4b18.14 |
| `patchset-1352/1400/1402.bin` | patchs noyau officiels |
| `src/kpatches/`, `patches/` | copies de secours des patchsets |
| `welcome-siskyl.jpg` | écran d'accueil |
| `qr-code.png` | QR code du lien |
| `serve.py`, `start-host.sh`, `start-host.ps1` | serveur local |
| `GITHUB-PAGES.md` | guide de publication |
| `.nojekyll` | empêche GitHub de filtrer `src/` et `patches/` |

---

## Lancer en local (sans Internet sur la console)

```bash
python3 serve.py 8098
```

Puis sur la PS4 : `http://<IP-du-PC>:8098/jb.html`
Le serveur envoie `Cache-Control: no-store` sur le HTML/JS pour que la PS4 recharge toujours la dernière version.

---

## Vérifications effectuées

- `node --check` OK sur `jb.js`, `afterglow.js`, `ps4_offsets.js`.
- Tables 13.52 / 14.00 / 14.02 **identiques à l'upstream** (comparaison automatique).
- Patchsets **sha256 identiques à l'upstream**.
- Test d'exécution : `runAfterglow({fw:"14.04"})` → `false`, message de refus,
  **aucune écriture** ; `13.52` / `14.00` / `14.02` → entrent bien dans la chaîne.
- Tous les fichiers servis en **HTTP 200** sur le site déployé.
- Télémétrie `POST /t` héritée de Base44 **supprimée** (renvoyait 405 sur hébergement
  statique et polluait la chaîne).

---

## Crédits

- **Afterglow** (kernel) — `well0nez/afterglow-web`, AGPL-3.0
- **GoldHEN** — `GoldHEN/GoldHEN`, payload v2.4b18.14
- **Slopkit** (WebKit) — auteurs originaux
- Interface / intégration — **X-F1REBALL-X** (SISKYL)

Licence : AGPL-3.0 (voir `LICENSE`), imposée par l'upstream Afterglow.
