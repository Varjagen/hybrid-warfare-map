# Russia-linked incident map

Interactive map of incidents since 1991 that public sources have linked to Russia, graded by the strength of the public evidence. An entry is an allegation, not a verdict.

The website is the `docs/` folder. It is plain HTML, CSS and JavaScript with no build step, no tracking and no outside services.

To host it: Settings, Pages, "Deploy from a branch", branch `main`, folder `/docs`.
To view it locally: `python3 -m http.server -d docs`, then open http://localhost:8000.

`docs/incidents.json`, `docs/details-*.json` and `docs/meta.json` are generated from the incident database. Change the database, not these files. `docs/pop.json` holds the population figures for the rate per million people.

Base map and population figures: Natural Earth (public domain). Town positions: GeoNames (CC BY 4.0) and, for a few, Overture Maps Foundation (© OpenStreetMap contributors, ODbL). Map library: MapLibre GL JS (BSD-3-Clause). Also topojson-client (ISC) and the Geist typeface (SIL Open Font License, `docs/fonts/LICENSE.txt`).
Primary researcher: Naut Engelsma.
