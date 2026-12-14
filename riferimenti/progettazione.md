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

I risultati della ricerca stanno nello `useState` di `SearchPage`, perché servono solo lì. I preferiti vivono in
memoria e si perdono ricaricando la pagina: la consegna non chiede di salvarli.

## Test

`src/store/favouritesSlice.test.js` prova il reducer senza React: aggiunge un lavoro, non lo aggiunge due volte,
lo rimuove.
