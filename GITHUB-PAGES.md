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
   `patchset-1402.bin`, `src/`, `patches/`, `.nojekyll`, etc.)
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
| `.../afterglow.js` | ~105 Ko de JavaScript |
| `.../kylian.bin` | 298 776 octets (payload GoldHEN) |
| `.../patchset-1402.bin` | 641 octets (patchs noyau 14.02) |
| `.../src/kpatches/1402.bin` | 641 octets (chemin de secours) |
| `.../welcome-siskyl.jpg` | l'image d'accueil |

Si `jb.html` s'affiche mais que le jailbreak ne démarre pas, c'est presque toujours
un `.bin` manquant → revérifie les lignes ci-dessus.

---

## Cache : rien à vider, jamais de version périmée

Le cache hors-ligne AppCache a été **retiré volontairement**. Il causait un vrai
problème : quand un fichier listé dans le manifeste disparaît ou change, la mise à
jour échoue et le navigateur continue de servir **l'ancienne version** indéfiniment.
Tes abonnés auraient pu lancer un host obsolète sans jamais le savoir.

Désormais :
- GitHub Pages envoie `cache-control: max-age=600` sur le HTML → au pire 10 minutes
  de retard après une mise à jour, jamais plus.
- `serve.py` envoie `no-store` sur HTML/JS/BIN → toujours la dernière version en local.

Rien à faire côté PS4 : pas de manifeste à incrémenter, pas de cache à purger.

## Partager proprement avec tes abonnés

Message type à copier-coller :

> 🔓 **SISKYL GoldHEN Host — FW 13.52 / 14.00 / 14.02**
> Lien : `https://TON-PSEUDO.github.io/SISKYL-GoldHEN-Host/jb.html`
> 1. Ouvre le lien dans le navigateur de ta PS4
> 2. Clique sur **Start**
> 3. Attends les notifications : *PS4 détectée → Noyau vérifié → Patchs appliqués → GoldHEN uploadé*
> 4. L'écran affiche **GoldHEN v2.4b18.14 · FW 14.02**
> (le FW 14.04 n'a aucun exploit public : le host le refuse sans rien modifier)
> Ne coupe pas la console pendant l'opération. Aucun fichier n'est installé sur ta console.

**Astuce QR code** : génère un QR code de l'URL (n'importe quel générateur en ligne)
et incruste-le dans ta vidéo / miniature. Sur PS4, tape l'URL une seule fois puis
ajoute-la aux favoris du navigateur.

---

## Mettre à jour le host plus tard

Remplace les fichiers sur GitHub (Add file → Upload files), commit, et GitHub Pages
republie automatiquement en ~1 minute. Rien d'autre à faire : le navigateur PS4
recharge la nouvelle version sous 10 minutes maximum.
