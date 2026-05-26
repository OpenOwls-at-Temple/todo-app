const BASE = '/api/todos'

async function handleResponse(res) {
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Request failed')
  return data
}

export function fetchTodos() {
  return fetch(BASE).then(handleResponse)
}

export function createTodo(todo) {
  return fetch(BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(todo),
  }).then(handleResponse)
}

export function updateTodo(id, fields) {
  return fetch(`${BASE}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(fields),
  }).then(handleResponse)
}

export function deleteTodo(id) {
  return fetch(`${BASE}/${id}`, { method: 'DELETE' }).then(handleResponse)
}
