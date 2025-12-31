import React, { useState, useEffect } from "react";

function EditModal({ node, onSave, onClose }) {
  const [label, setLabel] = useState("");
  const [summary, setSummary] = useState("");

  useEffect(() => {
    if (node) {
      setLabel(node.label || "");
      setSummary(node.summary || "");
    }
  }, [node]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      label,
      summary,
    });
  };

  if (!node) return null;

  return (
    <div
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-[1000]"
      onClick={onClose}
    >
      <div
        className="modal-content bg-stone-800 rounded-lg p-6 w-[90%] max-w-[600px] max-h-[80vh] overflow-y-auto border border-stone-700"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-slate-100 text-xl">Edit Node: {node.id}</h2>
          <button
            className="bg-transparent border-none text-slate-400 text-2xl cursor-pointer p-0 w-8 h-8 flex items-center justify-center rounded transition-all duration-200 hover:bg-slate-700 hover:text-slate-100"
            onClick={onClose}
          >
            ✕
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="mb-5">
            <label
              htmlFor="label"
              className="block text-slate-300 text-sm font-medium mb-2"
            >
              Label:
            </label>
            <input
              id="label"
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              className="w-full px-3 py-2.5 bg-stone-900 border border-slate-700 rounded-md text-slate-100 text-sm font-inherit focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              required
            />
          </div>
          <div className="mb-5">
            <label
              htmlFor="summary"
              className="block text-slate-300 text-sm font-medium mb-2"
            >
              Summary:
            </label>
            <textarea
              id="summary"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              rows="5"
              className="w-full px-3 py-2.5 bg-stone-900 border border-slate-700 rounded-md text-slate-100 text-sm font-inherit resize-y focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              required
            />
          </div>
          <div className="flex gap-3 justify-end mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 border-none rounded-md cursor-pointer text-sm font-medium transition-all duration-200 bg-stone-600 text-slate-300 hover:bg-slate-600"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 border-none rounded-md cursor-pointer text-sm font-medium transition-all duration-200 bg-blue-900 text-white hover:bg-blue-600"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditModal;
