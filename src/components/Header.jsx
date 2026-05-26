import {
  FaBell,
  FaMoon,
  FaSun,
} from "react-icons/fa";

function Header({
  darkMode,
  setDarkMode,
  searchTerm,
  setSearchTerm,
}) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
      <div>
        <h2 className="text-4xl font-bold">
          Good Afternoon, Developer 👋
        </h2>

        <p className="text-gray-500 mt-2">
          Here's what's happening
          with your notes today.
        </p>
      </div>

      <div className="flex items-center gap-4">
        <input
          type="text"
          placeholder="Search notes..."
          value={searchTerm}
          onChange={(e) =>
            setSearchTerm(
              e.target.value
            )
          }
          className={`rounded-xl px-4 py-3 w-full lg:w-72 outline-none focus:ring-2 focus:ring-blue-400 border ${
            darkMode
              ? "bg-[#1E293B] border-gray-700 text-white placeholder-gray-400"
              : "bg-white border-gray-300 text-black"
          }`}
        />

        <button
          onClick={() =>
            setDarkMode(!darkMode)
          }
          className={`shadow p-4 rounded-xl transition ${
            darkMode
              ? "bg-[#1E293B] text-white"
              : "bg-white text-black"
          }`}
        >
          {darkMode ? (
            <FaSun />
          ) : (
            <FaMoon />
          )}
        </button>

        <button
          className={`shadow p-4 rounded-xl transition ${
            darkMode
              ? "bg-[#1E293B] text-white"
              : "bg-white text-black"
          }`}
        >
          <FaBell />
        </button>

        <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
          D
        </div>
      </div>
    </div>
  );
}

export default Header;