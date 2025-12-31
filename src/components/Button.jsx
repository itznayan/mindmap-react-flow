import React from "react";

const colorMap = {
  teal: "bg-teal-700 hover:bg-teal-600 text-slate-100",
  purple: "bg-purple-700 hover:bg-purple-600 text-slate-100",
  green: "bg-green-700 hover:bg-green-600 text-slate-100",
};

const Button = ({ label, title, onClick, color = "teal" }) => (
  <button
    onClick={onClick}
    title={title}
    className={`
      px-4 py-2 rounded-md cursor-pointer text-sm font-medium
      transition-all duration-200 flex items-center gap-1.5
      text-white hover:scale-110 hover:shadow-lg
      ${colorMap[color] || colorMap.teal}
    `}
  >
    {label}
  </button>
);

export default Button;
