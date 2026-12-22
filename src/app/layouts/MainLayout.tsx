import { Activity } from 'react'
import { NavLink, useOutlet } from 'react-router'
import DashboardPage from '@/pages/dashboard'
import styles from './MainLayout.module.css'

export const MainLayout = () => {
  const outlet = useOutlet()

  return (
    <div className="page-container">
      <header className={styles.header}>
        <div className={styles.logo}>Mentory Dashboard</div>

        <nav className={styles.navigation} aria-label="Основная навигация">
          <NavLink to="/" end className={styles.link}>
            Каталог курсов
          </NavLink>

          <NavLink to="/search-lab" className={styles.link}>
            Лаборатория поиска
          </NavLink>
        </nav>
      </header>

      <main className={styles.main}>
        <Activity mode={outlet ? 'hidden' : 'visible'}>
          <DashboardPage />
        </Activity>

        {outlet}
      </main>
    </div>
  )
}
