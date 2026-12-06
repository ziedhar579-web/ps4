# 🌐 Publier le host sur GitHub Pages (lien `github.io` à partager)

Ce dossier **est déjà un dépôt Git prêt à publier**. Une fois poussé sur GitHub avec
Pages activé, ton host sera accessible à une adresse du type :

```
https://TON-PSEUDO.github.io/SISKYL-GoldHEN-Host/jb.html
```

C'est cette URL que tu donnes à tes abonnés : elle s'ouvre directement dans le
navigateur de la PS4, sans PC allumé, sans DNS, sans rien installer.

---

## Méthode 1 — en 2 minutes, sans ligne de commande (recommandé)

1. Va sur <https://github.com/new>
2. **Repository name** : `SISKYL-GoldHEN-Host`
3. Coche **Public** (obligatoire pour GitHub Pages gratuit)
4. Ne coche **rien** d'autre (pas de README, pas de .gitignore) → **Create repository**
5. Sur la page qui s'affiche, clique sur **« uploading an existing file »**
6. Glisse **tout le contenu** du dossier `SISKYL-GoldHEN-Host/` (pas le dossier
   lui-même, son contenu : `jb.html`, `jb.js`, `afterglow.js`, `kylian.bin`,
   `patchset-1404.bin`, `src/`, `patches/`, `.nojekyll`, etc.)
7. **Commit changes**
8. Va dans **Settings → Pages**
9. **Source** : `Deploy from a branch` · **Branch** : `main` · **Folder** : `/ (root)` → **Save**
10. Attends 30 à 90 secondes, recharge la page : GitHub affiche
    « Your site is live at `https://TON-PSEUDO.github.io/SISKYL-GoldHEN-Host/` »

> ⚠️ Le fichier `.nojekyll` est **indispensable** : il empêche GitHub de filtrer
> les dossiers `src/` et `patches/`. Il est déjà présent, ne l'oublie pas lors du glisser-déposer.

---

## Méthode 2 — en ligne de commande (git)

```bash
cd SISKYL-GoldHEN-Host
git remote add origin https://github.com/TON-PSEUDO/SISKYL-GoldHEN-Host.git
git branch -M main
git push -u origin main
```

Puis **Settings → Pages → Branch: main / (root) → Save**.

---

## Vérifier que tout est bien en ligne

Ouvre ces URL une par une, elles doivent **toutes** afficher du contenu (pas de 404) :

| URL | Attendu |
|---|---|
| `https://TON-PSEUDO.github.io/SISKYL-GoldHEN-Host/` | page d'accueil SISKYL |
| `https://TON-PSEUDO.github.io/SISKYL-GoldHEN-Host/jb.html` | le host (écran « Start ») |
| `.../afterglow.js` | ~104 Ko de JavaScript |
| `.../kylian.bin` | 298 776 octets (payload GoldHEN) |
| `.../patchset-1404.bin` | 641 octets (patchs noyau 14.04) |
| `.../src/kpatches/1404.bin` | 641 octets (chemin de secours) |
| `.../welcome-siskyl.jpg` | l'image d'accueil |

Si `jb.html` s'affiche mais que le jailbreak ne démarre pas, c'est presque toujours
un `.bin` manquant → revérifie les lignes ci-dessus.

---

## Ce qui change entre GitHub Pages et un serveur local

| Point | GitHub Pages | Serveur local (`serve.py`) |
|---|---|---|
| HTTPS | ✅ oui (obligatoire pour certaines fonctions du navigateur PS4) | ❌ http |
| Accès | partout dans le monde | réseau local seulement |
| En-têtes MIME personnalisés | ❌ non | ✅ oui |
| Cache hors-ligne AppCache | ⚠️ partiel (MIME non contrôlable) | ✅ complet |

Conséquence : sur GitHub Pages, le **cache hors-ligne** (`cache.appcache`) peut ne
pas s'installer, car GitHub sert ce fichier avec un type MIME générique. **Le host
fonctionne quand même à 100 %** : il retélécharge simplement les fichiers à chaque
visite. Le mode hors-ligne complet reste disponible avec `serve.py` en local.

---

## Partager proprement avec tes abonnés

Message type à copier-coller :

> 🔓 **SISKYL GoldHEN Host — FW 13.52 / 14.00 / 14.02 / 14.04**
> Lien : `https://TON-PSEUDO.github.io/SISKYL-GoldHEN-Host/jb.html`
> 1. Ouvre le lien dans le navigateur de ta PS4
> 2. Clique sur **Start**
> 3. Attends les notifications : *PS4 détectée → Noyau vérifié → Patchs appliqués → GoldHEN uploadé*
> 4. L'écran affiche **GoldHEN v2.4b18.14 · FW 14.04**
> Ne coupe pas la console pendant l'opération. Aucun fichier n'est installé sur ta console.

**Astuce QR code** : génère un QR code de l'URL (n'importe quel générateur en ligne)
et incruste-le dans ta vidéo / miniature. Sur PS4, tape l'URL une seule fois puis
ajoute-la aux favoris du navigateur.

---

## Mettre à jour le host plus tard

Remplace les fichiers sur GitHub (Add file → Upload files), commit, et GitHub Pages
republie automatiquement en ~1 minute. Pense à incrémenter la ligne `# rev ...` en
tête de `cache.appcache` pour forcer les navigateurs à recharger le cache.
