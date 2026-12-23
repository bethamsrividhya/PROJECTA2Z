
import { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import "./ProjectIdeas.css";

const ideaLibrary = [
  {
    title: "AI Interview Preparation Assistant",
    domain: "Artificial Intelligence",
    description:
      "Generate interview questions and help students practise answers.",
    technologies: ["Python", "Flask", "SQLite"],
    level: "Intermediate",
  },
  {
    title: "Student Performance Analyzer",
    domain: "Data Analytics",
    description:
      "Analyze marks, identify trends, and visualize student performance.",
    technologies: ["Python", "Pandas", "Power BI"],
    level: "Beginner",
  },
  {
    title: "Smart Campus Navigation",
    domain: "Web Development",
    description:
      "Help students locate classrooms, labs, and campus facilities.",
    technologies: ["React", "JavaScript", "Maps API"],
    level: "Intermediate",
  },
  {
    title: "AI Plant Disease Detection",
    domain: "Artificial Intelligence",
    description:
      "Explore image classification to identify possible plant diseases.",
    technologies: ["Python", "TensorFlow", "Flask"],
    level: "Advanced",
  },
  {
    title: "Personal Expense Tracker",
    domain: "App Development",
    description:
      "Record expenses and view monthly spending summaries.",
    technologies: ["Python", "SQLite", "Streamlit"],
    level: "Beginner",
  },
  {
    title: "College Event Management Portal",
    domain: "Web Development",
    description:
      "Help students discover events and manage registrations.",
    technologies: ["React", "Flask", "MySQL"],
    level: "Intermediate",
  },
  {
    title: "Student Placement Dashboard",
    domain: "Data Analytics",
    description:
      "Visualize placement statistics and company-related trends.",
    technologies: ["Excel", "Power BI", "SQL"],
    level: "Beginner",
  },
];

const existingSolutions = [
  {
    name: "Online Project Repositories",
    purpose: "Browse existing student and open-source projects.",
    limitation:
      "Students may need to compare projects manually to find suitable ideas.",
    score: 3,
  },
  {
    name: "Project Idea Websites",
    purpose: "Discover project topics and descriptions.",
    limitation:
      "Recommendations may not be personalized to each student's skills.",
    score: 3,
  },
  {
    name: "Manual Project Planning",
    purpose: "Organize project tasks and deadlines.",
    limitation:
      "Students must maintain plans and progress manually.",
    score: 2,
  },
  {
    name: "PROJECTA2Z",
    purpose:
      "Bring idea discovery, technology suggestions, planning, and viva preparation together.",
    limitation:
      "The proposed features still need testing and evaluation.",
    score: 5,
  },
];

function ProjectIdeas({ onBack }) {
  const [skills, setSkills] = useState("");
  const [interests, setInterests] = useState("");
  const [domain, setDomain] = useState("All");
  const [ideas, setIdeas] = useState([]);
  const [generated, setGenerated] = useState(false);

  function generateIdeas(event) {
    event.preventDefault();

    const words = `${skills} ${interests}`
      .toLowerCase()
      .split(/[, ]+/)
      .filter(Boolean);

    const results = ideaLibrary
      .filter((idea) => domain === "All" || idea.domain === domain)
      .map((idea) => {
        const searchableText = [
          idea.title,
          idea.domain,
          idea.description,
          ...idea.technologies,
        ]
          .join(" ")
          .toLowerCase();

        const score = words.reduce(
          (total, word) =>
            total + (searchableText.includes(word) ? 1 : 0),
          0
        );

        return { ...idea, score };
      })
      .sort((a, b) => b.score - a.score);

    setIdeas(results);
    setGenerated(true);
  }

  return (
    <main className="ideas-page">
      <header className="ideas-header">
        <div>
          <p className="ideas-eyebrow">PROJECTA2Z · IDEA LAB</p>
          <h1>
            AI Project Idea Generator <span>✦</span>
          </h1>
          <p>
            Turn your skills and interests into your next project.
          </p>
        </div>

        <button
          type="button"
          className="projects-back-button"
          onClick={onBack}
        >
          ← Dashboard
        </button>
      </header>

      <section className="ideas-form-card">
        <div className="ideas-form-heading">
          <span>01</span>
          <div>
            <h2>Tell us what interests you</h2>
            <p>
              Enter your skills, interests, and preferred domain.
            </p>
          </div>
        </div>

        <form onSubmit={generateIdeas}>
          <label htmlFor="idea-skills">Your skills</label>
          <input
            id="idea-skills"
            value={skills}
            onChange={(event) => setSkills(event.target.value)}
            placeholder="e.g. Java, Python, SQL, HTML"
          />

          <label htmlFor="idea-interests">Your interests</label>
          <input
            id="idea-interests"
            value={interests}
            onChange={(event) => setInterests(event.target.value)}
            placeholder="e.g. education, healthcare, environment"
          />

          <label htmlFor="idea-domain">Project domain</label>
          <select
            id="idea-domain"
            value={domain}
            onChange={(event) => setDomain(event.target.value)}
          >
            <option value="All">All domains</option>
            <option value="Artificial Intelligence">
              Artificial Intelligence
            </option>
            <option value="Web Development">Web Development</option>
            <option value="Data Analytics">Data Analytics</option>
            <option value="App Development">App Development</option>
          </select>

          <button className="generate-ideas-button" type="submit">
            ✦ Generate Project Ideas
          </button>
        </form>
      </section>

      {generated && (
        <section className="ideas-results">
          <div className="ideas-results-heading">
            <div>
              <p className="ideas-eyebrow">02 · YOUR RESULTS</p>
              <h2>Recommended project ideas</h2>
            </div>
            <span>{ideas.length} ideas</span>
          </div>

          {ideas.length > 0 ? (
            <div className="ideas-grid">
              {ideas.map((idea, index) => (
                <article className="idea-card" key={idea.title}>
                  <div className="idea-card-top">
                    <span className="idea-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="idea-level">{idea.level}</span>
                  </div>

                  <p className="idea-domain">{idea.domain}</p>
                  <h3>{idea.title}</h3>
                  <p className="idea-description">
                    {idea.description}
                  </p>

                  <p className="idea-tech-label">
                    Suggested technologies
                  </p>
                  <div className="idea-tech-list">
                    {idea.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p>No ideas found. Try another domain.</p>
          )}
        </section>
      )}

      {!generated && (
        <section className="ideas-tip">
          <span>✧</span>
          <div>
            <h3>Start with what you know</h3>
            <p>
              Enter your current skills, even if they are basic.
              You can learn new technologies while building your project.
            </p>
          </div>
        </section>
      )}

      <section className="existing-solutions">
        <div className="solutions-heading">
          <div>
            <p className="ideas-eyebrow">03 · RESEARCH & COMPARISON</p>
            <h2>Existing Solutions & Graphs</h2>
            <p className="solutions-intro">
              Explore common approaches, their limitations, and the
              proposed PROJECTA2Z platform.
            </p>
          </div>
          <span className="solutions-heading-icon">↗</span>
        </div>

        <div className="solutions-grid">
          {existingSolutions.map((solution, index) => (
            <article className="solution-card" key={solution.name}>
              <div className="solution-card-top">
                <span className="solution-number">
                  0{index + 1}
                </span>
                <span className="solution-score">
                  {solution.score}/5
                </span>
              </div>

              <h3>{solution.name}</h3>

              <p>
                <strong>Purpose</strong>
                {solution.purpose}
              </p>

              <p>
                <strong>Limitation</strong>
                {solution.limitation}
              </p>

              <div className="solution-score-track">
                <div
                  className="solution-score-fill"
                  style={{ width: `${solution.score * 20}%` }}
                />
              </div>
              <small className="solution-score-caption">
                Illustrative feature-coverage score
              </small>
            </article>
          ))}
        </div>

        <div className="solutions-chart-card">
          <div className="solutions-chart-heading">
            <div>
              <p className="ideas-eyebrow">VISUAL ANALYSIS</p>
              <h3>Feature-Coverage Comparison</h3>
              <p>
                Illustrative scores on a scale from 1 to 5.
              </p>
            </div>
            <span className="chart-icon">▥</span>
          </div>

          <div className="solutions-chart">
            <ResponsiveContainer width="100%" height={340}>
              <BarChart
                data={existingSolutions}
                margin={{
                  top: 20,
                  right: 18,
                  left: 0,
                  bottom: 65,
                }}
              >
                <CartesianGrid
                  strokeDasharray="4 4"
                  vertical={false}
                  stroke="#e9e2f5"
                />
                <XAxis
                  dataKey="name"
                  interval={0}
                  angle={-18}
                  textAnchor="end"
                  height={85}
                  tick={{ fontSize: 11, fill: "#655b7b" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 5]}
                  ticks={[0, 1, 2, 3, 4, 5]}
                  tick={{ fontSize: 12, fill: "#655b7b" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  formatter={(value) => [
                    `${value}/5`,
                    "Illustrative score",
                  ]}
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid #e8e0f8",
                  }}
                />
                <Bar
                  dataKey="score"
                  name="Feature coverage"
                  fill="#8064e9"
                  radius={[8, 8, 0, 0]}
                  maxBarSize={62}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <p className="chart-disclaimer">
            Note: These scores are demonstration data, not verified
            research findings. Replace them with evidence-based
            evaluations before using the graph in an academic report.
          </p>
        </div>

        <div className="proposed-solution-card">
          <div className="proposed-solution-icon">✦</div>
          <div>
            <p className="ideas-eyebrow">OUR PROPOSED APPROACH</p>
            <h3>One workspace for the student project journey</h3>
            <p>
              PROJECTA2Z aims to bring project idea discovery,
              technology recommendations, originality checking,
              task planning, and viva preparation into one platform.
              The usefulness of these features should be evaluated
              through testing and user feedback.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ProjectIdeas;
