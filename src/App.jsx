import {
  useEffect,
  useState,
} from "react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import NoteForm from "./components/NoteForm";
import NoteCard from "./components/NoteCard";
import SummaryCard from "./components/SummaryCard";

function App() {
  const [notes, setNotes] = useState([]);
  const [darkMode, setDarkMode] =
    useState(false);

  const [searchTerm, setSearchTerm] =
    useState("");

  const [activeTab, setActiveTab] =
    useState("all");

  useEffect(() => {
    const savedNotes =
      localStorage.getItem("notes");

    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    }

    const savedTheme =
      localStorage.getItem("darkMode");

    if (savedTheme) {
      setDarkMode(
        JSON.parse(savedTheme)
      );
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "notes",
      JSON.stringify(notes)
    );
  }, [notes]);

  useEffect(() => {
    localStorage.setItem(
      "darkMode",
      JSON.stringify(darkMode)
    );
  }, [darkMode]);

  function addNote(text) {
    const newNote = {
      id: Date.now(),
      text,
      favorite: false,
      deleted: false,
    };

    setNotes((prev) => [
      newNote,
      ...prev,
    ]);
  }

  function deleteNote(id) {
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === id
          ? {
              ...note,
              deleted: true,
            }
          : note
      )
    );
  }

  function editNote(id, updatedText) {
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === id
          ? {
              ...note,
              text: updatedText,
            }
          : note
      )
    );
  }

  function toggleFavorite(id) {
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === id
          ? {
              ...note,
              favorite: !note.favorite,
            }
          : note
      )
    );
  }

  const filteredNotes = notes.filter(
    (note) => {
      const matchesSearch =
        note.text
          .toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          );

      if (activeTab === "favorites") {
        return (
          note.favorite &&
          !note.deleted &&
          matchesSearch
        );
      }

      if (activeTab === "trash") {
        return (
          note.deleted &&
          matchesSearch
        );
      }

      return (
        !note.deleted &&
        matchesSearch
      );
    }
  );

  const totalNotes = notes.filter(
    (note) => !note.deleted
  ).length;

  const favoriteNotes = notes.filter(
    (note) =>
      note.favorite && !note.deleted
  ).length;

  const trashNotes = notes.filter(
    (note) => note.deleted
  ).length;

  return (
    <div
      className={`flex flex-col lg:flex-row min-h-screen transition-colors duration-300 ${
        darkMode
          ? "bg-[#0F172A] text-white"
          : "bg-gray-100 text-black"
      }`}
    >
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <main className="flex-1 p-4 lg:p-8">
        <Header
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2">
            <div
              className={`p-6 rounded-2xl shadow-sm transition ${
                darkMode
                  ? "bg-[#1E293B]"
                  : "bg-white"
              }`}
            >
              <h3 className="text-2xl font-bold mb-4">
                Create New Note
              </h3>

              <NoteForm
                onAddNote={addNote}
                darkMode={darkMode}
              />
            </div>

            <div className="mt-8">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-2xl font-bold">
                  {activeTab === "all" &&
                    "All Notes"}

                  {activeTab ===
                    "favorites" &&
                    "Favorite Notes"}

                  {activeTab === "trash" &&
                    "Trash Notes"}
                </h3>

                <p className="text-sm text-gray-500">
                  {
                    filteredNotes.length
                  }{" "}
                  notes found
                </p>
              </div>

              <div className="space-y-5">
                {filteredNotes.map(
                  (note) => (
                    <NoteCard
                      key={note.id}
                      note={note}
                      onDelete={
                        deleteNote
                      }
                      onEdit={editNote}
                      darkMode={
                        darkMode
                      }
                      onToggleFavorite={
                        toggleFavorite
                      }
                    />
                  )
                )}
              </div>

              {filteredNotes.length ===
                0 && (
                <div
                  className={`p-10 rounded-2xl text-center mt-5 ${
                    darkMode
                      ? "bg-[#1E293B] text-gray-300"
                      : "bg-white text-gray-500"
                  }`}
                >
                  No matching notes
                  found.
                </div>
              )}
            </div>
          </div>

          <div className="space-y-5">
            <SummaryCard
              title="Total Notes"
              value={totalNotes}
              color="bg-blue-50"
              darkMode={darkMode}
            />

            <SummaryCard
              title="Favorites"
              value={favoriteNotes}
              color="bg-yellow-50"
              darkMode={darkMode}
            />

            <SummaryCard
              title="Trash"
              value={trashNotes}
              color="bg-red-50"
              darkMode={darkMode}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;