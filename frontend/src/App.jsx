import { useEffect, useState } from "react";
import API from "./services/api";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [editTask, setEditTask] = useState(null);

  // Get all tasks
  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks");
      setTasks(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add Task
  const addTask = async (title) => {
    try {
      await API.post("/tasks", { title });
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  // Delete Task
  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  // Edit Button Click
  const handleEdit = (task) => {
    setEditTask(task);
  };

  // Update Task
  const updateTask = async (title) => {
    try {
      await API.put(`/tasks/${editTask._id}`, { title });
      setEditTask(null);
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container">
      <h1>📝 MERN Todo App</h1>

      <TaskForm
        addTask={addTask}
        editTask={editTask}
        updateTask={updateTask}
      />

      <TaskList
        tasks={tasks}
        deleteTask={deleteTask}
        editTask={handleEdit}
      />
    </div>
  );
}

export default App;