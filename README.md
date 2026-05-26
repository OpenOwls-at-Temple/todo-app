# Todo App

A full-stack todo manager with a React frontend, a Flask REST API, and a SQLite database.

---

## Features

- **Add todos** via a collapsible form at the top of the page
- **View all todos** in a table showing every field at a glance
- **Change status** on any row using an inline color-coded dropdown — no separate edit screen needed
- **Delete** any individual todo with a single click
- **Bulk select** todos using per-row checkboxes or the Select All control in the toolbar
- **Bulk actions** — apply Delete, Set Open, or Set Closed to all selected todos at once
- **Persistent storage** — todos are saved in a SQLite database on the server and survive page refreshes and server restarts

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 19, built and served by Vite |
| Styling | Plain CSS (one file per component, no CSS framework) |
| API | Python 3 + Flask |
| Database | SQLite via Python's built-in `sqlite3` (no ORM) |

---

## Data Model

Each todo has the following fields:

| Field | Description |
|-------|-------------|
| **Item number** | Auto-assigned integer ID; never reused after deletion |
| **Short name** | Required; a brief label for the todo |
| **Description** | Optional; longer notes or details |
| **Start time** | Optional date and time the work begins |
| **Deadline** | Optional date and time the work must be finished |
| **Status** | Current state of the item (see below) |

**Valid statuses:**

| Status | Meaning |
|--------|---------|
| `Open` | Not yet started |
| `In Progress` | Actively being worked on |
| `On Hold` | Paused or blocked |
| `Closed` | Done |

---

## How to Run

Two terminals are required — one for the backend, one for the frontend.

**Terminal 1 — start the Flask API** (runs on port 5000):

```bash
cd backend
pip install -r requirements.txt
python app.py
```

**Terminal 2 — start the Vite dev server** (runs on port 5173):

```bash
cd frontend
npm install        # first time only
npm run dev
```

Then open **http://localhost:5173** in your browser.

> The Vite dev server automatically forwards all `/api/*` requests to Flask, so no extra network configuration is needed.

---

## Data Persistence

Todos are stored in `backend/todos.db` — a local SQLite file created automatically the first time Flask starts. The data survives page refreshes and server restarts. Because the file lives on your machine, it is not shared across different computers or browsers. The file is excluded from version control via `.gitignore`.
