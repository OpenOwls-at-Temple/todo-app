import { useState, useEffect } from 'react'
import { fetchTodos, createTodo, updateTodo, deleteTodo } from './api'
import TodoForm from './components/TodoForm'
import TodoTable from './components/TodoTable'
import './App.css'

export default function App() {
  const [todos, setTodos] = useState([])
  const [error, setError] = useState(null)
  const [selectedIds, setSelectedIds] = useState(new Set())

  // Load todos from the API on first render
  useEffect(() => {
    fetchTodos()
      .then(setTodos)
      .catch(() => setError('Could not load todos. Is the Flask server running?'))
  }, [])

  async function handleAdd(formData) {
    try {
      const newTodo = await createTodo(formData)
      setTodos((prev) => [...prev, newTodo])
      setError(null)
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleStatusChange(id, newStatus) {
    try {
      const updated = await updateTodo(id, { status: newStatus })
      setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)))
      setError(null)
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleDelete(id) {
    try {
      await deleteTodo(id)
      setTodos((prev) => prev.filter((t) => t.id !== id))
      setSelectedIds((prev) => { const next = new Set(prev); next.delete(id); return next })
      setError(null)
    } catch (err) {
      setError(err.message)
    }
  }

  // ── Checkbox selection ──────────────────────────────────────────────────

  function handleSelectToggle(id) {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  function handleSelectAll() {
    if (selectedIds.size === todos.length && todos.length > 0) {
      setSelectedIds(new Set())           // all already checked → uncheck all
    } else {
      setSelectedIds(new Set(todos.map((t) => t.id)))  // check all
    }
  }

  // ── Bulk actions ────────────────────────────────────────────────────────

  async function handleBulkAction(action) {
    if (!selectedIds.size) return
    const ids = [...selectedIds]

    try {
      if (action === 'delete') {
        await Promise.all(ids.map((id) => deleteTodo(id)))
        setTodos((prev) => prev.filter((t) => !selectedIds.has(t.id)))

      } else if (action === 'open' || action === 'closed') {
        const newStatus = action === 'open' ? 'Open' : 'Closed'
        const updated = await Promise.all(
          ids.map((id) => updateTodo(id, { status: newStatus }))
        )
        const updatedMap = Object.fromEntries(updated.map((t) => [t.id, t]))
        setTodos((prev) => prev.map((t) => updatedMap[t.id] ?? t))
      }

      setSelectedIds(new Set())
      setError(null)
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>📋 Todo List</h1>
      </header>

      <main className="app-main">
        {error && <div className="error-banner">{error}</div>}

        <TodoForm onAdd={handleAdd} />

        <TodoTable
          todos={todos}
          selectedIds={selectedIds}
          onStatusChange={handleStatusChange}
          onDelete={handleDelete}
          onSelectToggle={handleSelectToggle}
          onSelectAll={handleSelectAll}
          onBulkAction={handleBulkAction}
        />
      </main>
    </div>
  )
}
