import { useEffect, useRef, useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import styles from '../styles/SubmitModal.module.css'

export default function SubmitModal({ onClose }) {
  const { addSubmission } = useApp()
  const [freeMatchText, setFreeMatchText] = useState('')
  const [freeLocationText, setFreeLocationText] = useState('')
  const [notes, setNotes] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const firstFocusRef = useRef(null)
  const overlayRef = useRef(null)

  useEffect(() => {
    firstFocusRef.current?.focus()
    const prev = document.activeElement
    function onKey(e) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      prev?.focus()
    }
  }, [onClose])

  function handleOverlayClick(e) {
    if (e.target === overlayRef.current) onClose()
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!freeMatchText.trim()) return
    addSubmission({ freeMatchText: freeMatchText.trim(), freeLocationText: freeLocationText.trim(), notes: notes.trim() })
    setSubmitted(true)
    setTimeout(onClose, 2200)
  }

  return (
    <div
      className={styles.overlay}
      ref={overlayRef}
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className={styles.modal}>
        <button className={styles.close} onClick={onClose} aria-label="Close modal">✕</button>
        <h2 className={styles.title} id="modal-title">Submit a Watch Party</h2>
        <p className={styles.subtitle}>Know where the locals are watching? Share it with the crew.</p>

        {submitted ? (
          <div className={styles.toast}>
            ✔ Cheers! Your tip has been added to the board.
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="free-match">Match *</label>
              <input
                id="free-match"
                type="text"
                className={styles.input}
                placeholder="e.g. Arsenal vs Real Madrid"
                value={freeMatchText}
                onChange={e => setFreeMatchText(e.target.value)}
                ref={firstFocusRef}
                required
              />
              <span className={styles.hint}>Team names, competition, date — whatever you know</span>
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="free-location">Pub / Bar</label>
              <input
                id="free-location"
                type="text"
                className={styles.input}
                placeholder="e.g. The Burren, Davis Square"
                value={freeLocationText}
                onChange={e => setFreeLocationText(e.target.value)}
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="notes">Notes</label>
              <textarea
                id="notes"
                className={styles.textarea}
                placeholder="e.g. Big screen in the back, doors open 30 min before kickoff..."
                value={notes}
                onChange={e => setNotes(e.target.value)}
              />
            </div>

            <div className={styles.actions}>
              <button type="button" className={styles.btnCancel} onClick={onClose}>Cancel</button>
              <button type="submit" className={styles.btnSubmit} disabled={!freeMatchText.trim()}>
                Post It
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
