import './TodoRow.css'

const STATUSES = ['Open', 'In Progress', 'On Hold', 'Closed']

function formatDate(iso) {
  if (!iso) return '—'
  const d = new Date(iso)
  if (isNaN(d)) return iso
  return d.toLocaleString(undefined, {
    month: 'short', day: 'numeric', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  })
}

function statusClass(status) {
  return 'status-' + status.toLowerCase().replace(/\s+/g, '-')
}

export default function TodoRow({ todo, isSelected, onStatusChange, onDelete, onSelectToggle }) {
  return (
    <tr className={isSelected ? 'row-selected' : ''}>
      <td className="col-id">{todo.id}</td>
      <td className="col-name">{todo.name}</td>
      <td className="col-desc">{todo.description || '—'}</td>
      <td className="col-date">{formatDate(todo.start_time)}</td>
      <td className="col-date">{formatDate(todo.deadline)}</td>
      <td>
        <select
          className={`status-select ${statusClass(todo.status)}`}
          value={todo.status}
          onChange={(e) => onStatusChange(todo.id, e.target.value)}
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </td>
      <td>
        <button
          className="btn-delete"
          onClick={() => onDelete(todo.id)}
          title="Delete"
        >
          🗑
        </button>
      </td>
      <td className="col-check">
        <input
          type="checkbox"
          className="row-checkbox"
          checked={isSelected}
          onChange={() => onSelectToggle(todo.id)}
          aria-label={`Select "${todo.name}"`}
        />
      </td>
    </tr>
  )
}
