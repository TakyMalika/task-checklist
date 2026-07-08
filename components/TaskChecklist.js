import { useEffect, useState } from 'react'

export default function TaskChecklist() {
  const [tasks, setTasks] = useState([])
  const [text, setText] = useState('')

  useEffect(() => {
    try {
      const raw = localStorage.getItem('tasks')
      if (raw) setTasks(JSON.parse(raw))
    } catch (e) {}
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem('tasks', JSON.stringify(tasks))
    } catch (e) {}
  }, [tasks])

  function addTask(e) {
    e?.preventDefault()
    if (!text.trim()) return
    setTasks(prev => [
      ...prev,
      { id: Date.now(), text: text.trim(), done: false }
    ])
    setText('')
  }

  function toggleTask(id) {
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  function deleteTask(id) {
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  return (
    <div className="w-full max-w-md bg-white p-6 rounded-xl shadow-md">
      <h1 className="text-2xl font-semibold mb-4 text-center">Task Checklist</h1>

      <form onSubmit={addTask} className="flex gap-2 mb-4">
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Add a new task"
          className="flex-1 px-3 py-2 border rounded"
        />
        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">
          Add
        </button>
      </form>

      <ul className="space-y-2">
        {tasks.map(task => (
          <li key={task.id} className="flex items-center justify-between">
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTask(task.id)}
                className="w-4 h-4"
              />
              <span className={`select-none ${task.done ? 'line-through text-gray-400' : ''}`}>
                {task.text}
              </span>
            </label>
            <button onClick={() => deleteTask(task.id)} className="text-red-500">
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
