import { Container, Nav, Navbar } from 'react-bootstrap'
import { useSelector } from 'react-redux'
import { NavLink, Route, Routes } from 'react-router'
import FavouritesPage from './pages/FavouritesPage.jsx'
import SearchPage from './pages/SearchPage.jsx'

// App: navbar con il numero dei preferiti letto dallo store e, sotto, la pagina della rotta
export default function App() {
  const favouritesCount = useSelector((state) => state.favourites.list.length)

  return (
    <>
      <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand>Remote Jobs</Navbar.Brand>
          <Nav>
            <Nav.Link as={NavLink} to="/" end>
              Cerca
            </Nav.Link>
            <Nav.Link as={NavLink} to="/favourites">
              Preferiti ({favouritesCount})
            </Nav.Link>
          </Nav>
        </Container>
      </Navbar>
      <Container as="main" className="py-4">
        <Routes>
          <Route path="/" element={<SearchPage />} />
          <Route path="/favourites" element={<FavouritesPage />} />
          <Route path="*" element={<p>Pagina non trovata.</p>} />
        </Routes>
      </Container>
    </>
  )
}
