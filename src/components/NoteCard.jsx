import { useState } from "react";

import {
  FaStar,
  FaRegStar,
} from "react-icons/fa";

function NoteCard({
  note,
  onDelete,
  onEdit,
  darkMode,
  onToggleFavorite,
}) {
  const [isEditing, setIsEditing] =
    useState(false);

  const [editedText, setEditedText] =
    useState(note.text);

  function handleSave() {
    if (editedText.trim() === "")
      return;

    onEdit(note.id, editedText);

    setIsEditing(false);
  }

  return (
    <div
      className={`rounded-2xl p-5 shadow-sm border transition ${
        darkMode
          ? "bg-[#1E293B] border-gray-700"
          : "bg-white border-gray-100"
      }`}
    >
      {isEditing ? (
        <textarea
          value={editedText}
          onChange={(e) =>
            setEditedText(
              e.target.value
            )
          }
          className={`w-full rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-400 border ${
            darkMode
              ? "bg-[#0F172A] border-gray-700 text-white"
              : "bg-white border-gray-300 text-black"
          }`}
          rows="4"
        />
      ) : (
        <p
          className={`${
            darkMode
              ? "text-gray-200"
              : "text-gray-800"
          }`}
        >
          {note.text}
        </p>
      )}

      <div className="flex flex-wrap gap-3 mt-5">
        <button
          onClick={() =>
            onToggleFavorite(note.id)
          }
          className="bg-yellow-400 text-black px-4 py-2 rounded-lg hover:bg-yellow-500 transition"
        >
          {note.favorite ? (
            <FaStar />
          ) : (
            <FaRegStar />
          )}
        </button>

        {isEditing ? (
          <button
            onClick={handleSave}
            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() =>
              setIsEditing(true)
            }
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Edit
          </button>
        )}

        <button
          onClick={() =>
            onDelete(note.id)
          }
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default NoteCard;