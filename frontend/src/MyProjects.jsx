
import { useState } from "react";
import "./MyProjects.css";

const initialProjects = [
  {
    id: 1,
    title: "AI Interview Coach",
    description:
      "A platform that helps students practise interviews and improve their answers.",
    technologies: "React, Python, Flask, SQLite",
    status: "In Progress",
  },
  {
    id: 2,
    title: "Student Analytics Dashboard",
    description:
      "A dashboard for understanding student performance and attendance.",
    technologies: "Python, SQL, Power BI",
    status: "Planning",
  },
];

export default function MyProjects({ onBack }) {
  const [projects, setProjects] = useState(() => {
    try {
      const saved = localStorage.getItem("projecta2zProjects");
      return saved ? JSON.parse(saved) : initialProjects;
    } catch {
      return initialProjects;
    }
  });

  const [formOpen, setFormOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [technologies, setTechnologies] = useState("");
  const [status, setStatus] = useState("Planning");
  const [message, setMessage] = useState("");

  function saveProjects(updatedProjects) {
    setProjects(updatedProjects);
    localStorage.setItem(
      "projecta2zProjects",
      JSON.stringify(updatedProjects)
    );
  }

  function addProject(event) {
    event.preventDefault();

    const newProject = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      technologies: technologies.trim(),
      status,
    };

    if (!newProject.title) {
      setMessage("Please enter a project title.");
      return;
    }

    saveProjects([newProject, ...projects]);
    setTitle("");
    setDescription("");
    setTechnologies("");
    setStatus("Planning");
    setMessage("Project added successfully!");
    setFormOpen(false);
  }

  function updateStatus(id, newStatus) {
    const updated = projects.map((project) =>
      project.id === id ? { ...project, status: newStatus } : project
    );

    saveProjects(updated);
  }

  function deleteProject(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmed) return;

    saveProjects(projects.filter((project) => project.id !== id));
    setMessage("Project deleted.");
  }

  return (
    <main className="myprojects-page">
      <header className="myprojects-header">
        <div>
          <div className="myprojects-eyebrow">
            PROJECTA2Z / WORKSPACE
          </div>
          <h1>My Projects 📁</h1>
          <p>Organise your ideas and track your project journey.</p>
        </div>

        <button className="myprojects-back" onClick={onBack}>
          ← Dashboard
        </button>
      </header>

      <section className="myprojects-banner">
        <div className="myprojects-banner-icon">✦</div>
        <div>
          <span>YOUR PERSONAL PROJECT SPACE</span>
          <h2>Every great project starts with a plan.</h2>
          <p>
            Keep your project descriptions, technology choices, and
            progress together in one place.
          </p>
        </div>
      </section>

      <section className="myprojects-summary">
        <article>
          <span>Total projects</span>
          <strong>{projects.length}</strong>
        </article>
        <article>
          <span>In progress</span>
          <strong>
            {projects.filter((p) => p.status === "In Progress").length}
          </strong>
        </article>
        <article>
          <span>Completed</span>
          <strong>
            {projects.filter((p) => p.status === "Completed").length}
          </strong>
        </article>
      </section>

      <div className="myprojects-toolbar">
        <div>
          <h2>Your project collection</h2>
          <p>Manage your current and upcoming projects.</p>
        </div>

        <button
          className="myprojects-add-button"
          onClick={() => {
            setFormOpen(!formOpen);
            setMessage("");
          }}
        >
          {formOpen ? "Close form" : "+ Add New Project"}
        </button>
      </div>

      {message && <div className="myprojects-message">{message}</div>}

      {formOpen && (
        <form className="myprojects-form" onSubmit={addProject}>
          <h3>Create a project</h3>

          <label>
            Project title *
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="e.g. Smart Campus Assistant"
              required
            />
          </label>

          <label>
            Description
            <textarea
              rows={3}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="What will your project do?"
            />
          </label>

          <label>
            Technologies
            <input
              value={technologies}
              onChange={(event) => setTechnologies(event.target.value)}
              placeholder="e.g. React, Python, SQLite"
            />
          </label>

          <label>
            Project status
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
            >
              <option>Planning</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          </label>

          <button type="submit" className="myprojects-add-button">
            Save Project
          </button>
        </form>
      )}

      <section className="myprojects-grid">
        {projects.length === 0 ? (
          <div className="myprojects-empty">
            <div>📂</div>
            <h3>Your project space is ready!</h3>
            <p>Add your first project to start organising your work.</p>
          </div>
        ) : (
          projects.map((project) => (
            <article className="myproject-card" key={project.id}>
              <div className="myproject-card-top">
                <div className="myproject-icon">✦</div>
                <button
                  className="myproject-delete"
                  onClick={() => deleteProject(project.id)}
                  aria-label={`Delete ${project.title}`}
                  title="Delete project"
                >
                  ×
                </button>
              </div>

              <span
                className={`myproject-status ${project.status
                  .toLowerCase()
                  .replaceAll(" ", "-")}`}
              >
                {project.status}
              </span>

              <h3>{project.title}</h3>
              <p className="myproject-description">
                {project.description || "No description added yet."}
              </p>

              <div className="myproject-tech">
                <strong>Technologies</strong>
                <p>{project.technologies || "Not specified yet"}</p>
              </div>

              <label className="myproject-status-label">
                Update status
                <select
                  value={project.status}
                  onChange={(event) =>
                    updateStatus(project.id, event.target.value)
                  }
                >
                  <option>Planning</option>
                  <option>In Progress</option>
                  <option>Completed</option>
                </select>
              </label>
            </article>
          ))
        )}
      </section>

      <p className="myprojects-footnote">
        Your projects are saved in this browser on this device using local
        storage. They are not yet saved to your Flask database.
      </p>
    </main>
  );
}
