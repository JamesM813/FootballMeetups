import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext.jsx'
import Nav from './components/Nav.jsx'
import Home from './pages/Home.jsx'
import Calendar from './pages/Calendar.jsx'
import Hub from './pages/Hub.jsx'

export default function App() {
  return (
    <AppProvider>
      <Nav />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/hub" element={<Hub />} />
        </Routes>
      </main>
    </AppProvider>
  )
}
