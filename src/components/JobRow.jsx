import { Button, ListGroup } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { addFavourite, removeFavourite } from '../store/favouritesSlice.js'

// Riga di un lavoro: la stella dice se è nei preferiti e al clic lo aggiunge o lo toglie dallo store
export default function JobRow({ job }) {
  const dispatch = useDispatch()
  const isFavourite = useSelector((state) => state.favourites.list.some((favourite) => favourite._id === job._id))

  const handleToggle = () => {
    dispatch(isFavourite ? removeFavourite(job._id) : addFavourite(job))
  }

  return (
    <ListGroup.Item className="d-flex justify-content-between align-items-center gap-3">
      <div>
        <a href={job.url} target="_blank" rel="noreferrer" className="fw-semibold">
          {job.title}
        </a>
        <div className="small text-body-secondary">
          {job.company_name} · {job.category}
        </div>
      </div>
      <Button
        variant={isFavourite ? 'warning' : 'outline-warning'}
        onClick={handleToggle}
        aria-pressed={isFavourite}
        aria-label={isFavourite ? 'Togli dai preferiti' : 'Aggiungi ai preferiti'}
      >
        {isFavourite ? '★' : '☆'}
      </Button>
    </ListGroup.Item>
  )
}
