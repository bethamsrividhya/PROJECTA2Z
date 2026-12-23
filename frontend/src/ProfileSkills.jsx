
import { useState } from "react";
import "./ProfileSkills.css";

export default function ProfileSkills({ onBack }) {
  const [profile, setProfile] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("projecta2zProfile")) || {
        name: "",
        course: "B.Tech CSE",
        year: "3rd Year",
        goal: "",
        skills: "Java, DBMS, HTML, CSS",
        bio: "",
      };
    } catch {
      return {
        name: "",
        course: "B.Tech CSE",
        year: "3rd Year",
        goal: "",
        skills: "Java, DBMS, HTML, CSS",
        bio: "",
      };
    }
  });

  const [message, setMessage] = useState("");

  function update(field, value) {
    setProfile((previous) => ({ ...previous, [field]: value }));
    setMessage("");
  }

  function saveProfile(event) {
    event.preventDefault();
    localStorage.setItem("projecta2zProfile", JSON.stringify(profile));
    setMessage("Profile saved successfully!");
  }

  const skillList = profile.skills
    .split(",")
    .map((skill) => skill.trim())
    .filter(Boolean);

  return (
    <div className="profile-page">
      <header className="profile-header">
        <button type="button" onClick={onBack} className="profile-back">
          ← Back to Dashboard
        </button>
        <span>PROJECTA2Z · YOUR PROFILE</span>
      </header>

      <section className="profile-hero">
        <div className="profile-avatar">
          {profile.name.trim()
            ? profile.name.trim().charAt(0).toUpperCase()
            : "S"}
        </div>
        <div>
          <p className="profile-eyebrow">STUDENT WORKSPACE</p>
          <h1>{profile.name || "Your Student Profile"}</h1>
          <p>{profile.course} · {profile.year}</p>
        </div>
      </section>

      <div className="profile-layout">
        <form className="profile-form" onSubmit={saveProfile}>
          <h2>Personal information</h2>
          <p>Update your academic details and career goals.</p>

          <label htmlFor="profile-name">Full name</label>
          <input
            id="profile-name"
            value={profile.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="Enter your name"
            required
          />

          <label htmlFor="profile-course">Course</label>
          <input
            id="profile-course"
            value={profile.course}
            onChange={(e) => update("course", e.target.value)}
            required
          />

          <label htmlFor="profile-year">Academic year</label>
          <select
            id="profile-year"
            value={profile.year}
            onChange={(e) => update("year", e.target.value)}
          >
            <option>1st Year</option>
            <option>2nd Year</option>
            <option>3rd Year</option>
            <option>4th Year</option>
          </select>

          <label htmlFor="profile-goal">Career goal</label>
          <input
            id="profile-goal"
            value={profile.goal}
            onChange={(e) => update("goal", e.target.value)}
            placeholder="e.g. Data Analyst"
          />

          <label htmlFor="profile-skills">Skills</label>
          <input
            id="profile-skills"
            value={profile.skills}
            onChange={(e) => update("skills", e.target.value)}
            placeholder="Java, SQL, Power BI"
          />
          <small>Separate skills with commas.</small>

          <label htmlFor="profile-bio">About me</label>
          <textarea
            id="profile-bio"
            value={profile.bio}
            onChange={(e) => update("bio", e.target.value)}
            placeholder="Write a short introduction..."
            rows={4}
          />

          <button className="profile-save" type="submit">
            Save Profile
          </button>

          {message && <p className="profile-message">{message}</p>}
        </form>

        <aside className="profile-preview">
          <span className="profile-preview-label">PROFILE PREVIEW</span>
          <h2>{profile.name || "Your Name"}</h2>
          <p>{profile.goal || "Your career goal"}</p>

          <div className="profile-divider" />

          <h3>About</h3>
          <p>{profile.bio || "Your introduction will appear here."}</p>

          <h3>My Skills</h3>
          <div className="profile-skills">
            {skillList.length ? skillList.map((skill) => (
              <span key={skill}>{skill}</span>
            )) : <p>Add skills to see them here.</p>}
          </div>

          <div className="profile-academic">
            <strong>{profile.course}</strong>
            <span>{profile.year}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
