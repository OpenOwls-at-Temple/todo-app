import { useState } from 'react'
import './TodoForm.css'

const STATUSES = ['Open', 'In Progress', 'On Hold', 'Closed']

const EMPTY = {
  name: '',
  description: '',
  start_time: '',
  deadline: '',
  status: 'Open',
}

export default function TodoForm({ onAdd }) {
  const [open, setOpen] = useState(true)
  const [form, setForm] = useState(EMPTY)

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    await onAdd(form)
    setForm(EMPTY)
  }

  return (
    <section className="todo-form-section">
      <button
        className="form-toggle"
        onClick={() => setOpen((o) => !o)}
        type="button"
      >
        {open ? '▾' : '▸'} Add New Todo
      </button>

      {open && (
        <form className="todo-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Name *</label>
              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="Short name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="status">Status</label>
              <select
                id="status"
                name="status"
                value={form.status}
                onChange={handleChange}
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="start_time">Start Time</label>
              <input
                id="start_time"
                name="start_time"
                type="datetime-local"
                value={form.start_time}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="deadline">Deadline</label>
              <input
                id="deadline"
                name="deadline"
                type="datetime-local"
                value={form.deadline}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group full-width">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Optional details…"
              rows={2}
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-add">Add Todo</button>
          </div>
        </form>
      )}
    </section>
  )
}
