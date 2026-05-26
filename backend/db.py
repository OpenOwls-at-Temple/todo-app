import sqlite3
import os

DB_PATH = os.path.join(os.path.dirname(__file__), "todos.db")


def get_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row  # rows behave like dicts
    return conn


def init_db():
    """Create the todos table if it doesn't exist."""
    with get_connection() as conn:
        conn.execute("""
            CREATE TABLE IF NOT EXISTS todos (
                id          INTEGER PRIMARY KEY AUTOINCREMENT,
                name        TEXT NOT NULL,
                description TEXT DEFAULT '',
                start_time  TEXT,
                deadline    TEXT,
                status      TEXT DEFAULT 'Open',
                created_at  TEXT DEFAULT CURRENT_TIMESTAMP
            )
        """)
        conn.commit()


def row_to_dict(row):
    return dict(row) if row else None


def get_all_todos():
    with get_connection() as conn:
        rows = conn.execute(
            "SELECT * FROM todos ORDER BY id ASC"
        ).fetchall()
    return [row_to_dict(r) for r in rows]


def create_todo(data):
    with get_connection() as conn:
        cursor = conn.execute(
            """
            INSERT INTO todos (name, description, start_time, deadline, status)
            VALUES (:name, :description, :start_time, :deadline, :status)
            """,
            {
                "name": data.get("name", ""),
                "description": data.get("description", ""),
                "start_time": data.get("start_time"),
                "deadline": data.get("deadline"),
                "status": data.get("status", "Open"),
            },
        )
        conn.commit()
        row = conn.execute(
            "SELECT * FROM todos WHERE id = ?", (cursor.lastrowid,)
        ).fetchone()
    return row_to_dict(row)


def update_todo(todo_id, data):
    allowed = {"name", "description", "start_time", "deadline", "status"}
    fields = {k: v for k, v in data.items() if k in allowed}
    if not fields:
        return None

    set_clause = ", ".join(f"{k} = :{k}" for k in fields)
    fields["id"] = todo_id

    with get_connection() as conn:
        conn.execute(
            f"UPDATE todos SET {set_clause} WHERE id = :id", fields
        )
        conn.commit()
        row = conn.execute(
            "SELECT * FROM todos WHERE id = ?", (todo_id,)
        ).fetchone()
    return row_to_dict(row)


def delete_todo(todo_id):
    with get_connection() as conn:
        cursor = conn.execute(
            "DELETE FROM todos WHERE id = ?", (todo_id,)
        )
        conn.commit()
    return cursor.rowcount > 0
