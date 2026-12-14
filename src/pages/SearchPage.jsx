import { useState } from 'react'
import { Alert, Button, Form, ListGroup, Spinner } from 'react-bootstrap'
import JobRow from '../components/JobRow.jsx'

const API_URL = 'https://strive-benchmark.herokuapp.com/api/jobs'
const RESULTS_LIMIT = 20

// Pagina di ricerca: la fetch parte al submit e i risultati restano nello stato locale, solo i preferiti vanno in Redux
export default function SearchPage() {
  const [query, setQuery] = useState('')
  const [jobs, setJobs] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')
    try {
      const url = new URL(API_URL)
      url.searchParams.set('search', query)
      url.searchParams.set('limit', RESULTS_LIMIT)
      const response = await fetch(url)
      if (!response.ok) throw new Error(`Errore ${response.status}`)
      const { data } = await response.json()
      setJobs(data)
    } catch (err) {
      setError(`Ricerca non riuscita: ${err.message}`)
    } finally {
      setIsLoading(false)
    }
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
      {error && <Alert variant="warning">{error}</Alert>}
      <ListGroup>
        {jobs.map((job) => (
          <JobRow key={job._id} job={job} />
        ))}
      </ListGroup>
    </>
  )
}
