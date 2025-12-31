import React, { useCallback, useRef, useEffect, useState } from "react";
import ReactFlow, {
  Background,
  Controls,
  useNodesState,
  useEdgesState,
  addEdge,
  ReactFlowProvider,
} from "reactflow";
import "reactflow/dist/style.css";
import CustomNode from "./CustomNode";

const nodeTypes = {
  mindmapNode: CustomNode,
};

function MindmapComponent({
  nodes: initialNodes,
  edges: initialEdges,
  onNodeClick,
  onNodeHover,
  onNodeLeave,
  selectedNode,
  hoveredNode,
  fitView,
}) {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);
  const prevNodesCount = useRef(initialNodes.length);

  // upadting node and edges when change occurs
  useEffect(() => {
    const nodesChanged = initialNodes.length !== prevNodesCount.current;
    setNodes(initialNodes);
    setEdges(initialEdges);
    prevNodesCount.current = initialNodes.length;

    if (reactFlowInstance && initialNodes.length > 0 && nodesChanged) {
      setTimeout(() => {
        reactFlowInstance.fitView({
          padding: 0.2,
          duration: 500,
          minZoom: 0.1,
          maxZoom: 2,
        });
      }, 200);
    }
  }, [initialNodes, initialEdges, setNodes, setEdges, reactFlowInstance]);

  //initial view when reactfloe is initilized
  useEffect(() => {
    if (reactFlowInstance && initialNodes.length > 0) {
      setTimeout(() => {
        reactFlowInstance.fitView({
          padding: 0.2,
          duration: 500,
          minZoom: 0.1,
          maxZoom: 2,
        });
      }, 300);
    }
  }, [reactFlowInstance]);

  //change in view when new item are added
  useEffect(() => {
    if (fitView && reactFlowInstance) {
      setTimeout(() => {
        reactFlowInstance.fitView({
          padding: 0.2,
          duration: 500,
          minZoom: 0.1,
          maxZoom: 2,
        });
      }, 100);
    }
  }, [fitView, reactFlowInstance]);

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const onNodeClickHandler = useCallback(
    (event, node) => {
      onNodeClick(node.id);
    },
    [onNodeClick]
  );

  const onNodeMouseEnter = useCallback(
    (event, node) => {
      onNodeHover(node.id);
    },
    [onNodeHover]
  );

  const onNodeMouseLeave = useCallback(() => {
    onNodeLeave();
  }, [onNodeLeave]);

  // Active item highlighting
  const nodesWithHighlight = nodes.map((node) => {
    const isSelected = node.id === selectedNode;
    const isHovered = node.id === hoveredNode;
    return {
      ...node,
      style: {
        ...node.style,
        border: isSelected
          ? "2px solid #FF0000"
          : isHovered
          ? "3px solid #60a5fa"
          : node.style.border,
        boxShadow: isSelected || isHovered ? "0 0 10px #FF0000" : "none",
      },
    };
  });

  // Highlight edges connected to selected/hovered node
  const edgesWithHighlight = edges.map((edge) => {
    const isConnected =
      edge.source === selectedNode ||
      edge.target === selectedNode ||
      edge.source === hoveredNode ||
      edge.target === hoveredNode;
    return {
      ...edge,
      style: {
        ...edge.style,
        stroke: isConnected ? "#fbbf24" : edge.style.stroke,
        strokeWidth: isConnected ? 3 : edge.style.strokeWidth,
        animated: isConnected,
      },
    };
  });

  return (
    <div className="flex-1 bg-blue-900 relative" ref={reactFlowWrapper}>
      <ReactFlow
        nodes={nodesWithHighlight}
        edges={edgesWithHighlight}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClickHandler}
        onNodeMouseEnter={onNodeMouseEnter}
        onNodeMouseLeave={onNodeMouseLeave}
        nodeTypes={nodeTypes}
        attributionPosition="bottom-left"
        onInit={setReactFlowInstance}
        minZoom={0.1}
        maxZoom={2}
        defaultViewport={{ x: 0, y: 0, zoom: 1 }}
      >
        <Background color="#1e3a8a" gap={16} />
        <Controls />
      </ReactFlow>
    </div>
  );
}

export default function Mindmap(props) {
  return (
    <ReactFlowProvider>
      <MindmapComponent {...props} />
    </ReactFlowProvider>
  );
}
