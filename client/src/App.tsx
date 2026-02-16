import { useState, useEffect, FormEvent } from "react";
import {
  Todo,
  fetchTodos,
  createTodo,
  toggleTodo,
  updateTodoText,
  deleteTodo,
} from "./api";

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newText, setNewText] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  useEffect(() => {
    fetchTodos()
      .then(setTodos)
      .catch(() => setError("Failed to load. Is server running?"));
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!newText.trim()) return;
    const todo = await createTodo(newText);
    setTodos([...todos, todo]);
    setNewText("");
  }

  async function handleToggle(todo: Todo) {
    const updated = await toggleTodo(todo.id, !todo.done);
    setTodos(todos.map((t) => (t.id === todo.id ? updated : t)));
  }

  async function handleDelete(id: number) {
    await deleteTodo(id);
    setTodos(todos.filter((t) => t.id !== id));
  }

  function startEditing(todo: Todo) {
    setEditingId(todo.id);
    setEditText(todo.text);
  }

  async function handleEditSubmit(id: number) {
    if (!editText.trim()) return;
    const updated = await updateTodoText(id, editText);
    setTodos(todos.map((t) => (t.id === id ? updated : t)));
    setEditingId(null);
    setEditText("");
  }

  function cancelEdit() {
    setEditingId(null);
    setEditText("");
  }

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.done;
    if (filter === "completed") return todo.done;
    return true;
  });

  const completedCount = todos.filter((t) => t.done).length;
  const activeCount = todos.length - completedCount;

  return (
    <div style={styles.wrapper}>
      <div style={styles.container}>
        {/* Header */}
        <header style={styles.header}>
          <h1 style={styles.title}>Todo</h1>
          <p style={styles.subtitle}>By Dávid Marczin</p>
        </header>

        {/* Error */}
        {error && <div style={styles.error}>{error}</div>}

        {/* Add form */}
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            placeholder="What needs to be done?"
            style={styles.input}
          />
          <button type="submit" style={styles.addButton}>
            Add
          </button>
        </form>

        {/* Filters */}
        <div style={styles.filters}>
          <button
            onClick={() => setFilter("all")}
            style={{
              ...styles.filterButton,
              ...(filter === "all" ? styles.filterActive : {}),
            }}
          >
            All ({todos.length})
          </button>
          <button
            onClick={() => setFilter("active")}
            style={{
              ...styles.filterButton,
              ...(filter === "active" ? styles.filterActive : {}),
            }}
          >
            Active ({activeCount})
          </button>
          <button
            onClick={() => setFilter("completed")}
            style={{
              ...styles.filterButton,
              ...(filter === "completed" ? styles.filterActive : {}),
            }}
          >
            Completed ({completedCount})
          </button>
        </div>

        {/* Todo list */}
        <ul style={styles.list}>
          {filteredTodos.length === 0 ? (
            <li style={styles.emptyState}>
              {filter === "all"
                ? "No todos yet. Add one above!"
                : filter === "active"
                  ? "No active todos!"
                  : "No completed todos!"}
            </li>
          ) : (
            filteredTodos.map((todo) => (
              <li
                key={todo.id}
                style={{
                  ...styles.todoItem,
                  ...(todo.done ? styles.todoItemDone : {}),
                }}
              >
                <input
                  type="checkbox"
                  checked={todo.done}
                  onChange={() => handleToggle(todo)}
                  style={styles.checkbox}
                />

                {editingId === todo.id ? (
                  <div style={styles.editContainer}>
                    <input
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleEditSubmit(todo.id);
                        if (e.key === "Escape") cancelEdit();
                      }}
                      style={styles.editInput}
                      autoFocus
                    />
                    <button
                      onClick={() => handleEditSubmit(todo.id)}
                      style={styles.saveButton}
                    >
                      Save
                    </button>
                    <button onClick={cancelEdit} style={styles.cancelButton}>
                      Cancel
                    </button>
                  </div>
                ) : (
                  <>
                    <span
                      onClick={() => startEditing(todo)}
                      style={{
                        ...styles.todoText,
                        ...(todo.done ? styles.todoTextDone : {}),
                      }}
                    >
                      {todo.text}
                    </span>
                    <button
                      onClick={() => handleDelete(todo.id)}
                      style={styles.deleteButton}
                    >
                      ✕
                    </button>
                  </>
                )}
              </li>
            ))
          )}
        </ul>

        {/* Footer */}
        {todos.length > 0 && (
          <footer style={styles.footer}>
            {activeCount} item{activeCount !== 1 ? "s" : ""} left
          </footer>
        )}
      </div>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  wrapper: {
    minHeight: "100vh",
    background: "#cecece",
    padding: "40px 20px",
  },
  container: {
    maxWidth: "500px",
    margin: "0 auto",
    backgroundColor: "#fff",
    borderRadius: "16px",
    boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
    overflow: "hidden",
  },
  header: {
    background: "#667eea",
    padding: "30px",
    textAlign: "center",
  },
  title: {
    margin: 0,
    fontSize: "36px",
    fontWeight: 700,
    color: "#fff",
    letterSpacing: "-1px",
  },
  subtitle: {
    margin: "8px 0 0",
    color: "rgba(255,255,255,0.8)",
    fontSize: "14px",
  },
  error: {
    margin: "16px",
    padding: "12px 16px",
    backgroundColor: "#fee2e2",
    color: "#dc2626",
    borderRadius: "8px",
    fontSize: "14px",
  },
  form: {
    display: "flex",
    padding: "20px",
    gap: "10px",
    borderBottom: "1px solid #eee",
  },
  input: {
    flex: 1,
    padding: "14px 18px",
    fontSize: "16px",
    border: "2px solid #e5e7eb",
    borderRadius: "10px",
    outline: "none",
    transition: "border-color 0.2s",
  },
  addButton: {
    padding: "14px 28px",
    fontSize: "16px",
    fontWeight: 600,
    backgroundColor: "#667eea",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    transition: "background-color 0.2s",
  },
  filters: {
    display: "flex",
    justifyContent: "center",
    gap: "8px",
    padding: "16px 20px",
    borderBottom: "1px solid #eee",
  },
  filterButton: {
    padding: "8px 16px",
    fontSize: "13px",
    fontWeight: 500,
    backgroundColor: "transparent",
    color: "#666",
    border: "1px solid #ddd",
    borderRadius: "20px",
    cursor: "pointer",
    transition: "all 0.2s",
  },
  filterActive: {
    backgroundColor: "#667eea",
    color: "#fff",
    borderColor: "#667eea",
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  todoItem: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    padding: "16px 20px",
    borderBottom: "1px solid #f0f0f0",
    transition: "background-color 0.2s",
  },
  todoItemDone: {
    backgroundColor: "#f9fafb",
  },
  checkbox: {
    width: "22px",
    height: "22px",
    cursor: "pointer",
    accentColor: "#667eea",
  },
  todoText: {
    flex: 1,
    fontSize: "16px",
    color: "#333",
    cursor: "pointer",
    transition: "color 0.2s",
  },
  todoTextDone: {
    textDecoration: "line-through",
    color: "#aaa",
  },
  deleteButton: {
    width: "32px",
    height: "32px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "14px",
    color: "#999",
    backgroundColor: "transparent",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "all 0.2s",
  },
  editContainer: {
    flex: 1,
    display: "flex",
    gap: "8px",
  },
  editInput: {
    flex: 1,
    padding: "10px 14px",
    fontSize: "16px",
    border: "2px solid #667eea",
    borderRadius: "8px",
    outline: "none",
  },
  saveButton: {
    padding: "10px 16px",
    fontSize: "14px",
    fontWeight: 600,
    backgroundColor: "#10b981",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  cancelButton: {
    padding: "10px 16px",
    fontSize: "14px",
    fontWeight: 600,
    backgroundColor: "#f3f4f6",
    color: "#666",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  emptyState: {
    padding: "40px 20px",
    textAlign: "center",
    color: "#999",
    fontSize: "15px",
  },
  footer: {
    padding: "16px 20px",
    textAlign: "center",
    color: "#999",
    fontSize: "14px",
    borderTop: "1px solid #eee",
  },
};

export default App;
