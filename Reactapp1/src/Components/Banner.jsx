import { Link } from "react-router";
import "./Banner.css";

export default function Banner() {
  return (
    <section className="banner">
      <div className="banner-content">
        <p className="banner-eyebrow">Student portal</p>
        <h1>Learn, register, and manage events in one place.</h1>
        <p className="banner-text">
          Create an account, sign in, and keep track of student event registrations with a simple dashboard.
        </p>
        <div className="banner-actions">
          <Link to="/signup" className="banner-button banner-button-primary">Get started</Link>
          <Link to="/services" className="banner-button banner-button-secondary">Explore services</Link>
        </div>
      </div>
    </section>
  );
}
