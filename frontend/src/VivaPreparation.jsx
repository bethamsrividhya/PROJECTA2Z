
import { useState } from "react";
import "./VivaPreparation.css";

const questionBank = [
  {
    q: "What is the main objective of your project?",
    a: "The objective is to solve the selected problem using a practical software solution and provide useful features for its intended users."
  },
  {
    q: "Why did you choose this project?",
    a: "We selected this project because it addresses a relevant problem and gives us an opportunity to apply our technical knowledge."
  },
  {
    q: "What technologies did you use and why?",
    a: "Explain your actual frontend, backend, database, and other tools. Describe how each technology supports the project."
  },
  {
    q: "What problem does your project solve?",
    a: "Describe the problem, who experiences it, and how your application makes the process easier or more efficient."
  },
  {
    q: "Explain your project architecture.",
    a: "Explain how the user interface communicates with the backend, how data is processed, and how the database stores information."
  },
  {
    q: "What are the main modules in your project?",
    a: "Describe each implemented module and explain its purpose. Demonstrate the modules that are actually working."
  },
  {
    q: "Which database does your project use?",
    a: "Name your actual database and explain how your application stores, retrieves, and updates its data."
  },
  {
    q: "What challenges did you face?",
    a: "Explain a real challenge you encountered, how you investigated it, and how you resolved it."
  },
  {
    q: "What are the limitations of your project?",
    a: "Discuss current limitations honestly, such as features that are incomplete or require further testing."
  },
  {
    q: "What is the future scope of your project?",
    a: "Describe realistic improvements such as additional features, improved security, better testing, and deployment."
  },
];

export default function VivaPreparation({ onBack }) {
  const [project, setProject] = useState("");
  const [technology, setTechnology] = useState("");
  const [level, setLevel] = useState("All");
  const [revealed, setRevealed] = useState([]);
  const [started, setStarted] = useState(false);

  const questions = questionBank.filter((item) => {
    if (level === "Basics") {
      return [
        questionBank[0],
        questionBank[1],
        questionBank[3],
        questionBank[5],
      ].includes(item);
    }

    if (level === "Technical") {
      return [
        questionBank[2],
        questionBank[4],
        questionBank[6],
      ].includes(item);
    }

    if (level === "Advanced") {
      return [
        questionBank[7],
        questionBank[8],
        questionBank[9],
      ].includes(item);
    }

    return true;
  });

  function startPractice(event) {
    event.preventDefault();
    setRevealed([]);
    setStarted(true);
  }

  function toggleAnswer(index) {
    setRevealed((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index)
        : [...previous, index]
    );
  }

  return (
    <div className="viva-page">
      <header className="viva-header">
        <button className="viva-back" onClick={onBack}>
          ← Back to Dashboard
        </button>
        <span className="viva-tag">PROJECTA2Z · PRACTICE</span>
      </header>

      <section className="viva-hero">
        <span className="viva-kicker">BE READY FOR YOUR PRESENTATION</span>
        <h1>Viva Preparation</h1>
        <p>
          Practise common project viva questions, review sample
          answers, and prepare to explain your work confidently.
        </p>
      </section>

      <form className="viva-form" onSubmit={startPractice}>
        <label htmlFor="viva-project">Project name</label>
        <input
          id="viva-project"
          value={project}
          onChange={(e) => setProject(e.target.value)}
          placeholder="Enter your project name"
          required
        />

        <label htmlFor="viva-tech">Technologies used</label>
        <input
          id="viva-tech"
          value={technology}
          onChange={(e) => setTechnology(e.target.value)}
          placeholder="e.g. React, Flask, SQLite"
          required
        />

        <label htmlFor="viva-level">Question category</label>
        <select
          id="viva-level"
          value={level}
          onChange={(e) => setLevel(e.target.value)}
        >
          <option value="All">All questions</option>
          <option value="Basics">Basic questions</option>
          <option value="Technical">Technical questions</option>
          <option value="Advanced">Challenges and future scope</option>
        </select>

        <button className="viva-start" type="submit">
          Start Viva Practice →
        </button>
      </form>

      {started && (
        <section className="viva-questions">
          <div className="viva-summary">
            <div>
              <h2>{project}</h2>
              <p>Technologies: {technology}</p>
            </div>
            <span>{questions.length} questions</span>
          </div>

          {questions.map((item) => {
            const originalIndex = questionBank.indexOf(item);
            const isOpen = revealed.includes(originalIndex);

            return (
              <article className="viva-question" key={item.q}>
                <h3>
                  Q{originalIndex + 1}. {item.q}
                </h3>

                <button
                  type="button"
                  onClick={() => toggleAnswer(originalIndex)}
                >
                  {isOpen ? "Hide sample answer −" : "Show sample answer +"}
                </button>

                {isOpen && (
                  <p className="viva-answer">{item.a}</p>
                )}
              </article>
            );
          })}

          <button
            className="viva-start"
            onClick={() => {
              setStarted(false);
              setRevealed([]);
            }}
          >
            Finish Practice
          </button>
        </section>
      )}
    </div>
  );
}
