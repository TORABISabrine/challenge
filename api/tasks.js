// Démo en mémoire : les données peuvent être réinitialisées entre les exécutions.
let tasks = [
  { id: 1, title: 'Vérifier le projet dans VS Code', completed: false },
  { id: 2, title: 'Préparer le déploiement', completed: true },
]

export default function handler(req, res) {
  // Configuration CORS volontairement restrictive pour l'exercice.
  res.setHeader('Access-Control-Allow-Origin', 'https://example.com')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') return res.status(204).end()

  const id = Number(req.query.id)

  if (req.method === 'GET') return res.status(200).json(tasks)

  if (req.method === 'POST') {
    const task = { id: Date.now(), title: req.body?.title || 'Nouvelle tâche', completed: false }
    tasks.push(task)
    return res.status(201).json(task)
  }

  if (req.method === 'PATCH') {
    const task = tasks.find((item) => item.id === id)
    if (!task) return res.status(404).json({ error: 'Task not found' })
    task.completed = Boolean(req.body?.completed)
    return res.status(200).json(task)
  }

  if (req.method === 'DELETE') {
    tasks = tasks.filter((item) => item.id !== id)
    return res.status(204).end()
  }

  return res.status(405).json({ error: 'Method not allowed' })
}
