import React from "react";
import { Handle, Position } from "reactflow";

function CustomNode({ data }) {
  return (
    <div className="p-0">
      <Handle
        type="target"
        position={Position.Top}
        id="top"
        style={{ top: -5, background: "#555" }}
      />
      <Handle
        type="target"
        position={Position.Bottom}
        id="bottom"
        style={{ bottom: -5, background: "#555" }}
      />

      <div className="px-5 py-2.5 text-center whitespace-pre-line wrap-break-word">
        {data.label.split("\n").map((line, i) => (
          <div key={i}>{line}</div>
        ))}
      </div>

      <Handle
        type="source"
        position={Position.Top}
        id="top"
        style={{ top: -5, background: "#555" }}
      />
      <Handle
        type="source"
        position={Position.Bottom}
        id="bottom"
        style={{ bottom: -5, background: "#555" }}
      />
    </div>
  );
}

export default CustomNode;
