import { useState, useEffect } from 'react'

function TasksView() {
  const [tasks, setTasks] = useState([])
  const [newTask, setNewTask] = useState('')

  // Cargar tareas del localStorage al iniciar
  useEffect(() => {
    const savedTasks = localStorage.getItem('pwa-tasks')
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks))
    } else {
      // Datos iniciales
      const initialTasks = [
        { id: 1, text: 'Completar la actividad PWA', completed: false },
        { id: 2, text: 'Estudiar para el examen de React', completed: true },
        { id: 3, text: 'Revisar documentación de Service Workers', completed: false }
      ]
      setTasks(initialTasks)
    }
  }, [])

  // Guardar en localStorage cuando las tareas cambien
  useEffect(() => {
    localStorage.setItem('pwa-tasks', JSON.stringify(tasks))
  }, [tasks])

  const addTask = () => {
    if (newTask.trim()) {
      const task = {
        id: Date.now(),
        text: newTask.trim(),
        completed: false
      }
      setTasks([...tasks, task])
      setNewTask('')
    }
  }

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const clearCompleted = () => {
    setTasks(tasks.filter(task => !task.completed))
  }

  const completedCount = tasks.filter(task => task.completed).length
  const pendingCount = tasks.filter(task => !task.completed).length

  return (
    <div className="view active">
      <h2>Mis Tareas</h2>
      
      <div className="task-stats">
        <span>Total: {tasks.length}</span>
        <span>Pendientes: {pendingCount}</span>
        <span>Completadas: {completedCount}</span>
      </div>

      <div className="task-input">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTask()}
          placeholder="Nueva tarea..."
        />
        <button onClick={addTask}>Agregar</button>
      </div>

      {tasks.length > 0 && (
        <button onClick={clearCompleted} className="btn-clear">
          Limpiar Completadas
        </button>
      )}

      <div className="tasks-list">
        {tasks.length === 0 ? (
          <p>No hay tareas. ¡Agrega una nueva!</p>
        ) : (
          tasks.map(task => (
            <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
              <label>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                />
                <span>{task.text}</span>
              </label>
              <button
                onClick={() => deleteTask(task.id)}
                className="btn-delete"
                aria-label="Eliminar tarea"
              >
                ×
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default TasksView