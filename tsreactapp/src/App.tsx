import React, { useState, useEffect } from "react";
import { createNote, getNotes } from "./components/noteService";
//import { Part } from "./components/Part";

const courseName = "Half Stack application development";
interface Note {
  id: string,
  content: string
}

function App() {

  const [notes, setNotes] = useState<Note[]>([
    { id: "1", content: "Hello" },
    { id: "2", content: "World" }
  ]);
  const [newNote, setNewNote] = useState("");
  const submitNote = (e: React.SyntheticEvent) => {
    e.preventDefault();
    const noteToAdd: Note = {
      id: (notes.length + 1).toString(),
      content: newNote
    }

    createNote(noteToAdd).then(_data => {
      setNotes(notes.concat(noteToAdd));
    })
    setNewNote("");

  }
    useEffect(() => {
      getNotes().then(data => setNotes(data));
    }, []);


    return (
      <div>
        <form onSubmit={submitNote}>
          <input
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
          />
          <button>add</button>
        </form>
        <ul>
          {notes.map(note => <li key={note.id}>{note.content}</li>)}
        </ul>
      </div>
    )
  }


export default App
