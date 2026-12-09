
import { useState } from 'react';
import './Registration.css';

export default function Registration() {
    const [formData, setFormData] = useState({
        name: '',
        regNumber: '',
        department: '',
        event: ''
    });

    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        try {
            const response = await fetch(
                'http://localhost:3000/registrations',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Registration failed.');
            }

            setMessage('Registration saved successfully!');

            setFormData({
                name: '',
                regNumber: '',
                department: '',
                event: ''
            });

        } catch (error) {
            setMessage(error.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="registrationPage">
            <h2>Student Event Registration</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="name"
                    placeholder="Student Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="regNumber"
                    placeholder="Registration Number"
                    value={formData.regNumber}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="department"
                    placeholder="Department"
                    value={formData.department}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="event"
                    placeholder="Event Name"
                    value={formData.event}
                    onChange={handleChange}
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? 'Submitting...' : 'Register Student'}
                </button>
            </form>

            {message && <p>{message}</p>}
        </div>
    );
}
