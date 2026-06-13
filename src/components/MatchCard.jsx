import { teams } from '../data/teams.js'
import { locations } from '../data/locations.js'
import { matches } from '../data/matches.js'
import styles from '../styles/MatchCard.module.css'

function formatDate(datetimeStr) {
  const d = new Date(datetimeStr)
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
}

function formatTime(datetimeStr) {
  const d = new Date(datetimeStr)
  return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
}

function FreeTextCard({ watchParty }) {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.matchup}>
          {watchParty.freeMatchText}
        </div>
        <div className={styles.badges}>
          <span className="badge badge--community">Community</span>
        </div>
      </div>
      {watchParty.freeLocationText && (
        <div className={styles.location}>
          <span className={styles.pin}>📍</span>
          <span className={styles.locationName}>{watchParty.freeLocationText}</span>
        </div>
      )}
      {watchParty.notes && (
        <p className={styles.notes}>{watchParty.notes}</p>
      )}
    </div>
  )
}

export default function MatchCard({ watchParty }) {
  if (watchParty.freeMatchText) {
    return <FreeTextCard watchParty={watchParty} />
  }

  const match = matches.find(m => m.id === watchParty.matchId)
  if (!match) return null

  const home = teams.find(t => t.id === match.homeTeamId)
  const away = teams.find(t => t.id === match.awayTeamId)
  const location = locations.find(l => l.id === watchParty.locationId)
  if (!home || !away || !location) return null

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.matchup}>
          <span className={styles.crest}>{home.crest}</span>
          {home.name}
          <span className={styles.versus}> vs </span>
          <span className={styles.crest}>{away.crest}</span>
          {away.name}
        </div>
        <div className={styles.badges}>
          <span className="badge badge--league">{match.competition}</span>
          <span className={`badge badge--${watchParty.confirmedBy}`}>
            {watchParty.confirmedBy === 'staff' ? 'Confirmed' : 'Community'}
          </span>
        </div>
      </div>

      <div className={styles.meta}>
        <span className={styles.date}>{formatDate(match.datetime)}</span>
        <span className={styles.time}>{formatTime(match.datetime)}</span>
      </div>

      <div className={styles.location}>
        <span className={styles.pin}>📍</span>
        <span className={styles.locationName}>{location.name}</span>
        <span className={styles.neighborhood}>— {location.neighborhood}</span>
      </div>
    </div>
  )
}
