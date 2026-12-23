
import { useState } from "react";
import "./TechnologyRecommender.css";

const recommendations = {
  "Web Development": {
    beginner: {
      tools: ["HTML", "CSS", "JavaScript"],
      backend: "Start with static pages; add Flask when ready.",
      project: "College Event Management Website",
    },
    intermediate: {
      tools: ["React", "CSS", "Flask", "SQLite"],
      backend: "Flask REST API with SQLite database.",
      project: "Student Project Management Portal",
    },
    advanced: {
      tools: ["React", "Python", "PostgreSQL", "Docker"],
      backend: "REST API with authentication and deployment.",
      project: "Multi-user Academic Project Platform",
    },
  },
  "AI / Machine Learning": {
    beginner: {
      tools: ["Python", "Pandas", "Jupyter Notebook"],
      backend: "Begin with a small dataset and basic analysis.",
      project: "Student Marks Prediction",
    },
    intermediate: {
      tools: ["Python", "Scikit-learn", "Pandas", "Flask"],
      backend: "Train a model and expose predictions through an API.",
      project: "Student Performance Prediction",
    },
    advanced: {
      tools: ["Python", "PyTorch", "FastAPI", "PostgreSQL"],
      backend: "Model serving, evaluation, and API integration.",
      project: "Intelligent Academic Assistant",
    },
  },
  "Data Analytics": {
    beginner: {
      tools: ["Excel", "SQL", "Power BI"],
      backend: "Clean a dataset and create a simple dashboard.",
      project: "Student Attendance Dashboard",
    },
    intermediate: {
      tools: ["Python", "Pandas", "SQL", "Power BI"],
      backend: "Automate data cleaning and reporting.",
      project: "Student Performance Analytics",
    },
    advanced: {
      tools: ["Python", "SQL", "Power BI", "Cloud Data Tools"],
      backend: "Build repeatable data pipelines and dashboards.",
      project: "Placement and Career Insights Platform",
    },
  },
  "Mobile App": {
    beginner: {
      tools: ["Figma", "Flutter", "Dart"],
      backend: "Start with screens and local sample data.",
      project: "Student To-do List App",
    },
    intermediate: {
      tools: ["Flutter", "Dart", "Firebase"],
      backend: "Add authentication and cloud data storage.",
      project: "College Event Companion App",
    },
    advanced: {
      tools: ["Flutter", "REST API", "PostgreSQL"],
      backend: "Use a backend API with secure authentication.",
      project: "Campus Services Application",
    },
  },
};

export default function TechnologyRecommender({ onBack }) {
  const [domain, setDomain] = useState("Web Development");
  const [level, setLevel] = useState("beginner");
  const [goal, setGoal] = useState("");
  const [result, setResult] = useState(null);

  function recommend(event) {
    event.preventDefault();

    const choice = recommendations[domain][level];

    setResult({
      ...choice,
      goal: goal.trim(),
      domain,
      level,
    });
  }

  return (
    <main className="technology-page">
      <header className="technology-header">
        <div>
          <div className="technology-eyebrow">
            PROJECTA2Z / SMART TOOLKIT
          </div>
          <h1>Technology Recommender ✨</h1>
          <p>
            Find a suitable technology stack for your next student project.
          </p>
        </div>

        <button className="technology-back" onClick={onBack}>
          ← Dashboard
        </button>
      </header>

      <section className="technology-banner">
        <span className="technology-banner-icon">⌘</span>
        <div>
          <h2>Build with the right tools</h2>
          <p>
            Choose a domain and your experience level to explore a
            practical starting stack.
          </p>
        </div>
      </section>

      <section className="technology-form-card">
        <div className="technology-eyebrow">01 / YOUR PREFERENCES</div>
        <h2>Tell us about your project</h2>

        <form onSubmit={recommend}>
          <label>
            Project domain
            <select
              value={domain}
              onChange={(event) => {
                setDomain(event.target.value);
                setResult(null);
              }}
            >
              {Object.keys(recommendations).map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label>
            Your current skill level
            <select
              value={level}
              onChange={(event) => {
                setLevel(event.target.value);
                setResult(null);
              }}
            >
              <option value="beginner">Beginner — just starting</option>
              <option value="intermediate">
                Intermediate — know the basics
              </option>
              <option value="advanced">Advanced — experienced</option>
            </select>
          </label>

          <label>
            Project goal (optional)
            <textarea
              rows={3}
              value={goal}
              onChange={(event) => setGoal(event.target.value)}
              placeholder="e.g. Help students manage their college projects"
            />
          </label>

          <button className="technology-submit" type="submit">
            ✦ Recommend Technologies
          </button>
        </form>
      </section>

      {result && (
        <section className="technology-results">
          <div className="technology-eyebrow">02 / YOUR RECOMMENDATION</div>
          <h2>Your suggested technology stack</h2>

          <article className="technology-result-card">
            <span className="technology-tag">{result.domain}</span>
            <h3>{result.project}</h3>
            <p>
              Recommended for your selected {result.level} skill level.
            </p>

            <h4>Recommended technologies</h4>
            <div className="technology-chips">
              {result.tools.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>

            <h4>Implementation approach</h4>
            <p>{result.backend}</p>

            {result.goal && (
              <div className="technology-goal">
                <strong>Your project goal</strong>
                <p>{result.goal}</p>
              </div>
            )}

            <div className="technology-note">
              These are rule-based suggestions, not AI-generated results.
              Choose tools based on your requirements, available time, and
              what you can realistically learn.
            </div>
          </article>
        </section>
      )}
    </main>
  );
}
