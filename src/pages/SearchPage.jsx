import { useState } from 'react'
import { Alert, Button, Form, ListGroup, Spinner } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import JobRow from '../components/JobRow.jsx'
import { fetchJobs } from '../store/jobsSlice.js'

// Pagina di ricerca: al submit manda fetchJobs e legge i risultati dallo store; solo il testo della casella è locale
export default function SearchPage() {
  const [query, setQuery] = useState('')
  const dispatch = useDispatch()
  const { list: jobs, isLoading, error } = useSelector((state) => state.jobs)

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(fetchJobs(query))
  }

  return (
    <>
      <h1 className="h3 mb-3">Lavori da remoto</h1>
      <Form onSubmit={handleSubmit} className="d-flex gap-2 mb-4">
        <Form.Control
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Es. developer"
          aria-label="Cerca un lavoro"
          required
        />
        <Button type="submit">Cerca</Button>
      </Form>
      {isLoading && (
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Caricamento…</span>
        </Spinner>
      )}
      {error && <Alert variant="warning">Ricerca non riuscita: {error}</Alert>}
      <ListGroup>
        {jobs.map((job) => (
          <JobRow key={job._id} job={job} />
        ))}
      </ListGroup>
    </>
  )
}
