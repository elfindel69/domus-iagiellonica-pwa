# Domus Iagiellonica — PWA

Archive interactive du monde uchronique *Domus Iagiellonica* (divergence en 1549 : la dynastie jagellonne survit).
Frise chronologique 1549–2026, atlas de neuf cartes politiques, annuaire des dirigeants sur onze années et dossiers pays.

Le site est statique (React + Vite) : il tourne depuis n'importe quel dossier, sur GitHub Pages comme en artifact Claude.
La navigation passe par des ancres simples (`#timeline`, `#world`, `#nation-plc`, `#cold-peace`, `#event-treaty-of-tokyo`…).

## Développer

```bash
npm ci
npm run dev      # http://localhost:5173
npm run build    # sortie dans dist/
npm run preview  # sert dist/ en local
```

## Où est le contenu

| Contenu | Fichier |
|---|---|
| Frise, ères, cartes, liens de dossiers | `src/Home.tsx` |
| Annuaire des dirigeants (1815 → 2026) | `src/data/leaders.json` |
| Chapitres des dossiers des grandes puissances | `src/data/dossier-content.ts`, `src/data/power-extended.ts` |
| Dossiers Italie, Royaume-Uni, Iran, Autriche, Chine, Corée | `src/components/*Dossier.tsx` |
| Cartes et légendes (export mapchart.net) | `public/world-map-<année>.png`, `public/world-map-<année>-legend.json` |

## Publier sur GitHub Pages

1. Rendre le dépôt public (ou passer sur une offre qui permet Pages en privé).
2. *Settings → Pages → Source : GitHub Actions*.
3. *Actions → Deploy to GitHub Pages → Run workflow*.

Le service worker (`public/sw.js`) rend le site consultable hors ligne là où l'hébergeur l'autorise ; dans un artifact Claude il est simplement ignoré.

Voir `CHANGELOG.md` pour l'alignement sur le canon.
