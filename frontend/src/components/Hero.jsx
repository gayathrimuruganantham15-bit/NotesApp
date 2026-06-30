import { Link } from "react-router-dom";
import "../styles/hero.css";

function Hero() {
  const hour = new Date().getHours();

  const greeting =
    hour < 12
      ? "Good Morning!"
      : hour < 18
      ? "Good Afternoon!"
      : "Good Evening!";

  return (
    <section className="hero">

      <div className="hero-text">

        <h1 className="welcome-text">
          {greeting}
        </h1>

        <p>
          Organize your thoughts, capture ideas instantly, and manage your
          daily tasks in one beautiful workspace. Stay productive with
          NotesFlow.
        </p>

        <Link to="/add" className="hero-btn">
          Create New Note
        </Link>

      </div>

      <div className="hero-image">

        <img
          src="https://images.unsplash.com/photo-1517842645767-c639042777db?w=600&auto=format&fit=crop&q=80"
          alt="Notebook"
        />

      </div>

    </section>
  );
}

export default Hero;