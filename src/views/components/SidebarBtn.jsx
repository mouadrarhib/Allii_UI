import React from "react";
const SidebarBtn = ({ icon, label, active, onClick, expanded }) => {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm ${active ? "bg-blue-600 text-white" : "hover:bg-gray-50 text-gray-700"}`}
    >
      <span className="h-4 w-4">{icon}</span>
      {expanded && <span>{label}</span>}
    </button>
  );
};
export default SidebarBtn;
