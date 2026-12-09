
import './Dashboard.css';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';

export default function Dashboard() {
    const [user, setUser] = useState(null);
    const [registrations, setRegistrations] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        regNumber: '',
        department: '',
        event: ''
    });
    const [saving, setSaving] = useState(false);

    const navigate = useNavigate();
    // Filter registrations by student name or registration number
const filteredRegistrations = registrations.filter((registration) => {
    const search = searchTerm.toLowerCase();

    return (
        registration.name.toLowerCase().includes(search) ||
        registration.regNumber.toLowerCase().includes(search)
    );
});

    // Check whether a user is logged in
    useEffect(() => {
        const savedUser = localStorage.getItem('user');

        if (!savedUser) {
            navigate('/login');
            return;
        }

        try {
            setUser(JSON.parse(savedUser));
        } catch {
            localStorage.removeItem('user');
            navigate('/login');
        }
    }, [navigate]);

    // Retrieve registrations
    async function fetchRegistrations() {
        try {
            setLoading(true);
            setError('');

            const response = await fetch(
                'http://localhost:3000/registrations'
            );

            if (!response.ok) {
                throw new Error('Could not retrieve registrations.');
            }

            const data = await response.json();
            setRegistrations(data);

        } catch (err) {
            console.error(err);
            setError('Unable to load registrations.');
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchRegistrations();
    }, []);

    // Log out
    function handleLogout() {
        localStorage.removeItem('user');
        navigate('/login');
    }

    // Start editing a registration
    function handleEdit(registration) {
        setEditingId(registration._id);

        setFormData({
            name: registration.name,
            regNumber: registration.regNumber,
            department: registration.department,
            event: registration.event
        });
    }

    // Update form fields
    function handleChange(e) {
        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    }

    // Save edited registration
    async function handleUpdate(e) {
        e.preventDefault();

        try {
            setSaving(true);

            const response = await fetch(
                `http://localhost:3000/registrations/${editingId}`,
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Update failed.');
            }

            alert(data.message);

            setEditingId(null);

            await fetchRegistrations();

        } catch (err) {
            alert(err.message);
        } finally {
            setSaving(false);
        }
    }

    // Delete registration
    async function handleDelete(id) {
        const confirmed = window.confirm(
            'Are you sure you want to delete this registration?'
        );

        if (!confirmed) return;

        try {
            const response = await fetch(
                `http://localhost:3000/registrations/${id}`,
                {
                    method: 'DELETE'
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Delete failed.');
            }

            alert(data.message);

            await fetchRegistrations();

        } catch (err) {
            alert(err.message);
        }
    }

    if (!user) {
        return <p>Loading dashboard...</p>;
    }

    return (
        <section className="dashboardPage">

            <div className="dashboardHeader">
                <div>
                    <h1>Dashboard</h1>
                    <p>Welcome back, {user.name || user.username}!</p>
                </div>

                <button onClick={handleLogout} className="logoutButton">
                    Log Out
                </button>
            </div>

            <div className="dashboardCards">
                <div className="dashboardCard">
                    <h3>Total Registrations</h3>
                    <p>{registrations.length}</p>
                </div>

                <div className="dashboardCard">
                    <h3>Account Username</h3>
                    <p>{user.username}</p>
                </div>
            </div>

            <div className="registrationsSection">
    <h2>Manage Registrations</h2>

    <div className="searchContainer">
        <input
            type="text"
            placeholder="Search by student name or registration number..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="searchInput"
        />
    </div>

                {loading && <p>Loading registrations...</p>}

                {error && <p className="dashboardError">{error}</p>}

                {!loading && !error && registrations.length === 0 && (
    <p>No registrations have been submitted yet.</p>
)}

{!loading && !error && registrations.length > 0 && filteredRegistrations.length === 0 && (
    <p>No matching registrations found.</p>
)}
            

                {!loading && !error && filteredRegistrations.length > 0 && (
                    <div className="tableContainer">
                        <table>
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Registration Number</th>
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

                                        <td className="actionButtons">
                                            <button
                                                className="editButton"
                                                onClick={() => handleEdit(registration)}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="deleteButton"
                                                onClick={() => handleDelete(registration._id)}
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {editingId && (
                <div className="editSection">
                    <h2>Edit Registration</h2>

                    <form onSubmit={handleUpdate}>
                        <div className="editField">
                            <label>Student Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="editField">
                            <label>Registration Number</label>
                            <input
                                type="text"
                                name="regNumber"
                                value={formData.regNumber}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="editField">
                            <label>Department</label>
                            <input
                                type="text"
                                name="department"
                                value={formData.department}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="editField">
                            <label>Event</label>
                            <input
                                type="text"
                                name="event"
                                value={formData.event}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="editActions">
                            <button type="submit" disabled={saving}>
                                {saving ? 'Saving...' : 'Save Changes'}
                            </button>

                            <button
                                type="button"
                                className="cancelButton"
                                onClick={() => setEditingId(null)}
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            )}

        </section>
    );
}
