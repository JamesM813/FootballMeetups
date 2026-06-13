import { useMemo } from 'react'
import { useApp } from '../context/AppContext.jsx'
import { matches } from '../data/matches.js'
import MatchCard from '../components/MatchCard.jsx'
import styles from '../styles/Calendar.module.css'

function getWeekNumber(date) {
  const start = new Date('2026-06-13')
  const diffDays = Math.floor((date - start) / (1000 * 60 * 60 * 24))
  return Math.floor(diffDays / 7)
}

function formatDayHeader(dateStr) {
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
}

function weekLabel(weekNum) {
  const labels = ['This Week', 'Next Week', 'In Two Weeks', 'In Three Weeks']
  return labels[weekNum] || `Week ${weekNum + 1}`
}

export default function Calendar() {
  const { watchParties } = useApp()

  const grouped = useMemo(() => {
    const byDay = {}
    for (const wp of watchParties) {
      const match = wp.matchId && matches.find(m => m.id === wp.matchId)
      if (!match) continue
      const dayKey = match.datetime.slice(0, 10)
      if (!byDay[dayKey]) byDay[dayKey] = []
      byDay[dayKey].push(wp)
    }

    const days = Object.keys(byDay).sort()
    const weeks = {}
    for (const day of days) {
      const wk = getWeekNumber(new Date(day + 'T00:00:00'))
      if (!weeks[wk]) weeks[wk] = []
      weeks[wk].push({ day, parties: byDay[day] })
    }
    return weeks
  }, [watchParties])

  const weekNums = Object.keys(grouped).map(Number).sort((a, b) => a - b)

  return (
    <div className={styles.calendarPage}>
      <div className={styles.calendarHeader}>
        <div className="page-wrapper" style={{ padding: '1.5rem' }}>
          <h1 className={styles.pageTitle}>Match Calendar</h1>
          <p className={styles.pageSubtitle}>All upcoming watch parties across Boston</p>
        </div>
      </div>

      <div className="section-light">
        <div className="page-wrapper">
          {weekNums.map(wk => (
            <div key={wk}>
              <div className={styles.weekDivider}>
                <div className={styles.weekLine} />
                <span className={styles.weekLabel}>{weekLabel(wk)}</span>
                <div className={styles.weekLine} />
              </div>

              {grouped[wk].map(({ day, parties }) => (
                <div key={day} className={styles.dayGroup}>
                  <div className={styles.dayHeader}>
                    <span className={styles.dayName}>{formatDayHeader(day)}</span>
                    <span className={styles.dayCount}>
                      {parties.length} {parties.length === 1 ? 'party' : 'parties'}
                    </span>
                  </div>
                  <div className={styles.list}>
                    {[...parties]
                      .sort((a, b) => {
                        const ma = matches.find(m => m.id === a.matchId)
                        const mb = matches.find(m => m.id === b.matchId)
                        return new Date(ma?.datetime) - new Date(mb?.datetime)
                      })
                      .map(wp => <MatchCard key={wp.id} watchParty={wp} />)
                    }
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
