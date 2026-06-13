import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import { teams, LEAGUES } from '../data/teams.js'
import { matches } from '../data/matches.js'
import MatchCard from '../components/MatchCard.jsx'
import styles from '../styles/Home.module.css'

function getSortedParties(watchParties) {
  return [...watchParties].sort((a, b) => {
    const ma = matches.find(m => m.id === a.matchId)
    const mb = matches.find(m => m.id === b.matchId)
    return new Date(ma?.datetime || 0) - new Date(mb?.datetime || 0)
  })
}

function filterByFavorites(watchParties, favoriteTeams) {
  if (favoriteTeams.size === 0) return []
  return watchParties.filter(wp => {
    if (wp.freeMatchText) return false
    const match = matches.find(m => m.id === wp.matchId)
    return match && (favoriteTeams.has(match.homeTeamId) || favoriteTeams.has(match.awayTeamId))
  })
}

export default function Home() {
  const { watchParties, favoriteTeams, toggleFavorite } = useApp()
  const [teamSearch, setTeamSearch] = useState('')
  const [leagueFilter, setLeagueFilter] = useState('All')

  const filteredTeams = useMemo(() => {
    return teams.filter(t => {
      const leagueMatch = leagueFilter === 'All' || t.league === leagueFilter
      const searchMatch = !teamSearch || t.name.toLowerCase().includes(teamSearch.toLowerCase())
      return leagueMatch && searchMatch
    })
  }, [teamSearch, leagueFilter])

  const allSorted = useMemo(() => getSortedParties(watchParties), [watchParties])
  const favFiltered = useMemo(
    () => getSortedParties(filterByFavorites(watchParties, favoriteTeams)),
    [watchParties, favoriteTeams]
  )

  const selectedTeams = teams.filter(t => favoriteTeams.has(t.id))

  return (
    <>
      <div className={styles.hero}>
        <h1 className={styles.heroTitle}>Boston Soccer Watch Parties</h1>
        <p className={styles.heroSub}>Find your match. Find your pub. Find your people.</p>
      </div>

      {/* Team search — light panel */}
      <div className="section-light">
        <div className="page-wrapper">
          <div className={styles.searchSection}>
            <span className="section-heading">Follow Your Clubs</span>

            <div className={styles.searchRow}>
              <input
                type="search"
                className={styles.searchInput}
                placeholder="Search teams..."
                value={teamSearch}
                onChange={e => setTeamSearch(e.target.value)}
                aria-label="Search teams"
              />
            </div>

            <div className={styles.leagueTabs}>
              {LEAGUES.map(league => (
                <button
                  key={league}
                  className={`${styles.leagueTab} ${leagueFilter === league ? styles.activeTab : ''}`}
                  onClick={() => setLeagueFilter(league)}
                >
                  {league}
                </button>
              ))}
            </div>

            {filteredTeams.length > 0 ? (
              <div className={styles.teamGrid}>
                {filteredTeams.map(team => (
                  <button
                    key={team.id}
                    className={`${styles.teamChip} ${favoriteTeams.has(team.id) ? styles.selected : ''}`}
                    onClick={() => toggleFavorite(team.id)}
                    aria-pressed={favoriteTeams.has(team.id)}
                  >
                    <span className={styles.chipCrest}>{team.crest}</span>
                    {team.name}
                  </button>
                ))}
              </div>
            ) : (
              <p className={styles.noResults}>No teams match "{teamSearch}"</p>
            )}

            {selectedTeams.length > 0 && (
              <div className={styles.selectedBar}>
                <span className={styles.selectedLabel}>Following:</span>
                <div className={styles.selectedPills}>
                  {selectedTeams.map(t => (
                    <span key={t.id} className={styles.selectedPill}>
                      {t.crest} {t.name}
                      <button
                        className={styles.pillRemove}
                        onClick={() => toggleFavorite(t.id)}
                        aria-label={`Remove ${t.name}`}
                      >×</button>
                    </span>
                  ))}
                </div>
                <button
                  className={styles.clearAll}
                  onClick={() => selectedTeams.forEach(t => toggleFavorite(t.id))}
                >
                  Clear all
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="page-wrapper">
        {/* Filtered by favorites */}
        {favoriteTeams.size > 0 && (
          <div className={styles.section}>
            <span className="section-heading">Your Teams' Fixtures</span>
            {favFiltered.length > 0 ? (
              <div className={styles.grid}>
                {favFiltered.map(wp => <MatchCard key={wp.id} watchParty={wp} />)}
              </div>
            ) : (
              <p className={styles.empty}>No upcoming watch parties for your selected clubs yet.</p>
            )}
          </div>
        )}

        {/* All upcoming */}
        <div className={styles.section}>
          <span className="section-heading">Upcoming Fixtures</span>
          <div className={styles.grid}>
            {allSorted.map(wp => <MatchCard key={wp.id} watchParty={wp} />)}
          </div>
        </div>

        <p style={{ color: 'var(--chalk-faint)', fontSize: '0.85rem', marginTop: '1rem' }}>
          Know a pub showing a game? <Link to="/hub">Submit it to the Hub →</Link>
        </p>
      </div>
    </>
  )
}
