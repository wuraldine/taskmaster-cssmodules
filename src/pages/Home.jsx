import { Link } from 'react-router-dom'
import useTasks from '../hooks/useTasks'
import styles from './Home.module.css'

function Home() {
  const { tasks } = useTasks()

  const totalTasks = tasks.length
  const completedTasks = tasks.filter((task) => task.completed).length
  const pendingTasks = totalTasks - completedTasks

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>¡Bienvenido a TaskMaster!</h2>
      <p className={styles.subtitle}>Tu organizador de tareas personal.</p>

      {/* Tarjetas de estadísticas */}
      <div className={styles.stats}>
        <div className={`${styles.statCard} ${styles.statCardBlue}`}>
          <p className={`${styles.statNumber} ${styles.statNumberBlue}`}>{totalTasks}</p>
          <p className={styles.statLabel}>Total</p>
        </div>
        <div className={`${styles.statCard} ${styles.statCardGreen}`}>
          <p className={`${styles.statNumber} ${styles.statNumberGreen}`}>{completedTasks}</p>
          <p className={styles.statLabel}>Completadas</p>
        </div>
        <div className={`${styles.statCard} ${styles.statCardYellow}`}>
          <p className={`${styles.statNumber} ${styles.statNumberYellow}`}>{pendingTasks}</p>
          <p className={styles.statLabel}>Pendientes</p>
        </div>
      </div>

      <Link to="/tasks" className={styles.link}>
        Ver mis tareas →
      </Link>
    </div>
  )
}

export default Home