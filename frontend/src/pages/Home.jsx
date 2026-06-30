import { useEffect, useState } from "react";
import axios from "axios";

import Hero from "../components/Hero";
import Dashboard from "../components/Dashboard";
import NoteCard from "../components/NoteCard";

import "../styles/notecard.css";


function Home() {

  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");


  useEffect(() => {
    fetchNotes();
  }, []);



  const fetchNotes = async () => {

    try {

      const res = await axios.get(
        "http://https://notesapps-qv2v.onrender.com/notes"
      );

      setNotes(res.data);

    } catch (err) {

      console.log(err);

    }

  };



  const filteredNotes = notes.filter(

    (note) =>

      note.title
        .toLowerCase()
        .includes(search.toLowerCase())

      ||

      note.content
        .toLowerCase()
        .includes(search.toLowerCase())

  );



  return (

    <div className="container">


      {/* Hero Section */}

      <Hero />



      {/* Dashboard Section */}

      <Dashboard notes={notes} />



      {/* Search Section */}

      <div className="search-section">


        <input

          type="text"

          className="search"

          placeholder="🔍 Search notes by title or description..."

          value={search}

          onChange={(e) => setSearch(e.target.value)}

        />



        <button className="filter-btn">

          Search

        </button>


      </div>





      {/* Notes Section */}

      <div className="notes-grid">


        {filteredNotes.length === 0 ? (


          <h2 className="empty-notes">

            No Notes Found

          </h2>


        ) : (


          filteredNotes.map((note, index) => (


            <NoteCard

              key={note.id}

              note={note}

              refreshNotes={fetchNotes}

              colorIndex={index}

            />


          ))


        )}


      </div>



    </div>

  );

}


export default Home;