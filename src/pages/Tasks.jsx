import useTasks from '../hooks/useTasks'
import TaskForm from '../components/TaskForm'
import TaskCard from '../components/TaskCard'
import styles from './Tasks.module.css'

function Tasks() {
  // Usamos nuestro custom hook — nos da el estado y las funciones
  const { tasks, saving, addTask, toggleComplete, deleteTask } = useTasks()

  // Calculamos cuántas tareas están completadas (función sincrónica)
  const completedCount = tasks.filter((task) => task.completed).length

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Mis Tareas</h2>

      {/* Estadística de tareas completadas */}
      <p className={styles.subtitle}>
        {completedCount} de {tasks.length} tareas completadas
      </p>

      {/* Formulario para agregar tareas */}
      <TaskForm onAdd={addTask} saving={saving} />

      {/* Lista de tareas */}
      {tasks.length === 0 ? (
        <p className={styles.empty}>
          No tienes tareas aún. ¡Agrega una! 🎉
        </p>
      ) : (
        <div>
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onComplete={toggleComplete}
              onDelete={deleteTask}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default Tasks