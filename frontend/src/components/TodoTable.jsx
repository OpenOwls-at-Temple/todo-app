import { useState } from 'react'
import TodoRow from './TodoRow'
import './TodoTable.css'

const BULK_ACTIONS = [
  { value: 'delete', label: 'Delete' },
  { value: 'open',   label: 'Set Status: Open' },
  { value: 'closed', label: 'Set Status: Closed' },
]

export default function TodoTable({
  todos,
  selectedIds,
  onStatusChange,
  onDelete,
  onSelectToggle,
  onSelectAll,
  onBulkAction,
}) {
  const [bulkAction, setBulkAction] = useState('')

  const allSelected = todos.length > 0 && selectedIds.size === todos.length
  const someSelected = selectedIds.size > 0

  function handleApply() {
    if (!bulkAction || !someSelected) return
    onBulkAction(bulkAction)
    setBulkAction('')
  }

  return (
    <div className="table-section">
      {/* ── Bulk action toolbar ── */}
      <div className="bulk-toolbar">
        <label className="select-all-label">
          <input
            type="checkbox"
            checked={allSelected}
            ref={(el) => {
              if (el) el.indeterminate = someSelected && !allSelected
            }}
            onChange={onSelectAll}
            disabled={todos.length === 0}
          />
          Select All
        </label>

        {someSelected && (
          <span className="selection-count">{selectedIds.size} selected</span>
        )}

        <div className="bulk-controls">
          <select
            className="bulk-action-select"
            value={bulkAction}
            onChange={(e) => setBulkAction(e.target.value)}
            disabled={!someSelected}
          >
            <option value="">— Bulk Action —</option>
            {BULK_ACTIONS.map((a) => (
              <option key={a.value} value={a.value}>{a.label}</option>
            ))}
          </select>

          <button
            className="btn-apply"
            onClick={handleApply}
            disabled={!someSelected || !bulkAction}
          >
            Apply
          </button>
        </div>
      </div>

      {/* ── Table ── */}
      {todos.length === 0 ? (
        <div className="empty-state">No todos yet — add one above!</div>
      ) : (
        <div className="table-wrapper">
          <table className="todo-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Description</th>
                <th>Start</th>
                <th>Deadline</th>
                <th>Status</th>
                <th>Actions</th>
                <th className="col-check-header">Select</th>
              </tr>
            </thead>
            <tbody>
              {todos.map((todo) => (
                <TodoRow
                  key={todo.id}
                  todo={todo}
                  isSelected={selectedIds.has(todo.id)}
                  onStatusChange={onStatusChange}
                  onDelete={onDelete}
                  onSelectToggle={onSelectToggle}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
