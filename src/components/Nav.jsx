import { NavLink, Link } from 'react-router-dom'
import styles from '../styles/Nav.module.css'

export default function Nav() {
  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand}>
          ⚽ Watch<span>Party</span>
        </Link>
        <div className={styles.links}>
          <NavLink
            to="/"
            end
            className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
          >
            Home
          </NavLink>
          <NavLink
            to="/calendar"
            className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
          >
            Calendar
          </NavLink>
          <NavLink
            to="/hub"
            className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
          >
            Hub
          </NavLink>
        </div>
      </div>
    </nav>
  )
}
