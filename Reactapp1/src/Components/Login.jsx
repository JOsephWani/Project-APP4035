
import './Login.css';
import { useState } from 'react';
import { useNavigate } from 'react-router';

export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    async function handleLogin(e) {
        e.preventDefault();

        setError('');
        setLoading(true);

        try {
            const response = await fetch('http://localhost:3000/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username, password })
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || 'Login failed.');
                return;
            }

            // Save the logged-in user's details
            localStorage.setItem('user', JSON.stringify(data.user));

            // Clear the form
            setUsername('');
            setPassword('');

            // Redirect to dashboard
            navigate('/dashboard');

        } catch (error) {
            console.error('Login error:', error);
            setError('Cannot connect to the server.');
        } finally {
            setLoading(false);
        }
    }

    return (
        <section className="loginPage">
            <div className="loginCard">
                <h1>Welcome Back</h1>
                <p>Enter your details to log in</p>

                <form onSubmit={handleLogin}>
                    <div className="loginField">
                        <label htmlFor="username">Username</label>
                        <input
                            id="username"
                            name="username"
                            type="text"
                            required
                            placeholder="Enter your Username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>

                    <div className="loginField">
                        <label htmlFor="password">Password</label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            required
                            placeholder="Enter your Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    {error && <p className="loginError">{error}</p>}

                    <button type="submit" disabled={loading}>
                        {loading ? 'Logging in...' : 'Log In'}
                    </button>
                </form>
            </div>
        </section>
    );
}
