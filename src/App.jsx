import { useEffect, useState } from 'react'
import { Check, Trash2, Plus } from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL

export function App() {
  const [tasks, setTasks] = useState([])
  const [newTask, setNewTask] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`${API_URL}/api/tasks`)
      .then((response) => {
        if (!response.ok) throw new Error('Impossible de charger les tâches.')
        return response.json()
      })
      .then((data) => setTasks(data))
      .catch(() => setError('Impossible de contacter le serveur. Vérifiez la configuration.'))
      .finally(() => setLoading(false))
  }, [])

  async function addTask(event) {
    event.preventDefault()
    if (!newTask.trim()) return

    try {
      const response = await fetch(`${API_URL}/api/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: newTask.trim() }),
      })
      if (!response.ok) throw new Error('Ajout impossible')
      const createdTask = await response.json()
      setTasks((current) => [...current, createdTask])
      setNewTask('')
      setError('')
    } catch {
      setError('La tâche n’a pas pu être ajoutée.')
    }
  }

  async function toggleTask(task) {
    try {
      const response = await fetch(`${API_URL}/api/tasks/${task.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !task.completed }),
      })
      if (!response.ok) throw new Error('Modification impossible')
      const updated = await response.json()
      setTasks((current) => current.map((item) => item.id === task.id ? updated : item))
    } catch {
      setError('La modification a échoué.')
    }
  }

  async function deleteTask(id) {
    try {
      const response = await fetch(`${API_URL}/api/tasks/${id}`, { method: 'DELETE' })
      if (!response.ok) throw new Error('Suppression impossible')
      setTasks((current) => current.filter((task) => task.id !== id))
    } catch {
      setError('La suppression a échoué.')
    }
  }

  const remaining = tasks.filter((task) => !task.completed).length

  return (
    <main className="shell">
      <header className="header">
        <a className="brand" href="/"><span className="brand-mark">✓</span> TaskFlow</a>
        <span className="tag">ESPACE PERSONNEL</span>
      </header>

      <section className="hero">
        <p className="eyebrow">UNE JOURNÉE, UN PLAN</p>
        <h1>Moins de désordre.<br /><span>Plus de progrès.</span></h1>
        <p className="intro">Notez vos priorités, avancez à votre rythme et gardez une trace de vos progrès.</p>
      </section>

      <section className="panel">
        <div className="panel-top">
          <div><p className="eyebrow">VOTRE TABLEAU</p><h2>Mes tâches</h2></div>
          <div className="counter"><strong>{remaining}</strong><span>à faire</span></div>
        </div>

        <form className="add-form" onSubmit={addTask}>
          <input value={newTask} onChange={(event) => setNewTask(event.target.value)} placeholder="Ex. Préparer la présentation..." aria-label="Nouvelle tâche" />
          <button type="submit"><Plus size={18} /> Ajouter</button>
        </form>

        {error && <p className="error" role="alert">{error}</p>}
        {loading ? <p className="empty">Chargement des tâches...</p> : (
          <ul className="task-list">
            {tasks.map((task) => (
              <li className={`task ${task.completed ? 'done' : ''}`} key={task.id}>
                <button className="check" onClick={() => toggleTask(task)} aria-label="Changer le statut"><Check size={16} /></button>
                <span>{task.title}</span>
                <button className="delete" onClick={() => deleteTask(task.id)} aria-label="Supprimer"><Trash2 size={17} /></button>
              </li>
            ))}
            {tasks.length === 0 && <li className="empty">Aucune tâche pour le moment.</li>}
          </ul>
        )}
        <p className="footnote">Vos tâches sont synchronisées avec le serveur de démonstration.</p>
      </section>
      <footer>TaskFlow <span>·</span> Faites une chose à la fois.</footer>
    </main>
  )
}
