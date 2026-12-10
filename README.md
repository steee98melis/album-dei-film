# Album dei film

Album di carte collezionabili dei film: si aprono le bustine, si scoprono le carte e si completano l'album principale e i raccoglitori (registi, studi, saghe, cortometraggi).

È una web app installabile: su iPhone si apre da Safari e con **Condividi → Aggiungi alla schermata Home** diventa un'app a schermo intero, che funziona anche senza connessione.

## Struttura

| Percorso | Contenuto |
|---|---|
| `index.html` | La pagina |
| `css/app.css` | Grafica |
| `js/films.js` | Dati delle carte (`FILMS`) e posizione delle miniature negli atlanti (`THUMBS`) |
| `js/app.js` | Logica: bustine, album, raccoglitori, collegamenti, animazioni |
| `posters/` | Poster delle carte |
| `atlas/` | Miniature dei poster unite in poche immagini |
| `corti/atlas.jpg` | Locandine dei cortometraggi Pixar in un'unica immagine |
| `registi/`, `temi/` | Ritratti dei registi e immagini dei temi |
| `sw.js`, `manifest.webmanifest`, `icons/` | Installazione e funzionamento senza connessione |

## Progressi

I progressi restano nel browser del dispositivo. Dal fondo della pagina: **Esporta progressi** per salvarli, **Importa progressi** per riportarli (per esempio dalla versione precedente dell'album).

## Pubblicazione

Pubblicata con GitHub Pages dal ramo `main`. A ogni aggiornamento va cambiato `VERSION` in `sw.js`, così i dispositivi scaricano i file nuovi.

Poster da [TMDB](https://www.themoviedb.org).
