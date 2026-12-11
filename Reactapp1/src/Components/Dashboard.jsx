import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { apiRequest } from "../lib/api";
import { AUTH_EVENT, clearStoredUser, getStoredUser, getUserDisplayName, getUserInitials } from "../lib/auth";
import "./Dashboard.css";

const emptyForm = {
  name: "",
  regNumber: "",
  department: "",
  event: "",
};

export default function Dashboard() {
  const [user, setUser] = useState(() => getStoredUser());
  const [registrations, setRegistrations] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  const filteredRegistrations = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();
    if (!search) return registrations;

    return registrations.filter((registration) => {
      return (
        registration.name.toLowerCase().includes(search) ||
        registration.regNumber.toLowerCase().includes(search)
      );
    });
  }, [registrations, searchTerm]);

  useEffect(() => {
    function syncUser() {
      const nextUser = getStoredUser();
      setUser(nextUser);
      if (!nextUser) navigate("/login", { replace: true });
    }

    window.addEventListener(AUTH_EVENT, syncUser);
    window.addEventListener("storage", syncUser);
    return () => {
      window.removeEventListener(AUTH_EVENT, syncUser);
      window.removeEventListener("storage", syncUser);
    };
  }, [navigate]);

  useEffect(() => {
    if (!user) {
      navigate("/login", { replace: true });
      return;
    }

    let active = true;
    setLoading(true);

    apiRequest("/registrations")
      .then((data) => {
        if (active) setRegistrations(data);
      })
      .catch((err) => {
        if (active) setError(err.message || "Unable to load registrations.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [navigate, user]);

  async function fetchRegistrations() {
    try {
      setLoading(true);
      setError("");
      const data = await apiRequest("/registrations");
      setRegistrations(data);
    } catch (err) {
      setError(err.message || "Unable to load registrations.");
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    clearStoredUser();
    navigate("/login");
  }

  function handleEdit(registration) {
    setEditingId(registration._id);
    setFormData({
      name: registration.name,
      regNumber: registration.regNumber,
      department: registration.department,
      event: registration.event,
    });
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  }

  async function handleUpdate(event) {
    event.preventDefault();

    try {
      setSaving(true);
      const data = await apiRequest(`/registrations/${editingId}`, {
        method: "PUT",
        body: JSON.stringify(formData),
      });
      setEditingId(null);
      setFormData(emptyForm);
      await fetchRegistrations();
      window.alert(data.message || "Registration updated.");
    } catch (err) {
      window.alert(err.message || "Update failed.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm("Are you sure you want to delete this registration?");
    if (!confirmed) return;

    try {
      const data = await apiRequest(`/registrations/${id}`, { method: "DELETE" });
      await fetchRegistrations();
      window.alert(data.message || "Registration deleted.");
    } catch (err) {
      window.alert(err.message || "Delete failed.");
    }
  }

  if (!user) {
    return (
      <section className="dashboard-page">
        <div className="dashboard-state">Loading dashboard...</div>
      </section>
    );
  }

  return (
    <section className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <p className="dashboard-eyebrow">Overview</p>
          <h1>Dashboard</h1>
          <p className="dashboard-subtitle">Manage registrations and keep track of event sign-ups.</p>
        </div>

        <button type="button" onClick={handleLogout} className="button button-danger">
          Log out
        </button>
      </div>

      <div className="dashboard-profile-card">
        <div className="dashboard-avatar" aria-hidden="true">
          <span>{getUserInitials(user)}</span>
        </div>
        <div className="dashboard-profile-meta">
          <p className="dashboard-profile-label">Signed in as</p>
          <p className="dashboard-profile-name">{getUserDisplayName(user)}</p>
          <p className="dashboard-profile-username">@{user.username}</p>
        </div>
      </div>

      <div className="dashboard-stats">
        <article className="stat-card">
          <h2>Total registrations</h2>
          <p className="stat-value">{registrations.length}</p>
        </article>

        <article className="stat-card">
          <h2>Account</h2>
          <p className="stat-value stat-value-text">{getUserDisplayName(user)}</p>
          <p className="stat-note">You are logged in and can manage registrations.</p>
        </article>
      </div>

      <div className="panel">
        <div className="panel-header">
          <div>
            <h2>Manage registrations</h2>
            <p>Search, edit, or remove student event registrations.</p>
          </div>
        </div>

        <div className="search-row">
          <label className="search-field">
            <span className="sr-only">Search registrations</span>
            <input
              type="search"
              placeholder="Search by student name or registration number..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </label>
        </div>

        {loading && <p className="dashboard-state">Loading registrations...</p>}
        {error && <p className="form-message form-message-error" role="alert">{error}</p>}

        {!loading && !error && registrations.length === 0 && (
          <p className="dashboard-state">No registrations have been submitted yet.</p>
        )}

        {!loading && !error && registrations.length > 0 && filteredRegistrations.length === 0 && (
          <p className="dashboard-state">No matching registrations found.</p>
        )}

        {!loading && !error && filteredRegistrations.length > 0 && (
          <div className="table-wrap">
            <table className="registrations-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Registration number</th>
                  <th>Department</th>
                  <th>Event</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredRegistrations.map((registration) => (
                  <tr key={registration._id}>
                    <td>{registration.name}</td>
                    <td>{registration.regNumber}</td>
                    <td>{registration.department}</td>
                    <td>{registration.event}</td>
                    <td>
                      <div className="table-actions">
                        <button type="button" className="button button-secondary" onClick={() => handleEdit(registration)}>
                          Edit
                        </button>
                        <button type="button" className="button button-danger" onClick={() => handleDelete(registration._id)}>
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {editingId && (
        <div className="panel">
          <div className="panel-header">
            <div>
              <h2>Edit registration</h2>
              <p>Update the selected registration details.</p>
            </div>
          </div>

          <form className="edit-form" onSubmit={handleUpdate}>
            <label className="edit-field">
              <span>Student name</span>
              <input type="text" name="name" value={formData.name} onChange={handleChange} required />
            </label>

            <label className="edit-field">
              <span>Registration number</span>
              <input type="text" name="regNumber" value={formData.regNumber} onChange={handleChange} required />
            </label>

            <label className="edit-field">
              <span>Department</span>
              <input type="text" name="department" value={formData.department} onChange={handleChange} required />
            </label>

            <label className="edit-field">
              <span>Event</span>
              <input type="text" name="event" value={formData.event} onChange={handleChange} required />
            </label>

            <div className="edit-actions">
              <button type="submit" className="button button-primary" disabled={saving}>
                {saving ? "Saving..." : "Save changes"}
              </button>
              <button type="button" className="button button-muted" onClick={() => setEditingId(null)}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
