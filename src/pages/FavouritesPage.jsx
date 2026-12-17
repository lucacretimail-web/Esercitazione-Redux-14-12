import { ListGroup } from 'react-bootstrap'
import { useSelector } from 'react-redux'
import JobRow from '../components/JobRow.jsx'

// Pagina dei preferiti: legge l'elenco dallo store
export default function FavouritesPage() {
  const favourites = useSelector((state) => state.favourites.list)

  return (
    <>
      <h1 className="h3 mb-3">Preferiti</h1>
      {favourites.length === 0 ? (
        <p>Nessun preferito: aggiungine uno dalla ricerca con la stella.</p>
      ) : (
        <ListGroup>
          {favourites.map((job) => (
            <JobRow key={job._id} job={job} />
          ))}
        </ListGroup>
      )}
    </>
  )
}
