import { createContext, useContext, useState } from 'react'
import { watchParties as initialParties } from '../data/watchParties.js'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [favoriteTeams, setFavoriteTeams] = useState(new Set())
  const [watchParties, setWatchParties] = useState(initialParties)

  function toggleFavorite(teamId) {
    setFavoriteTeams(prev => {
      const next = new Set(prev)
      if (next.has(teamId)) next.delete(teamId)
      else next.add(teamId)
      return next
    })
  }

  function addSubmission({ freeMatchText, freeLocationText, notes }) {
    const newEntry = {
      id: `wp-user-${Date.now()}`,
      freeMatchText,
      freeLocationText,
      notes,
      confirmedBy: 'community',
    }
    setWatchParties(prev => [...prev, newEntry])
  }

  return (
    <AppContext.Provider value={{ favoriteTeams, toggleFavorite, watchParties, addSubmission }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  return useContext(AppContext)
}
