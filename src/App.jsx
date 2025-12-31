import React, { useState, useEffect } from "react";
import Mindmap from "./components/Mindmap";
import Sidebar from "./components/Sidebar";
import ControlBar from "./components/ControlBar";
import EditModal from "./components/EditModal";
import {
  processMindmapData,
  getNodeById,
  updateNodeInData,
} from "./utils/dataProcessor";
import mindmapData from "../data/data-format.json";

function App() {
  const [data, setData] = useState(mindmapData);
  const [selectedNode, setSelectedNode] = useState(null);
  const [hoveredNode, setHoveredNode] = useState(null);
  const [expandedNodes, setExpandedNodes] = useState(new Set(["root"]));
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);
  const [editingNode, setEditingNode] = useState(null);
  const [viewFit, setViewFit] = useState(false);

  //for generating nodes and edges
  useEffect(() => {
    const { nodes: processedNodes, edges: processedEdges } = processMindmapData(
      data,
      expandedNodes
    );
    setNodes(processedNodes);
    setEdges(processedEdges);
  }, [data, expandedNodes]);

  const handleNodeClick = (nodeId) => {
    const newExpanded = new Set(expandedNodes);
    if (newExpanded.has(nodeId)) {
      newExpanded.delete(nodeId);
    } else {
      newExpanded.add(nodeId);
    }
    setExpandedNodes(newExpanded);
    setSelectedNode(nodeId);
  };

  const handleNodeHover = (nodeId) => {
    setHoveredNode(nodeId);
  };

  const handleNodeLeave = () => {
    setHoveredNode(null);
  };

  const handleExpandAll = () => {
    const allNodeIds = new Set();
    const collectIds = (node) => {
      allNodeIds.add(node.id);
      if (node.children) {
        node.children.forEach(collectIds);
      }
    };
    collectIds(data.root);
    setExpandedNodes(allNodeIds);
  };

  const handleCollapseAll = () => {
    setExpandedNodes(new Set());
    setSelectedNode(null);
    setHoveredNode(null);
    setViewFit(true);
    setTimeout(() => setViewFit(false), 100);
  };

  const handleFitView = () => {
    setViewFit(true);
    setTimeout(() => setViewFit(false), 100);
  };

  const handleEdit = (nodeId) => {
    setEditingNode(nodeId);
  };

  const handleSaveEdit = (nodeId, updates) => {
    const updatedData = updateNodeInData(data, nodeId, updates);
    setData(updatedData);
    setEditingNode(null);
  };

  const handleAddNode = () => {
    //for adding a new node to the root
    const newNodeId = `new-node-${Date.now()}`;
    const updatedData = {
      ...data,
      root: {
        ...data.root,
        children: [
          ...(data.root.children || []),
          {
            id: newNodeId,
            label: "New Node",
            summary: "Click edit to add details",
            children: [],
          },
        ],
      },
    };
    setData(updatedData);
    setExpandedNodes(new Set([...expandedNodes, "root", newNodeId]));
  };

  const selectedNodeData = selectedNode
    ? getNodeById(data, selectedNode)
    : null;
  const hoveredNodeData = hoveredNode ? getNodeById(data, hoveredNode) : null;

  return (
    <div className="w-full h-screen flex flex-col bg-stone-800">
      <ControlBar
        onExpandAll={handleExpandAll}
        onCollapseAll={handleCollapseAll}
        onFitView={handleFitView}
        onAddNode={handleAddNode}
        onDownload={() => {
          const dataStr = JSON.stringify(data, null, 2);
          const dataBlob = new Blob([dataStr], { type: "application/json" });
          const url = URL.createObjectURL(dataBlob);
          const link = document.createElement("a");
          link.href = url;
          link.download = "data-format.json";
          link.click();
        }}
      />
      <div className="flex flex-1 overflow-hidden">
        <Mindmap
          nodes={nodes}
          edges={edges}
          onNodeClick={handleNodeClick}
          onNodeHover={handleNodeHover}
          onNodeLeave={handleNodeLeave}
          selectedNode={selectedNode}
          hoveredNode={hoveredNode}
          fitView={viewFit}
        />
        <Sidebar
          selectedNode={selectedNodeData}
          hoveredNode={hoveredNodeData}
          onEdit={handleEdit}
        />
      </div>
      {editingNode && (
        <EditModal
          node={getNodeById(data, editingNode)}
          onSave={(updates) => handleSaveEdit(editingNode, updates)}
          onClose={() => setEditingNode(null)}
        />
      )}
    </div>
  );
}

export default App;
