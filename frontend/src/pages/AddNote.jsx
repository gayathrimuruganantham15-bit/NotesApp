import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/addnote.css";

function AddNote() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://https://notesapps-qv2v.onrender.com/notes", {
        title,
        content,
      });

      alert("🎉 Note added successfully!");

      navigate("/");
    } catch (error) {
      console.log(error);
      alert("Failed to add note.");
    }
  };

  return (
<div className="add-container">

  <div className="add-card">

    <div className="add-header">

      <h1>✨ Add New Note</h1>

      <p>
        Capture your ideas, reminders and important thoughts beautifully.
      </p>

    </div>

    <form className="add-form" onSubmit={handleSubmit}>

      <div className="form-group">
        <label>📝 Note Title</label>

        <input
          type="text"
          placeholder="Enter your note title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label>📖 Description</label>

        <textarea
          placeholder="Write your note here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />
      </div>

      <button className="save-btn" type="submit">
        💾 Save Note
      </button>

      <div className="form-footer">
        🔒 Your notes are stored securely.
      </div>

    </form>

  </div>

</div>
  );
}

export default AddNote;