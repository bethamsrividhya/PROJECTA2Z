
import { useState } from "react";
import "./OriginalityAnalyzer.css";

const sampleProjects = [
  {
    title: "AI Interview Preparation Assistant",
    description:
      "A system that asks interview questions, evaluates answers, and provides feedback on communication and technical skills.",
    technologies: "React, Python, Flask, SQLite",
  },
  {
    title: "Student Performance Analyzer",
    description:
      "A student analytics platform that studies marks, attendance, and academic performance to identify students who need support.",
    technologies: "Python, Pandas, Power BI, SQL",
  },
  {
    title: "Smart Campus Navigation",
    description:
      "A web application that helps students locate classrooms, laboratories, offices, and other campus facilities.",
    technologies: "React, JavaScript, Maps API",
  },
  {
    title: "Personal Expense Tracker",
    description:
      "An application to record daily expenses, categorize spending, create budgets, and display monthly financial reports.",
    technologies: "React, Python, SQLite",
  },
  {
    title: "Plant Disease Detection",
    description:
      "A machine learning application that analyzes plant leaf images and predicts possible crop diseases.",
    technologies: "Python, TensorFlow, Flask",
  },
  {
    title: "College Event Management Portal",
    description:
      "A portal for event registration, student participation, schedules, announcements, and organizer management.",
    technologies: "HTML, CSS, JavaScript, SQL",
  },
];

function getWords(text) {
  return new Set(
    text
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((word) => word.length > 2)
  );
}

function compareDescriptions(first, second) {
  const firstWords = getWords(first);
  const secondWords = getWords(second);

  if (!firstWords.size || !secondWords.size) return 0;

  let common = 0;
  firstWords.forEach((word) => {
    if (secondWords.has(word)) common++;
  });

  return Math.round(
    (common / new Set([...firstWords, ...secondWords]).size) * 100
  );
}

export default function OriginalityAnalyzer({ onBack }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");

  function analyzeProject(event) {
    event.preventDefault();
    setError("");
    setResults(null);

    if (title.trim().length < 3) {
      setError("Please enter a project title with at least 3 characters.");
      return;
    }

    if (description.trim().length < 30) {
      setError("Please enter a description of at least 30 characters.");
      return;
    }

    const matches = sampleProjects
      .map((project) => ({
        ...project,
        similarity: compareDescriptions(
          description,
          project.description
        ),
      }))
      .sort((a, b) => b.similarity - a.similarity);

    setResults(matches.slice(0, 3));
  }

  return (
    <main className="originality-page">
      <header className="originality-header">
        <div>
          <div className="originality-eyebrow">
            PROJECTA2Z / PROJECT QUALITY
          </div>
          <h1>Originality Analyzer 🔎</h1>
          <p>
            Compare your project idea with sample projects and explore
            similar concepts before you start building.
          </p>
        </div>

        <button className="originality-back" onClick={onBack}>
          ← Dashboard
        </button>
      </header>

      <section className="originality-info">
        <div className="originality-info-icon">✦</div>
        <div>
          <h2>Make your idea stand out</h2>
          <p>
            Describe your project clearly. The analyzer will find
            wording and topics that overlap with its sample library.
          </p>
        </div>
      </section>

      <section className="originality-form-card">
        <div className="originality-section-number">01 / YOUR PROJECT</div>
        <h2>Analyze your project idea</h2>
        <p className="originality-muted">
          Add a title and explain what your project does.
        </p>

        <form onSubmit={analyzeProject}>
          <label>
            Project title
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="e.g. AI-powered student assistant"
            />
          </label>

          <label>
            Project description
            <textarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Explain the problem, your solution, and the main features..."
              rows={6}
            />
          </label>

          <div className="originality-helper">
            Tip: Include the problem, target users, and key features.
          </div>

          {error && <p className="originality-error">{error}</p>}

          <button className="originality-submit" type="submit">
            ✦ Analyze Similarity
          </button>
        </form>
      </section>

      {results && (
        <section className="originality-results">
          <div className="originality-section-number">02 / REPORT</div>
          <h2>Similar projects in our sample library</h2>
          <p className="originality-muted">
            These percentages measure shared words in the descriptions,
            not verified plagiarism or overall originality.
          </p>

          <div className="originality-result-list">
            {results.map((project) => (
              <article className="originality-result-card" key={project.title}>
                <div className="originality-result-top">
                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>
                  <div className="originality-score">
                    <strong>{project.similarity}%</strong>
                    <span>word overlap</span>
                  </div>
                </div>
                <div className="originality-meter">
                  <span style={{ width: `${project.similarity}%` }} />
                </div>
                <div className="originality-tech">
                  Sample technologies: {project.technologies}
                </div>
              </article>
            ))}
          </div>

          <div className="originality-disclaimer">
            <strong>Remember:</strong> The report checks only six built-in
            examples. It does not search the internet, GitHub, academic
            papers, or private project repositories. Review the matching
            ideas and develop a clearly differentiated solution.
          </div>
        </section>
      )}
    </main>
  );
}
