import { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import MatchCard from '../components/MatchCard.jsx'
import SubmitModal from '../components/SubmitModal.jsx'
import styles from '../styles/Hub.module.css'

export default function Hub() {
  const { watchParties } = useApp()
  const [showModal, setShowModal] = useState(false)

  const communityParties = watchParties.filter(wp => wp.confirmedBy === 'community')
  const staffParties = watchParties.filter(wp => wp.confirmedBy === 'staff')

  return (
    <>
      {/* Dark header banner */}
      <div className={styles.banner}>
        <div className="page-wrapper" style={{ padding: '1.5rem' }}>
          <h1 className={styles.bannerTitle}>Crowdsourcing Hub</h1>
          <p className={styles.bannerText}>
            Know a pub in Boston showing a match that isn't listed? Share it with the community —
            your tip goes live immediately.
          </p>
          <button className={styles.submitBtn} onClick={() => setShowModal(true)}>
            + Submit a Watch Party
          </button>
        </div>
      </div>

      {/* Light section — community tips */}
      <div className="section-light">
        <div className="page-wrapper">
          <span className="section-heading">Community Tips</span>
          {communityParties.length > 0 ? (
            <div className={styles.list}>
              {communityParties.map(wp => <MatchCard key={wp.id} watchParty={wp} />)}
            </div>
          ) : (
            <p className={styles.empty}>No community tips yet — be the first to submit one!</p>
          )}
        </div>
      </div>

      {/* Dark footer stats */}
      <div className="page-wrapper">
        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNum}>{watchParties.length}</span>
            <span className={styles.statLabel}>Total Watch Parties</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNum}>{staffParties.length}</span>
            <span className={styles.statLabel}>Staff Confirmed</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNum}>{communityParties.length}</span>
            <span className={styles.statLabel}>Community Tips</span>
          </div>
        </div>
      </div>

      {showModal && <SubmitModal onClose={() => setShowModal(false)} />}
    </>
  )
}
