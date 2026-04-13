import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const api = axios.create({
  baseURL: "http://localhost:3000",
});

function App() {
  const [form, setForm] = useState({
    name: "",
    priority: "",
    delayInSeconds: "",
  });
  const [pendingTasks, setPendingTasks] = useState([]);
  const [executedTasks, setExecutedTasks] = useState([]);
  const [logs, setLogs] = useState([]);
  const [error, setError] = useState("");

  const formatTimestamp = (timestamp) =>
    new Date(timestamp).toLocaleString(undefined, {
      hour12: false,
    });

  const loadTasks = async () => {
    try {
      const [pendingRes, executedRes, logsRes] = await Promise.all([
        api.get("/tasks"),
        api.get("/executed"),
        api.get("/logs"),
      ]);
      setPendingTasks(pendingRes.data);
      setExecutedTasks(executedRes.data);
      setLogs(logsRes.data);
    } catch (requestError) {
      setError("Failed to fetch tasks.");
    }
  };

  useEffect(() => {
    loadTasks();
    const interval = setInterval(loadTasks, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    const trimmedName = form.name.trim();
    const numericPriority = Number(form.priority);
    const numericDelay = Number(form.delayInSeconds);

    if (!trimmedName) {
      setError("Task name is required.");
      return;
    }
    if (!Number.isFinite(numericPriority)) {
      setError("Priority must be a valid number.");
      return;
    }
    if (!Number.isFinite(numericDelay) || numericDelay < 0) {
      setError("Delay must be a non-negative number.");
      return;
    }

    try {
      await api.post("/tasks", {
        name: trimmedName,
        priority: numericPriority,
        delayInSeconds: numericDelay,
      });
      setForm({ name: "", priority: "", delayInSeconds: "" });
      loadTasks();
    } catch (requestError) {
      setError(requestError.response?.data?.error || "Failed to add task.");
    }
  };

  return (
    <div className="page">
      <h1>Task Scheduler</h1>

      <form className="task-form" onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Task name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          name="priority"
          type="number"
          placeholder="Priority"
          value={form.priority}
          onChange={handleChange}
          required
        />
        <input
          name="delayInSeconds"
          type="number"
          placeholder="Delay (seconds)"
          min="0"
          value={form.delayInSeconds}
          onChange={handleChange}
          required
        />
        <button type="submit">Add Task</button>
      </form>

      {error && <p className="error">{error}</p>}

      <div className="sections">
        <section>
          <h2>Pending Tasks</h2>
          {pendingTasks.length === 0 ? (
            <p>No pending tasks.</p>
          ) : (
            <ul>
              {pendingTasks.map((task) => (
                <li key={task.id}>
                  <strong>{task.name}</strong> | priority: {task.priority} |
                  executeAt: {formatTimestamp(task.executeAt)}
                </li>
              ))}
            </ul>
          )}
        </section>

        <section>
          <h2>Executed Tasks</h2>
          {executedTasks.length === 0 ? (
            <p>No executed tasks.</p>
          ) : (
            <ul>
              {executedTasks.map((task) => (
                <li key={`executed-${task.id}-${task.executeAt}`}>
                  <strong>{task.name}</strong> | priority: {task.priority} |
                  executeAt: {formatTimestamp(task.executeAt)}
                </li>
              ))}
            </ul>
          )}
        </section>

        <section>
          <h2>Execution Logs</h2>
          {logs.length === 0 ? (
            <p>No logs yet.</p>
          ) : (
            <ul>
              {logs.map((log, index) => (
                <li key={`log-${index}-${log.timestamp}`}>
                  {log.taskName} at {formatTimestamp(log.timestamp)}
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

export default App;
