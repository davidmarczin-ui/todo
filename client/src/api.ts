const API_BASE = 'http://localhost:3000/api';

export interface Todo {
  id: number;
  text: string;
  done: boolean;
  createdAt: string;
}

export async function fetchTodos(): Promise<Todo[]> {
  console.log('GET /api/todos');
  const res = await fetch(`${API_BASE}/todos`);
  const data = await res.json();
  console.log('Response:', data);
  return data;
}

export async function createTodo(text: string): Promise<Todo> {
  console.log('POST /api/todos', { text });
  const res = await fetch(`${API_BASE}/todos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  });
  const data = await res.json();
  console.log('Response:', data);
  return data;
}

export async function toggleTodo(id: number, done: boolean): Promise<Todo> {
  console.log(`PATCH /api/todos/${id}`, { done });
  const res = await fetch(`${API_BASE}/todos/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ done }),
  });
  const data = await res.json();
  console.log('Response:', data);
  return data;
}

export async function updateTodoText(id: number, text: string): Promise<Todo> {
  console.log(`PATCH /api/todos/${id}`, { text });
  const res = await fetch(`${API_BASE}/todos/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  });
  const data = await res.json();
  console.log('Response:', data);
  return data;
}

export async function deleteTodo(id: number): Promise<void> {
  console.log(`DELETE /api/todos/${id}`);
  await fetch(`${API_BASE}/todos/${id}`, { method: 'DELETE' });
  console.log('Deleted');
}