import { useState } from "react";

function NoteForm({
  onAddNote,
  darkMode,
}) {
  const [input, setInput] =
    useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (input.trim() === "")
      return;

    onAddNote(input);

    setInput("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row gap-3 mb-6"
    >
      <input
        type="text"
        placeholder="Write your note..."
        value={input}
        onChange={(e) =>
          setInput(e.target.value)
        }
        className={`w-full flex-1 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-400 border ${
          darkMode
            ? "bg-[#0F172A] border-gray-700 text-white placeholder-gray-400"
            : "bg-white border-gray-300 text-black"
        }`}
      />

      <button
        type="submit"
        className="w-full sm:w-auto bg-blue-500 text-white px-5 py-3 rounded-lg hover:bg-blue-600 transition font-medium"
      >
        Add Note
      </button>
    </form>
  );
}

export default NoteForm;