import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { apiRequest } from "../lib/api";
import { getStoredUser, setStoredUser } from "../lib/auth";
import "./Signup.css";

export default function Signup() {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (getStoredUser()) {
      navigate("/dashboard", { replace: true });
    }
  }, [navigate]);

  async function handleSignup(event) {
    event.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    try {
      const data = await apiRequest("/signup", {
        method: "POST",
        body: JSON.stringify({ name, username, password }),
      });

      if (data.user) {
        setStoredUser(data.user);
        navigate("/dashboard");
        return;
      }

      setMessage(data.message || "Signup successful. You can now log in.");
      setName("");
      setUsername("");
      setPassword("");
    } catch (err) {
      setError(err.message || "Cannot connect to the server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-card">
        <p className="auth-eyebrow">Account</p>
        <h1>Create an account</h1>
        <p className="auth-subtitle">Sign up to access the dashboard and manage registrations.</p>

        <form className="auth-form" onSubmit={handleSignup}>
          <label className="auth-field">
            <span>Full name</span>
            <input
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Enter your full name"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </label>

          <label className="auth-field">
            <span>Username</span>
            <input
              name="username"
              type="text"
              required
              autoComplete="username"
              placeholder="Choose a username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
            />
          </label>

          <label className="auth-field">
            <span>Password</span>
            <input
              name="password"
              type="password"
              required
              minLength={6}
              autoComplete="new-password"
              placeholder="Create a password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>

          {error && <p className="form-message form-message-error" role="alert">{error}</p>}
          {message && <p className="form-message form-message-success">{message}</p>}

          <button type="submit" className="auth-submit" disabled={loading}>
            {loading ? "Creating account..." : "Sign up"}
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </div>
    </section>
  );
}
