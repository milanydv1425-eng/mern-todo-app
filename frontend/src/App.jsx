import { useEffect, useState } from "react";
import axios from "axios";
import { FaTrash, FaEdit } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  // Fetch todos
  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/api/todos`)
      .then((res) => setTodos(res.data))
      .catch((err) => console.log(err));
  }, []);

  // Add todo
  const addTodo = () => {
    if (!title.trim()) return;

    axios
      .post(`${import.meta.env.VITE_API_URL}/api/todos`, { title })
      .then((res) => {
        setTodos([...todos, res.data]);
        setTitle("");
        toast.success("Todo added ✅");
      })
      .catch((err) => console.log(err));
  };

  // Delete todo
  const deleteTodo = (id) => {
    axios
      .delete(`${import.meta.env.VITE_API_URL}/api/todos/${id}`)
      .then(() => {
        setTodos(todos.filter((todo) => todo._id !== id));
        toast.error("Todo deleted 🗑️");
      })
      .catch((err) => console.log(err));
  };

  return (
    <>
    <ToastContainer position="top-right" autoClose={2000}/>
    <div className="min-h-screen flex items-center justify-center"
    style={{backgroundImage:"url('/todo.jpg')", backgroundSize:"cover", backgroundPosition:"center", backgroundRepeat:"no-repeat", }}>
      <div className="bg-white/90 backdrop-blur p-5 rounded shadow w-96">
        <h1 className="text-2xl font-bold mb-4 text-center">Todo App</h1>

        {/* Input */}
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            className="form-control"
            placeholder="Enter new todo"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addTodo();
            }}
          />
          <button className="btn btn-primary" onClick={addTodo}>
            Add
          </button>
        </div>

        {/* Todo List */}
        <ul>
          {todos.map((todo) => (
            <li
              key={todo._id}
              className="border-b py-2 flex items-center gap-2"
            >
              {/* Checkbox */}
              <input
                type="checkbox"
                checked={todo.completed || false}
                onChange={() => {
                  axios
                    .put(`${import.meta.env.VITE_API_URL}/api/todos/${todo._id}`, {
                      completed: !todo.completed,
                    })
                    .then((res) => {
                      setTodos(
                        todos.map((t) => (t._id === todo._id ? res.data : t))
                      );
                      toast.info(
                      res.data.completed
                        ? "Todo completed 🎉"
                        : "Todo marked pending ⏳"
                      )
                      });
                }}
              />

              {/* TEXT or INPUT */}
              {editingId === todo._id ? (
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      axios
                        .put(`${import.meta.env.VITE_API_URL}/api/todos/${todo._id}`, {
                          title: editTitle,
                        })
                        .then((res) => {
                          setTodos(
                            todos.map((t) =>
                              t._id === todo._id ? res.data : t
                            )
                          );
                          setEditingId(null);
                          toast.success("Todo updated ✏️");
                        });
                    }
                  }}
                  className="flex-1 form-control"
                  autoFocus
                />
              ) : (
                <span
                  className={`flex-1 ${
                    todo.completed ? "line-through text-gray-400" : ""
                  }`}
                >
                  {todo.title}
                </span>
              )}

              {/* Edit icon */}
              <FaEdit
                className="cursor-pointer text-blue-600"
                onClick={() => {
                  setEditingId(todo._id);
                  setEditTitle(todo.title);
                }}
              />

              {/* Delete icon */}
              <FaTrash
                size={18}
                style={{ color: "#dc2626" }}
                className="cursor-pointer transition duration-200 hover:scale-110 hover:opacity-80 shrink-0"
                onClick={() => deleteTodo(todo._id)}
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
    </>
  );
}

export default App;
