# Progettazione: lo slice dei preferiti

Come funziona `src/store/favouritesSlice.js`, il pezzo di Redux che tiene l'elenco dei lavori preferiti.

## L'albero dei componenti

```
main.jsx            → punto d'ingresso, non un componente
└─ Provider (store Redux)
   └─ BrowserRouter
      └─ App        → navbar + Routes
         ├─ SearchPage      (rotta "/")
         │   └─ JobRow × N  (un risultato della ricerca)
         └─ FavouritesPage  (rotta "/favourites")
             └─ JobRow × N  (un preferito)
```

`JobRow` è la riga di un lavoro e la usano tutte e due le pagine. I preferiti servono a componenti lontani
fra loro: la navbar ne conta il numero, `FavouritesPage` li elenca, ogni `JobRow` controlla se il suo lavoro
è tra questi. Per questo stanno nello store e non passano di padre in figlio come prop.

## Lo slice

> Versione del 14/12, aggiornata in [Refactor 15/12](#refactor-1512).

```js
const favouritesSlice = createSlice({
  name: 'favourites',
  initialState: [],
  reducers: {
    addFavourite: (state, action) => {
      if (!state.some((job) => job._id === action.payload._id)) {
        state.push(action.payload)
      }
    },
    removeFavourite: (state, action) => state.filter((job) => job._id !== action.payload),
  },
})
```

- **Lo stato** è un array di lavori interi, non di `_id`: la pagina dei preferiti ha già titolo, azienda e link
  e non rifà la fetch.
- **`addFavourite(job)`** aggiunge il lavoro, ma solo se il suo `_id` non c'è già. Il `push` non viola
  l'immutabilità perché dentro `createSlice` lavora Immer: `state` è una bozza e Immer ne ricava un array nuovo.
- **`removeFavourite(id)`** riceve solo l'`_id` e restituisce un array nuovo con `filter`.
- **`createSlice` genera le azioni** da solo: `addFavourite(job)` diventa
  `{ type: 'favourites/addFavourite', payload: job }`.

In `store.js` il reducer va sotto la chiave `favourites`, per questo i componenti leggono `state.favourites`.

## Il giro completo: clic sulla stella

**Action → Reducer → Store → UI**:

1. In `JobRow` il clic sulla stella chiama `dispatch(addFavourite(job))`.
2. Il reducer riceve lo stato attuale e l'azione e restituisce l'array con il lavoro in più.
3. Lo store salva lo stato nuovo e ogni `useSelector` si ricalcola.
4. La navbar passa a «Preferiti (1)» e la stella si riempie.

Per togliere è lo stesso giro con `removeFavourite(job._id)`.

## Cosa resta fuori da Redux

> Versione del 14/12, aggiornata in [Refactor 15/12](#refactor-1512).

I risultati della ricerca stanno nello `useState` di `SearchPage`, perché servono solo lì. I preferiti vivono in
memoria e si perdono ricaricando la pagina: la consegna non chiede di salvarli.

## Test

> Versione del 14/12, aggiornata in [Refactor 15/12](#refactor-1512).

`src/store/favouritesSlice.test.js` prova il reducer senza React: aggiunge un lavoro, non lo aggiunge due volte,
lo rimuove.

## Refactor 15/12

Lo store ora ha due fette, ognuna con il suo stato iniziale e il suo reducer:

```js
{
  favourites: { list: [] },
  jobs: { list: [], isLoading: false, error: null },
}
```

### I preferiti

L'array sta dentro `list`, quindi i componenti leggono `state.favourites.list`. Cambia anche `removeFavourite`: prima
restituiva l'array nuovo, ora assegna il risultato di `filter` a `state.list` e Immer ne ricava lo stato nuovo.
Le azioni si usano come prima: `addFavourite(job)` e `removeFavourite(id)`.

### La ricerca: `src/store/jobsSlice.js`

Un reducer è una funzione pura e non può fare una fetch: la fa l'action creator. `createAsyncThunk` riceve il nome
dell'azione e la funzione asincrona, e manda da solo tre azioni. La slice le ascolta in `extraReducers`, perché non
nascono dai suoi `reducers`:

| Azione | Quando parte | Cosa fa il reducer |
|---|---|---|
| `jobs/fetch/pending` | appena si fa il dispatch | `isLoading = true`, `error = null` |
| `jobs/fetch/fulfilled` | la fetch è riuscita | `isLoading = false`, `list` = i lavori (`action.payload`) |
| `jobs/fetch/rejected` | la funzione ha lanciato un errore | `isLoading = false`, `error` = il messaggio (`action.error.message`) |

`fetch` non lancia errori per le risposte 404 o 500: per questo `fetchJobs` controlla `response.ok` e fa `throw`.

### Il giro completo: clic su «Cerca»

1. In `SearchPage` il submit chiama `dispatch(fetchJobs(query))`.
2. Parte `pending`: compare lo spinner e sparisce l'eventuale errore di prima.
3. La fetch risponde e parte `fulfilled` con i lavori, oppure `rejected` con il messaggio.
4. `useSelector` legge la fetta `jobs` aggiornata e la pagina mostra la lista o l'avviso.

### Cosa resta fuori da Redux

Il testo della casella di ricerca (`query`) resta nello `useState` di `SearchPage`, perché serve solo al form. I
risultati nello store restano anche cambiando pagina; ricaricando il sito si perdono, come i preferiti.

### Test

`src/store/jobsSlice.test.js` usa uno store vero e una fetch finta: controlla il caricamento, i risultati salvati,
l'errore HTTP e l'errore che sparisce con la ricerca dopo. I 3 test dei preferiti usano la forma `{ list: [...] }`.
