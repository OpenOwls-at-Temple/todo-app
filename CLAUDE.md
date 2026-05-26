# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What the app does

A full-stack todo manager. Users can:

- **Add** a new todo via a collapsible form at the top of the page
- **View** all todos in a sortable table (columns: #, Name, Description, Start, Deadline, Status, Actions, Select)
- **Change status** of any individual todo inline using a color-coded dropdown in the Status column
- **Delete** any individual todo with the 🗑 button in the Actions column
- **Bulk-select** todos using per-row checkboxes (rightmost column) or the Select All checkbox in the toolbar
- **Apply bulk actions** to all selected todos at once: Delete, Set Status → Open, or Set Status → Closed

All data is persisted in a SQLite database on the backend — the todo list survives page refreshes and server restarts.

---

## Tech stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19 + Vite |
| Styling | Plain CSS — one `.css` file co-located with each component, no CSS framework |
| API | Python 3 + Flask |
| Database | SQLite via Python's built-in `sqlite3` (no ORM) |

---

## Todo data fields

| Field | Type | Notes |
|-------|------|-------|
| `id` | integer | Auto-assigned, never reused after deletion |
| `name` | text | Required |
| `description` | text | Optional |
| `start_time` | text | ISO datetime string; entered via `datetime-local` input |
| `deadline` | text | ISO datetime string; entered via `datetime-local` input |
| `status` | text | One of: `Open`, `In Progress`, `On Hold`, `Closed` |
| `created_at` | text | Set automatically by the database |

---

## How to run

Two terminals are required.

**Terminal 1 — Flask backend** (runs on `http://localhost:5000`):
```bash
cd backend
pip install -r requirements.txt
python app.py
```

**Terminal 2 — Vite dev server** (runs on `http://localhost:5173`):
```bash
cd frontend
npm install      # first time only
npm run dev
```

Then open **http://localhost:5173**. Vite proxies all `/api/*` requests to Flask — no CORS configuration is needed in development.

---

## Architecture

```
todo-app/
├── backend/
│   ├── app.py           # Flask routes: GET/POST /api/todos, PUT/DELETE /api/todos/<id>
│   ├── db.py            # SQLite helpers: init_db, get_all_todos, create_todo, update_todo, delete_todo
│   ├── requirements.txt # flask only (no flask-cors needed)
│   └── todos.db         # created automatically on first run (gitignored)
└── frontend/
    ├── vite.config.js   # dev proxy: /api → http://localhost:5000
    └── src/
        ├── api.js           # fetch() wrappers: fetchTodos, createTodo, updateTodo, deleteTodo
        ├── App.jsx          # root component — owns todos state, selectedIds state, all handlers
        └── components/
            ├── TodoForm.jsx     # collapsible add-todo form (controlled inputs, resets on submit)
            ├── TodoTable.jsx    # bulk-action toolbar + <table>; manages bulkAction dropdown state
            └── TodoRow.jsx      # one row: inline status <select>, delete button, selection checkbox
```

### Data flow

1. `App.jsx` fetches all todos from `GET /api/todos` on mount (`useEffect`).
2. User actions call handler functions in `App.jsx` (`handleAdd`, `handleStatusChange`, `handleDelete`, `handleSelectToggle`, `handleSelectAll`, `handleBulkAction`).
3. Each handler calls the matching helper in `api.js`, awaits the JSON response, then updates React state.
4. Flask routes delegate to `db.py` helpers, which read/write `todos.db` using raw parameterised SQL.

### Bulk selection / actions

- `selectedIds` is a `Set` of todo IDs held in `App.jsx` state.
- `TodoTable` owns the `bulkAction` dropdown value locally; calls `onBulkAction(action)` when Apply is clicked.
- Bulk delete and bulk status-update both use `Promise.all` to fire parallel API requests.
- Selection is cleared automatically after any bulk action completes.

---

## Key conventions

- **State lives in `App.jsx`** — child components receive data and callbacks as props; they never call the API directly.
- **No ORM** — `db.py` uses raw SQL with named placeholders (`:name` style).
- **Proxy over CORS** — `vite.config.js` proxies `/api` to Flask; do not add `flask-cors` unless deploying the two servers separately.
- **Status colors** — applied via CSS class names (`.status-open`, `.status-in-progress`, `.status-on-hold`, `.status-closed`) on the `<select>` element in `TodoRow`.
