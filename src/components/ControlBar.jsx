import React from "react";
import Button from "./Button";

function ControlBar({
  onExpandAll,
  onCollapseAll,
  onFitView,
  onAddNode,
  onDownload,
}) {
  const actions = [
    {
      label: "📁 Expand All",
      title: "Expand All",
      onClick: onExpandAll,
      color: "purple",
    },
    { label: "📁 Collapse All", title: "Collapse All", onClick: onCollapseAll },
    { label: "⬇️ Drill Down", title: "Drill Down" },
    { label: "⬆️ Drill Up", title: "Drill Up" },
    { label: "🎯 Fit View", title: "Fit View", onClick: onFitView },
    { label: "➕ Add Node", title: "Add Node", onClick: onAddNode },
    {
      label: "📄 Full Documentation",
      title: "Full Documentation",
      color: "green",
    },
  ];

  return (
    <div className="flex justify-between items-start px-5 py-2.5 bg-stone-900 border-b border-stone-700 z-10">
      <div className="flex gap-2.5 flex-wrap">
        {actions.map((action, i) => (
          <Button key={i} {...action} />
        ))}
      </div>

      <Button
        label="⬇️ Download"
        title="Download"
        onClick={onDownload}
        color="purple"
      />
    </div>
  );
}

export default ControlBar;
