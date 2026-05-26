import {
  FaHome,
  FaStar,
  FaTrash,
} from "react-icons/fa";

function Sidebar({
  activeTab,
  setActiveTab,
}) {
  return (
    <div className="w-full lg:w-64 bg-[#0B1120] text-white p-6">
      <h1 className="text-3xl font-bold mb-10">
        Notes Manager
      </h1>

      <nav className="space-y-4">
        <button
          onClick={() =>
            setActiveTab("all")
          }
          className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl transition ${
            activeTab === "all"
              ? "bg-blue-600"
              : "hover:bg-white/10"
          }`}
        >
          <FaHome />
          All Notes
        </button>

        <button
          onClick={() =>
            setActiveTab(
              "favorites"
            )
          }
          className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl transition ${
            activeTab ===
            "favorites"
              ? "bg-yellow-500 text-black"
              : "hover:bg-white/10"
          }`}
        >
          <FaStar />
          Favorites
        </button>

        <button
          onClick={() =>
            setActiveTab("trash")
          }
          className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl transition ${
            activeTab === "trash"
              ? "bg-red-500"
              : "hover:bg-white/10"
          }`}
        >
          <FaTrash />
          Trash
        </button>
      </nav>
    </div>
  );
}

export default Sidebar;