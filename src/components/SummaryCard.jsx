function SummaryCard({
  title,
  value,
  color,
  darkMode,
}) {
  return (
    <div
      className={`p-5 rounded-2xl shadow-sm transition ${
        darkMode
          ? "bg-[#1E293B] text-white"
          : `${color} text-black`
      }`}
    >
      <h3
        className={`text-sm ${
          darkMode
            ? "text-gray-300"
            : "text-gray-600"
        }`}
      >
        {title}
      </h3>

      <p className="text-4xl font-bold mt-3">
        {value}
      </p>
    </div>
  );
}

export default SummaryCard;