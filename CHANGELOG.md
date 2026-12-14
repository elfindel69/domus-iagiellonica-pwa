# Changelog

## 2.0.0 — 14 décembre 2026

Reprise de l'export du PWA (Next/vinext sur Cloudflare Worker) en site statique React + Vite, et alignement sur le canon corrigé le 14 décembre 2026 (`Lore/DOI_timeline.docx`, `DOI_Global_Timeline_Consolidated_v3.docx`, tables `leaders/`, cartes `maps/`).

### Technique
- Plus de serveur : routage par ancres (`#nation-<slug>`, `#cold-peace`, `#event-<titre>`), chemins relatifs, build dans `dist/`.
- Retrait de l'authentification ChatGPT, de D1/Drizzle et du starter Cloudflare, inutilisés.
- Manifest et service worker en chemins relatifs ; workflow GitHub Pages (déclenchement manuel).

### Frise
- 1700–1721 : cession de Kyiv et de la rive gauche du Dniepr à la Russie.
- 1756–1763 : la Prusse capitule et rend la Silésie à l'Autriche.
- 1800–1810 : frontière sur l'Oder (secteur de Lubusz).
- 1805 (et non 1804) : Napoléon I empereur d'Italie.
- 1822–1825 : la Commonwealth acquiert la Silésie jusqu'à la Neisse, l'Autriche garde Opava et Teschen ; la Galicie n'a jamais été partagée.
- Ajouts : Riga 1921, traité polono-ukrainien 1947 (Stanisławów, Tarnopol), Israël 1948, Crimée à l'Ukraine 1954, Vietnam monarchique 1955, révolution démocratique cubaine 1959, transitions ibériques 1974–1977, Canada républicain 2023.
- 1933 : Hugenberg chancelier, Röhm et la DAP, à la place d'Hitler.
- Tokyo : traité du 12 octobre 1945.
- 2014 : Écosse seulement ; crise de Sébastopol en 2016 ; invasion de l'Ukraine le 24 février 2022 (Kyiv et Odessa tiennent, la Crimée reste ukrainienne).

### Cartes
- 1936 : carte retravaillée (Lwów, Stanisławów, Volhynie polono-lituaniens ; Battambang et Lan Chang français ; Suiyuan au Mengkukuo).
- 2020 remplacée par 2026 (152 entités).

### Dirigeants
- Tables reconstruites depuis `leaders/` : Umberto II, Victor Emmanuel IV, Emmanuel I ; Portugal 1975 ; Somalie 1950/1975/1990 ; Vietnam monarchique ; Cuba sans Castro ; Venezuela 1958 ; Angola et Mozambique 1975 ; 2026 à jour (Lecornu, Georg I Friedrich, Karl II, Koretskyi, etc.).

### Dossiers
- France : Sébastien Lecornu Premier ministre.
- Allemagne : Georg I Friedrich ; Hugenberg/DAP au lieu d'Hitler/nazis.
- Italie : 1805, 1922, Umberto II, Victor Emmanuel IV.
- Royaume-Uni : indépendance écossaise votée en 2014, effective en 2015.
- Russie : guerre civile jusqu'en 1925, fédéralisation 1993, guerre d'Ukraine dans les perspectives 2026.
