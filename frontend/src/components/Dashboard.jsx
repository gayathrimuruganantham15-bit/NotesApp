import {
  StickyNote,
  CalendarDays,
  CheckCircle,
} from "lucide-react";

import "../styles/dashboard.css";

function Dashboard({ notes }) {
  const today = new Date().toLocaleDateString();

  const totalNotes = notes.length;

  const status =
    totalNotes >= 10
      ? "Outstanding"
      : totalNotes >= 5
      ? "Great"
      : "Getting Started";

  return (
    <section className="dashboard">

      {/* Total Notes */}

      <div className="dashboard-card purple">

        <div className="icon-box">
          <StickyNote size={34} />
        </div>

        <div>
          <h2>{totalNotes}</h2>
          <p>Total Notes</p>
        </div>

      </div>

      {/* Today's Date */}

      <div className="dashboard-card blue">

        <div className="icon-box">
          <CalendarDays size={34} />
        </div>

        <div>
          <h2>{today}</h2>
          <p>Today's Date</p>
        </div>

      </div>

      {/* Productivity */}

      <div className="dashboard-card orange">

        <div className="icon-box">
          <CheckCircle size={34} />
        </div>

        <div>
          <h2>{status}</h2>
          <p>Productivity Status</p>
        </div>

      </div>

    </section>
  );
}

export default Dashboard;