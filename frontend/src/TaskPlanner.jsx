
import { useState } from "react";
import "./TaskPlanner.css";

export default function TaskPlanner({ onBack }) {
  const [tasks, setTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("projecta2zTasks")) || [];
    } catch {
      return [];
    }
  });

  const [title, setTitle] = useState("");
  const [project, setProject] = useState("");
  const [deadline, setDeadline] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [filter, setFilter] = useState("All");
  const [message, setMessage] = useState("");

  function saveTasks(updatedTasks) {
    setTasks(updatedTasks);
    localStorage.setItem("projecta2zTasks", JSON.stringify(updatedTasks));
  }

  function addTask(event) {
    event.preventDefault();

    if (!title.trim()) {
      setMessage("Please enter a task name.");
      return;
    }

    const newTask = {
      id: Date.now(),
      title: title.trim(),
      project: project.trim(),
      deadline,
      priority,
      completed: false,
    };

    saveTasks([newTask, ...tasks]);
    setTitle("");
    setProject("");
    setDeadline("");
    setPriority("Medium");
    setMessage("Task added successfully!");
  }

  function toggleTask(id) {
    saveTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function deleteTask(id) {
    saveTasks(tasks.filter((task) => task.id !== id));
    setMessage("Task deleted.");
  }

  const filteredTasks = tasks.filter((task) => {
    if (filter === "Completed") return task.completed;
    if (filter === "Pending") return !task.completed;
    return true;
  });

  const completedCount = tasks.filter((task) => task.completed).length;

  return (
    <main className="planner-page">
      <header className="planner-header">
        <div>
          <div className="planner-eyebrow">PROJECTA2Z / PRODUCTIVITY</div>
          <h1>Tasks & Project Planner ✦</h1>
          <p>Turn your project goals into manageable daily tasks.</p>
        </div>
        <button className="planner-back" onClick={onBack}>
          ← Dashboard
        </button>
      </header>

      <section className="planner-banner">
        <div className="planner-banner-icon">✓</div>
        <div>
          <span>SMALL STEPS. BIG RESULTS.</span>
          <h2>Plan your work. Track your progress.</h2>
          <p>Organise deadlines, prioritise work, and celebrate progress.</p>
        </div>
      </section>

      <section className="planner-stats">
        <article>
          <span>Total tasks</span>
          <strong>{tasks.length}</strong>
        </article>
        <article>
          <span>Completed</span>
          <strong>{completedCount}</strong>
        </article>
        <article>
          <span>Pending</span>
          <strong>{tasks.length - completedCount}</strong>
        </article>
      </section>

      <section className="planner-card">
        <h2>＋ Add a new task</h2>

        <form className="planner-form" onSubmit={addTask}>
          <label>
            Task name *
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="e.g. Complete project introduction"
              required
            />
          </label>

          <label>
            Project name
            <input
              value={project}
              onChange={(event) => setProject(event.target.value)}
              placeholder="e.g. AI Interview Coach"
            />
          </label>

          <label>
            Deadline
            <input
              type="date"
              value={deadline}
              min={new Date().toISOString().split("T")[0]}
              onChange={(event) => setDeadline(event.target.value)}
            />
          </label>

          <label>
            Priority
            <select
              value={priority}
              onChange={(event) => setPriority(event.target.value)}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </label>

          <button type="submit" className="planner-submit">
            + Add Task
          </button>
        </form>
      </section>

      <section className="planner-task-section">
        <div className="planner-task-heading">
          <div>
            <h2>Your tasks</h2>
            <p>Check off each task as you finish it.</p>
          </div>

          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            aria-label="Filter tasks"
          >
            <option>All</option>
            <option>Pending</option>
            <option>Completed</option>
          </select>
        </div>

        {message && <p className="planner-message">{message}</p>}

        {filteredTasks.length === 0 ? (
          <div className="planner-empty">
            <div>🗓️</div>
            <h3>No tasks here yet</h3>
            <p>Add a task above to begin planning your project.</p>
          </div>
        ) : (
          <div className="planner-task-list">
            {filteredTasks.map((task) => (
              <article
                className={`planner-task ${
                  task.completed ? "task-completed" : ""
                }`}
                key={task.id}
              >
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                  aria-label={`Mark ${task.title} completed`}
                />

                <div className="planner-task-content">
                  <h3>{task.title}</h3>
                  <p>{task.project || "General project task"}</p>
                  {task.deadline && (
                    <small>Deadline: {task.deadline}</small>
                  )}
                </div>

                <span
                  className={`planner-priority ${task.priority.toLowerCase()}`}
                >
                  {task.priority}
                </span>

                <button
                  className="planner-delete"
                  onClick={() => deleteTask(task.id)}
                  aria-label={`Delete ${task.title}`}
                >
                  ×
                </button>
              </article>
            ))}
          </div>
        )}
      </section>

      <p className="planner-footnote">
        Tasks are saved in this browser on this device. They are not yet
        stored in your Flask database.
      </p>
    </main>
  );
}
