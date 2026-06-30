import "../styles/about.css";
import {
  NotebookPen,
  Code2,
  Database,
  Rocket,
} from "lucide-react";

function About() {
  return (
    <div className="about-container">

      <div className="about-header">

        <h1>About TaskFlow</h1>

        <p>
          TaskFlow is a modern full-stack Notes Management application designed
          to help users organize ideas, manage daily tasks, and store important
          information in one place. The application provides a simple,
          responsive, and user-friendly experience across desktop and mobile
          devices.
        </p>

      </div>

      <div className="about-grid">

        <div className="about-card">

          <NotebookPen size={42} />

          <h2>Smart Note Taking</h2>

          <p>
            Create, organize, search, and manage your personal notes with a
            clean and intuitive interface.
          </p>

        </div>

        <div className="about-card">

          <Code2 size={42} />

          <h2>Built With</h2>

          <p>
            React.js, Express.js, Node.js, MongoDB, Axios, React Router and
            modern CSS3.
          </p>

        </div>

        <div className="about-card">

          <Database size={42} />

          <h2>Data Storage</h2>

          <p>
            Notes are securely stored in MongoDB, allowing fast access and easy
            management.
          </p>

        </div>

        <div className="about-card">

          <Rocket size={42} />

          <h2>Project Goal</h2>

          <p>
            This project demonstrates full-stack development skills including
            frontend design, backend API development, database integration, and
            responsive UI design.
          </p>

        </div>

      </div>

    </div>
  );
}

export default About;