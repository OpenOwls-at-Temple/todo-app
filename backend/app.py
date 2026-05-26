from flask import Flask, jsonify, request
from db import init_db, get_all_todos, create_todo, update_todo, delete_todo

app = Flask(__name__)


@app.before_request
def setup():
    """Ensure DB is initialised before the first request."""
    # Remove itself after first run so it doesn't fire on every request.
    app.before_request_funcs[None].remove(setup)
    init_db()


# ---------------------------------------------------------------------------
# Routes
# ---------------------------------------------------------------------------

@app.get("/api/todos")
def list_todos():
    return jsonify(get_all_todos())


@app.post("/api/todos")
def add_todo():
    data = request.get_json(silent=True) or {}
    if not data.get("name", "").strip():
        return jsonify({"error": "name is required"}), 400
    todo = create_todo(data)
    return jsonify(todo), 201


@app.put("/api/todos/<int:todo_id>")
def edit_todo(todo_id):
    data = request.get_json(silent=True) or {}
    todo = update_todo(todo_id, data)
    if todo is None:
        return jsonify({"error": "todo not found or no valid fields provided"}), 404
    return jsonify(todo)


@app.delete("/api/todos/<int:todo_id>")
def remove_todo(todo_id):
    success = delete_todo(todo_id)
    if not success:
        return jsonify({"error": "todo not found"}), 404
    return jsonify({"message": "deleted"}), 200


# ---------------------------------------------------------------------------

if __name__ == "__main__":
    init_db()
    app.run(debug=True, port=5000)
