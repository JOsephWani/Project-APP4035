import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import logo from "../assets/image.png";
import {
  AUTH_EVENT,
  clearStoredUser,
  getStoredUser,
  getUserDisplayName,
  getUserInitials,
} from "../lib/auth";
import "./Nav.css";

const publicLinks = [
  { to: "/", label: "Home", end: true },
  { to: "/services", label: "Services" },
  { to: "/register", label: "Register student" },
];

export default function Nav() {
  const [user, setUser] = useState(() => getStoredUser());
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

  function handleLogout() {
    clearStoredUser();
    navigate("/");
  }

  const displayName = getUserDisplayName(user);

  return (
    <header className="nav-bar">
      <Link to="/" className="nav-brand" aria-label="Go to home page">
        <span className="nav-logo-wrap">
          <img src={logo} alt="Project logo" className="nav-logo" />
        </span>
        <span className="nav-brand-text">
          <span className="nav-brand-title">Student Portal</span>
          <span className="nav-brand-subtitle">Events & registration</span>
        </span>
      </Link>

      <nav className="nav-main" aria-label="Primary">
        <ul className="nav-menu">
          {publicLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `nav-link${isActive ? " nav-link-active" : ""}`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}

          {user && (
            <li>
              <NavLink
                to="/dashboard"
                className={({ isActive }) =>
                  `nav-link${isActive ? " nav-link-active" : ""}`
                }
              >
                Dashboard
              </NavLink>
            </li>
          )}
        </ul>

        <div className="nav-actions">
          {user ? (
            <div className="nav-user" aria-label="Signed in user">
              <div className="nav-avatar" aria-hidden="true">
                <span>{getUserInitials(user)}</span>
              </div>
              <div className="nav-user-meta">
                <span className="nav-user-label">Signed in</span>
                <span className="nav-user-name" title={displayName}>
                  {displayName}
                </span>
              </div>
              <button type="button" className="nav-logout" onClick={handleLogout}>
                Log out
              </button>
            </div>
          ) : (
            <div className="nav-auth-links">
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `nav-link nav-link-muted${isActive ? " nav-link-active" : ""}`
                }
              >
                Log in
              </NavLink>
              <NavLink to="/signup" className="nav-signup">
                Sign up
              </NavLink>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
