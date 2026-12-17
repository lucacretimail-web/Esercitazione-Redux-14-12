# Remote Jobs — Ricerca di lavori da remoto con i preferiti in Redux

App in React per cercare offerte di lavoro da remoto e salvare le preferite. Si scrive una parola
(es. «developer»), si vedono 20 risultati con titolo, azienda e categoria; la stella aggiunge o toglie un lavoro
dai preferiti, che hanno una pagina loro. Il numero dei preferiti è sempre nella barra in alto.

Esercitazione della settimana 11 del master EPICODE (W11-D1): Redux Toolkit in un progetto React.
La consegna è in [`riferimenti/consegna.md`](riferimenti/consegna.md); l'albero dei componenti e il funzionamento
dello slice dei preferiti sono in [`riferimenti/progettazione.md`](riferimenti/progettazione.md).

---

## ▶️ Avvio

Serve Node 20.19 o più recente (lo chiede Vite 8).

```bash
npm i
npm run dev      # sviluppo, su http://localhost:5173
npm test         # test del reducer (Vitest)
npm run lint     # controllo del codice (Oxlint)
npm run build    # versione da pubblicare, in dist/
```

---

## 📋 Piano d'azione

Il progetto di partenza non c'era: l'app è stata creata da zero, la più piccola che soddisfa la consegna.

| Fase | Cosa | Fatto |
|---|---|---|
| Base | App Vite + React, ricerca sull'API con lista dei risultati | ✅ |
| Intermedia | Store Redux con lo slice dei preferiti, stella per aggiungere/togliere | ✅ |
| Avanzata | Pagina `/favourites` con React Router, contatore in navbar, test del reducer | ✅ |

---

## 🗂️ Struttura dei file

