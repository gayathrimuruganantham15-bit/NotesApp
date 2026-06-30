import axios from "axios";
import {
  FileText,
  CalendarDays,
  Pencil,
  Trash2,
} from "lucide-react";

import "../styles/notecard.css";

function NoteCard({ note, refreshNotes }) {

  const deleteNote = async () => {

    if (!window.confirm("Delete this note?")) return;

    try {

      await axios.delete(`http://https://notesapps-qv2v.onrender.com
/notes/${note.id}`);

      refreshNotes();

    } catch (err) {

      alert("Unable to delete note.");

    }

  };

  return (

    <div className="note-card">

      <div className="note-top">

        <div className="note-icon">

          <FileText size={28} />

        </div>

        <div>

          <h2>{note.title}</h2>

          <span className="category">
            Personal
          </span>

        </div>

      </div>

      <div className="note-body">

        <p>{note.content}</p>

      </div>

      <div className="note-bottom">

        <div className="date">

          <CalendarDays size={16} />

          {new Date().toLocaleDateString()}

        </div>

        <div className="actions">

          <button className="edit-btn">

            <Pencil size={16} />

            Edit

          </button>

          <button
            className="delete-btn"
            onClick={deleteNote}
          >

            <Trash2 size={16} />

            Delete

          </button>

        </div>

      </div>

    </div>

  );

}

export default NoteCard;