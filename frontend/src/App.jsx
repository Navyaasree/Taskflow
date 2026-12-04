
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);

  const API_URL = "http://localhost:5000/api/tasks";

  // GET - Fetch all tasks
  const fetchTasks = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.log("Error fetching tasks:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // POST / PUT - Add or update task
  const saveTask = async () => {
    if (!title.trim()) {
      alert("Please enter a task title");
      return;
    }

    const isEditing = editingId !== null;

    try {
      const response = await fetch(
        isEditing ? `${API_URL}/${editingId}` : API_URL,
        {
          method: isEditing ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            title,
            description,
            ...(isEditing && {
              status: tasks.find(task => task._id === editingId)?.status
            })
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Unable to save task");
        return;
      }

      setTitle("");
      setDescription("");
      setEditingId(null);
      fetchTasks();

    } catch (error) {
      console.log("Error saving task:", error);
    }
  };

  // Edit task
  const editTask = (task) => {
    setTitle(task.title);
    setDescription(task.description);
    setEditingId(task._id);
  };

  // Change task status
  const toggleStatus = async (task) => {
    const newStatus =
      task.status === "Pending" ? "Completed" : "Pending";

    try {
      const response = await fetch(`${API_URL}/${task._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title: task.title,
          description: task.description,
          status: newStatus
        })
      });

      if (!response.ok) {
        alert("Unable to update task status");
        return;
      }

      fetchTasks();

    } catch (error) {
      console.log("Error updating status:", error);
    }
  };

  // DELETE - Delete task
  const deleteTask = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        alert("Unable to delete task");
        return;
      }

      fetchTasks();

    } catch (error) {
      console.log("Error deleting task:", error);
    }
  };

  return (
    <div className="app">
      <h1>TaskFlow</h1>
      <p>Manage your tasks easily and stay productive.</p>

      <div className="task-form">
        <input
          type="text"
          placeholder="Enter your task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button onClick={saveTask}>
          {editingId ? "Update Task" : "Add Task"}
        </button>
      </div>

      <input
        type="text"
        placeholder="Task description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <div className="task-container">
        <h2>My Tasks</h2>

        {tasks.length === 0 ? (
          <p>No tasks available. Add your first task!</p>
        ) : (
          tasks.map((task) => (
            <div key={task._id} className="task-item">
              <h3>{task.title}</h3>
              <p>{task.description}</p>

              <span>{task.status}</span>

              <div className="task-actions">
                <button onClick={() => editTask(task)}>
                  Edit
                </button>

                <button onClick={() => toggleStatus(task)}>
                  {task.status === "Pending"
                    ? "Complete"
                    : "Mark Pending"}
                </button>

                <button onClick={() => deleteTask(task._id)}>
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