> Versione del 14/12. Cosa è cambiato dopo è in [Refactor 15/12](#refactor-1512).

| File | Cosa fa |
|---|---|
| `src/main.jsx` | CSS di Bootstrap, `<Provider store>` e `<BrowserRouter>` attorno all'app |
| `src/App.jsx` | Navbar con «Cerca» e «Preferiti (n)», rotte `/`, `/favourites` e `*` |
| `src/store/store.js` | `configureStore` con la fetta `favourites` |
| `src/store/favouritesSlice.js` | `createSlice` dei preferiti: `addFavourite`, `removeFavourite` |
| `src/store/favouritesSlice.test.js` | 3 test del reducer |
| `src/pages/SearchPage.jsx` | Form di ricerca, fetch all'API, caricamento ed errore |
| `src/pages/FavouritesPage.jsx` | Lista dei preferiti letta dallo store |
| `src/components/JobRow.jsx` | Riga di un lavoro con la stella |
| `riferimenti/consegna.md` | Testo della consegna |
| `riferimenti/progettazione.md` | Albero dei componenti e spiegazione dello slice dei preferiti |

---

## 🔁 Redux

> Versione del 14/12. Cosa è cambiato dopo è in [Refactor 15/12](#refactor-1512).

Il flusso è quello del corso: **Action → Reducer → Store → UI**.

- **Slice** (`favouritesSlice.js`): lo stato è un array di lavori. Si salva l'oggetto intero, non solo l'id,
  così la pagina dei preferiti si rende senza rifare la chiamata all'API.
- **Store** (`store.js`): una sola fetta, `favourites`.
- **Provider** (`main.jsx`): rende lo store disponibile a tutta l'app.
- **Lettura** con `useSelector`: la navbar legge solo il numero, `JobRow` solo se il suo lavoro è tra i preferiti.
- **Scrittura** con `useDispatch`: la stella manda `addFavourite(job)` o `removeFavourite(id)`.

```jsx
// JobRow.jsx
const isFavourite = useSelector((state) => state.favourites.some((favourite) => favourite._id === job._id))

const handleToggle = () => {
  dispatch(isFavourite ? removeFavourite(job._id) : addFavourite(job))
}
```

Con Immer (dentro `createSlice`) `addFavourite` può scrivere `state.push(...)`; `removeFavourite` restituisce
invece un array nuovo con `filter`. `addFavourite` controlla l'`_id` e non aggiunge due volte lo stesso lavoro.

I risultati della ricerca restano nello stato locale di `SearchPage` (`useState`): servono solo a quella pagina,
mentre i preferiti li leggono la navbar, la ricerca e la pagina dei preferiti.

---

## 🌐 API

`GET https://strive-benchmark.herokuapp.com/api/jobs?search=<testo>&limit=20` → `{ data: [...] }`.
Di ogni lavoro si usano `_id`, `url`, `title`, `company_name` e `category`. La fetch controlla `response.ok`;
durante la chiamata compare uno `Spinner`, un errore si vede in un `Alert` giallo.

---

## ♿ Accessibilità

- Il campo di ricerca ha un `aria-label`; lo spinner ha `role="status"` e un testo nascosto.
- La stella è un `<button>` con `aria-label` («Aggiungi ai preferiti» / «Togli dai preferiti») e `aria-pressed`.
- I link alle offerte si aprono in una nuova scheda con `rel="noreferrer"`.
- Colori e componenti di Bootstrap, senza CSS proprio.

---

## ✅ Requisiti della consegna

- [x] Pattern Redux in un progetto React funzionante (Redux Toolkit + react-redux)
- [x] Elenco dei preferiti nello store di Redux
- [x] L'utente può aggiungere e rimuovere preferiti
- [x] Lista dei preferiti in una pagina separata (`/favourites`)

---

## 🔍 Verifica

> Versione del 14/12. Cosa è cambiato dopo è in [Refactor 15/12](#refactor-1512).

- `npm run lint`: 0 avvisi; `npm test`: 3 test su 3 verdi; `npm run build`: riuscita.
- Prova nel browser: la ricerca «developer» restituisce 20 lavori; due stelle portano la navbar a «Preferiti (2)»;
  nella pagina dei preferiti se ne toglie uno e la navbar scende a «Preferiti (1)»; tornando alla ricerca la stella
  di quel lavoro è ancora piena. Console senza errori, nessuno scorrimento orizzontale a 360 px e a 1440 px.

---

## Refactor 15/12

Esercitazione W11-D2, reducers multipli e operazioni asincrone, sullo stesso progetto. La consegna è in fondo a
[`riferimenti/consegna.md`](riferimenti/consegna.md), la spiegazione della nuova fetta in fondo a
[`riferimenti/progettazione.md`](riferimenti/progettazione.md).

### Cosa è cambiato

| | 14/12 | 15/12 |
|---|---|---|
| Fette dello store | `favourites` | `favourites` e `jobs` |
| Stato dei preferiti | `[]` | `{ list: [] }` |
| Risultati, caricamento, errore | tre `useState` in `SearchPage` | fetta `jobs`: `{ list: [], isLoading: false, error: null }` |
| Fetch all'API | dentro `SearchPage` | nell'action creator asincrono `fetchJobs` |
| Tornando dai preferiti alla ricerca | i risultati si perdono | i risultati sono ancora lì |

Nello stato locale di `SearchPage` resta solo il testo della casella, che serve al form.

### File nuovi e modificati

| File | Cosa cambia |
|---|---|
| `src/store/jobsSlice.js` | Nuovo: `fetchJobs` con `createAsyncThunk` e il reducer dei risultati |
| `src/store/jobsSlice.test.js` | Nuovo: 4 test con uno store vero e la fetch finta |
| `src/store/store.js` | Seconda fetta, `jobs` |
| `src/store/favouritesSlice.js` e il suo test | Stato `{ list: [] }` |
| `src/pages/SearchPage.jsx` | Manda `dispatch(fetchJobs(query))` e legge `state.jobs` |
| `src/App.jsx`, `src/components/JobRow.jsx`, `src/pages/FavouritesPage.jsx` | Leggono `state.favourites.list` |

### Requisiti della consegna

- [x] Action creators riscritti come a lezione: li genera `createSlice` (`addFavourite`, `removeFavourite`)
- [x] Secondo reducer per i risultati della ricerca (`jobs`)
- [x] Action creator asincrono per il dispatch dei risultati (`fetchJobs`)

### Verifica

- `npm run lint`: 0 avvisi; `npm test`: 7 test su 7 verdi; `npm run build`: riuscita.
- Prova nel browser: «developer» mostra lo spinner e poi 20 lavori; due stelle portano la navbar a «Preferiti (2)»,
  togliendone uno scende a «Preferiti (1)»; tornando alla ricerca i 20 risultati ci sono ancora, con la stella giusta.
  Se la fetch fallisce compare l'avviso, che sparisce con la ricerca riuscita dopo. Console senza errori.
