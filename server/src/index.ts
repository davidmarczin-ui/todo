import express, { Request, Response } from 'express';
import cors from 'cors';

interface Todo {
  id: number;
  text: string;
  done: boolean;
  createdAt: string;
}

let todos: Todo[] = [
  { id: 1, text: 'Click item to edit text', done: false, createdAt: new Date().toISOString() },
  { id: 2, text: 'Click checkbox to mark as completed', done: false, createdAt: new Date().toISOString() },
  { id: 3, text: 'Click delete button to remove item', done: false, createdAt: new Date().toISOString() }

];
let nextId = 4;

const app = express();
app.use(cors());
app.use(express.json());

// GET all todos
app.get('/api/todos', (req, res) => {
  res.json(todos);
});

// POST new todo
app.post('/api/todos', (req, res) => {
  const { text } = req.body;
  if (!text?.trim()) {
    return res.status(400).json({ error: 'Text is required' });
  }
  
  const todo: Todo = {
    id: nextId++,
    text: text.trim(),
    done: false,
    createdAt: new Date().toISOString(),
  };
  todos.push(todo);
  res.status(201).json(todo);
});

// PATCH update todo
app.patch('/api/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const todo = todos.find(t => t.id === id);
  
  if (!todo) return res.status(404).json({ error: 'Not found' });
  
  if (req.body.text !== undefined) todo.text = req.body.text;
  if (req.body.done !== undefined) todo.done = req.body.done;
  
  res.json(todo);
});

// DELETE todo
app.delete('/api/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = todos.findIndex(t => t.id === id);
  
  if (index === -1) return res.status(404).json({ error: 'Not found' });
  
  todos.splice(index, 1);
  res.status(204).send();
});

app.listen(3000, () => {
  console.log('API running at http://localhost:3000');
});