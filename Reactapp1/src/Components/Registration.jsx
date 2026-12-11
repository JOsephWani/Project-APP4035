import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { apiRequest } from "../lib/api";
import { AUTH_EVENT, getStoredUser, getUserDisplayName } from "../lib/auth";
import "./Registration.css";

const initialForm = {
  name: "",
  regNumber: "",
  department: "",
  event: "",
};

export default function Registration() {
  const [user, setUser] = useState(() => getStoredUser());
  const [formData, setFormData] = useState(initialForm);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    function syncUser() {
      setUser(getStoredUser());
    }

    window.addEventListener(AUTH_EVENT, syncUser);
    window.addEventListener("storage", syncUser);
    return () => {
      window.removeEventListener(AUTH_EVENT, syncUser);
      window.removeEventListener("storage", syncUser);
    };
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setError("");

    if (!user) {
      setError("Please log in to register a student.");
      return;
    }

    setLoading(true);

    try {
      const data = await apiRequest("/registrations", {
        method: "POST",
        body: JSON.stringify(formData),
      });

      setMessage(data.message || "Registration saved successfully.");
      setFormData(initialForm);
    } catch (err) {
      setError(err.message || "Could not save registration.");
    } finally {
      setLoading(false);
    }
  }

  if (!user) {
    return (
      <section className="registration-page">
        <div className="registration-card registration-card-gate">
          <p className="registration-eyebrow">Events</p>
          <h1>Student event registration</h1>
          <p className="registration-subtitle">
            You need to be logged in as a valid user before you can register a student.
          </p>

          <div className="registration-gate-notice" role="note">
            <span className="registration-gate-icon" aria-hidden="true">!</span>
            <div>
              <p className="registration-gate-title">Login required</p>
              <p className="registration-gate-text">Sign in to continue, or create an account if you don&apos;t have one yet.</p>
            </div>
          </div>

          <div className="registration-gate-actions">
            <Link to="/login" state={{ from: location }} className="registration-submit registration-link-button">
              Log in
            </Link>
            <Link to="/signup" className="registration-secondary-link">
              Create an account
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="registration-page">
      <div className="registration-card">
        <p className="registration-eyebrow">Events</p>
        <h1>Student event registration</h1>
        <p className="registration-subtitle">Add a student registration for an upcoming ICT event.</p>

        <p className="registration-auth-note">
          Registering as <strong>{getUserDisplayName(user)}</strong>.
        </p>

        <form className="registration-form" onSubmit={handleSubmit}>
          <label className="registration-field">
            <span>Student name</span>
            <input
              type="text"
              name="name"
              placeholder="Enter student name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </label>

          <label className="registration-field">
            <span>Registration number</span>
            <input
              type="text"
              name="regNumber"
              placeholder="Enter registration number"
              value={formData.regNumber}
              onChange={handleChange}
              required
            />
          </label>

          <label className="registration-field">
            <span>Department</span>
            <input
              type="text"
              name="department"
              placeholder="Enter department"
              value={formData.department}
              onChange={handleChange}
              required
            />
          </label>

          <label className="registration-field">
            <span>Event name</span>
            <input
              type="text"
              name="event"
              placeholder="Enter event name"
              value={formData.event}
              onChange={handleChange}
              required
            />
          </label>

          {error && <p className="form-message form-message-error" role="alert">{error}</p>}
          {message && <p className="form-message form-message-success">{message}</p>}

          <button type="submit" className="registration-submit" disabled={loading}>
            {loading ? "Submitting..." : "Register student"}
          </button>
        </form>
      </div>
    </section>
  );
}
