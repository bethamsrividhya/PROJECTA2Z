
import { useState } from "react";
import "./App.css";

import Register from "./Register";
import ProjectIdeas from "./ProjectIdeas";
import OriginalityAnalyzer from "./OriginalityAnalyzer";
import TechnologyRecommender from "./TechnologyRecommender";
import MyProjects from "./MyProjects";
import TaskPlanner from "./TaskPlanner";
import VivaPreparation from "./VivaPreparation";
import ProfileSkills from "./ProfileSkills";

const menuItems = [
  { id: "dashboard", icon: "▦", label: "Dashboard" },
  { id: "ideas", icon: "✦", label: "Project Ideas" },
  { id: "originality", icon: "◎", label: "Originality Analyzer" },
  { id: "technology", icon: "⌘", label: "Technology Recommender" },
  { id: "projects", icon: "▤", label: "My Projects" },
  { id: "tasks", icon: "✓", label: "Tasks & Project Planner" },
  { id: "viva", icon: "?", label: "Viva Preparation" },
  { id: "profile", icon: "⊙", label: "Profile & Skills" },
];

export default function App() {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem("projecta2zUser")) || null;
    } catch {
      return null;
    }
  });

  const [activePage, setActivePage] = useState("dashboard");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [showRegister, setShowRegister] = useState(false);
  const [loginMessage, setLoginMessage] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  async function handleLogin(event) {
    event.preventDefault();
    setLoginMessage("");
    setLoginLoading(true);

    try {
      const response = await fetch("https://projecta2z-backend.onrender.com/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || data.error || "Login failed.");
      }

      const loggedInUser = data.user || data;

      if (!loggedInUser.name && !loggedInUser.email) {
        throw new Error("The server response did not contain user details.");
      }

      setUser(loggedInUser);
      setActivePage("dashboard");

      if (remember) {
        sessionStorage.setItem(
          "projecta2zUser",
          JSON.stringify(loggedInUser)
        );
      } else {
        sessionStorage.removeItem("projecta2zUser");
      }
    } catch (error) {
      setLoginMessage(
        error.message === "Failed to fetch"
          ? "Cannot connect to the backend. Start the Flask server and try again."
          : error.message
      );
    } finally {
      setLoginLoading(false);
    }
  }

  function handleLogout() {
    sessionStorage.removeItem("projecta2zUser");
    setUser(null);
    setActivePage("dashboard");
    setEmail("");
    setPassword("");
    setLoginMessage("");
  }

  // Registration page
  if (showRegister && !user) {
    return <Register onBack={() => setShowRegister(false)} />;
  }

  // Login page
  if (!user) {
    return (
      <div className="login-page">
        <section className="login-hero">
          <div className="login-brand">
            <div className="brand-logo">P</div>
            <strong>PROJECTA2Z</strong>
          </div>

          <div className="login-hero-content">
            <span className="login-pill">YOUR STUDENT PROJECT HUB</span>

            <h1>Turn your ideas into something extraordinary.</h1>

            <p>
              Discover project ideas, explore technologies, plan your
              journey, and prepare confidently for your viva.
            </p>

            <div className="login-feature-list">
              <div>✦ Project idea discovery</div>
              <div>◎ Project similarity analysis</div>
              <div>⌘ A workspace for your learning journey</div>
            </div>
          </div>

          <div className="login-decoration">✦</div>
        </section>

        <section className="login-panel">
          <div className="login-form-container">
            <div className="login-eyebrow">WELCOME TO PROJECTA2Z</div>
            <h2>Welcome back!</h2>
            <p>Sign in to continue your project journey.</p>

            <form onSubmit={handleLogin} className="login-form">
              <label htmlFor="login-email">Email address</label>
              <input
                id="login-email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />

              <label htmlFor="login-password">Password</label>
              <div className="password-wrapper">
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              <label className="remember-option">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(event) => setRemember(event.target.checked)}
                />
                Remember me for this browser session
              </label>

              {loginMessage && (
                <div className="login-error">{loginMessage}</div>
              )}

              <button
                type="submit"
                className="login-submit"
                disabled={loginLoading}
              >
                {loginLoading ? "Signing in..." : "Sign In →"}
              </button>
            </form>

            <div className="login-register-link">
              Don't have an account?{" "}
              <button onClick={() => setShowRegister(true)}>
                Create account
              </button>
            </div>

            <div className="login-footer">
              PROJECTA2Z · BUILD · LEARN · GROW
            </div>
          </div>
        </section>
      </div>
    );
  }

  const displayName = user.name || user.email || "Student";

  // Keep the dashboard shell mounted while changing modules.
  function renderActivePage() {
    const onBack = () => setActivePage("dashboard");

    switch (activePage) {
      case "ideas":
        return <ProjectIdeas onBack={onBack} />;

      case "originality":
        return <OriginalityAnalyzer onBack={onBack} />;

      case "technology":
        return <TechnologyRecommender onBack={onBack} />;

      case "projects":
        return <MyProjects onBack={onBack} />;

      case "tasks":
        return <TaskPlanner onBack={onBack} />;

      case "viva":
        return <VivaPreparation onBack={onBack} />;

      case "profile":
        return <ProfileSkills onBack={onBack} />;

      default:
        return (
          <>
            <header className="dashboard-header">
              <div>
                <small className="dashboard-eyebrow">
                  STUDENT PROJECT HUB
                </small>
                <h1>Dashboard</h1>
              </div>

              <div className="user-chip">👋 {displayName}</div>
            </header>

            <section className="dashboard-welcome">
              <small>YOUR NEXT BIG IDEA STARTS HERE</small>
              <h2>Welcome back, {displayName}!</h2>
              <p>
                Manage your project journey from idea to viva preparation.
              </p>
            </section>

            <h2 className="dashboard-section-title">
              Start your project journey
            </h2>

            <section className="dashboard-stats">
              <button
                className="stat-card"
                onClick={() => setActivePage("ideas")}
              >
                <span className="stat-icon">✦</span>
                <small>Project Ideas</small>
                <strong>Discover ideas →</strong>
              </button>

              <button
                className="stat-card"
                onClick={() => setActivePage("originality")}
              >
                <span className="stat-icon">◎</span>
                <small>Originality Analyzer</small>
                <strong>Analyze an idea →</strong>
              </button>

              <button
                className="stat-card"
                onClick={() => setActivePage("technology")}
              >
                <span className="stat-icon">⌘</span>
                <small>Technology Recommender</small>
                <strong>Explore technologies →</strong>
              </button>
            </section>

            <section className="dashboard-projects">
              <h2>Your project workspace</h2>
              <p>
                Discover ideas, check project similarity, and choose
                technologies for your next project.
              </p>

              <div className="workspace-actions">
                <button
                  className="dashboard-primary-button"
                  onClick={() => setActivePage("ideas")}
                >
                  ✦ Explore Project Ideas
                </button>

                <button
                  className="dashboard-secondary-button"
                  onClick={() => setActivePage("originality")}
                >
                  ◎ Check Similarity
                </button>

                <button
                  className="dashboard-secondary-button"
                  onClick={() => setActivePage("technology")}
                >
                  ⌘ Find Technologies
                </button>
              </div>
            </section>
          </>
        );
    }
  }

  return (
    <div className="dashboard-page">
      <aside className="dashboard-sidebar">
        <div className="sidebar-brand">
          <div className="brand-logo">P</div>
          <div>
            <strong>PROJECTA2Z</strong>
            <small>STUDENT PROJECT HUB</small>
          </div>
        </div>

        <div className="sidebar-label">WORKSPACE</div>

        <nav className="sidebar-menu">
          {menuItems.map((item) => (
            <button
              key={item.id}
              className={activePage === item.id ? "active" : ""}
              onClick={() => setActivePage(item.id)}
            >
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-user">
          <small>Signed in as</small>
          <strong>{displayName}</strong>
          <button onClick={handleLogout}>↪ Sign out</button>
        </div>
      </aside>

      <main className="dashboard-main" key={activePage}>
        {renderActivePage()}
      </main>
    </div>
  );
}
