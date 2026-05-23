import React, {
  useState,
  useEffect,
} from "react";
import ReactFlow, { 
  Background,
   Controls,
    MiniMap,
    useReactFlow, 
  } from "reactflow";

import "reactflow/dist/style.css";

import treeData from "./data/treedata";
import { layoutTree } from "./components/layoutTree";
function AutoZoom({ search, nodes }) {
  const { setCenter } = useReactFlow();

  useEffect(() => {
    if (!search) return;

    const foundNode = nodes.find((node) =>
      node.data.label
        .toLowerCase()
        .includes(search.toLowerCase())
    );

    if (foundNode) {
      setCenter(
        foundNode.position.x,
        foundNode.position.y,
        {
          zoom: 1.5,
          duration: 800,
        }
      );
    }
  }, [search, nodes, setCenter]);

  return null;
}

function App() {
  const [search, setSearch] = useState("");
  const [tree, setTree] = useState(treeData);

  const { nodes, edges } = layoutTree(tree);

  const styledNodes = nodes.map((n) => ({
    ...n,
    style: {
      background:
        n.data.label
          .toLowerCase()
          .includes(search.toLowerCase()) &&
        search !== ""
          ? "#ffe082"
          : "#ffffff",
    },
  }));

  function toggleNodeById(nodeId, currentNode) {
    if (currentNode.id === nodeId) {
      currentNode.collapsed = !currentNode.collapsed;
    }

    currentNode.children?.forEach((child) =>
      toggleNodeById(nodeId, child)
    );
  }

  function handleToggle(nodeId) {
    const copy = JSON.parse(JSON.stringify(tree));
    toggleNodeById(nodeId, copy);
    setTree(copy);
  }

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        position: "relative",
      }}
    >
      <input
  type="text"
  placeholder="Search node..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  style={{
    position: "absolute",
    zIndex: 10,
    top: 20,
    left: 160,
    padding: "10px",
    width: "220px",
    borderRadius: "8px",
    border: "1px solid #ccc",
  }}
/>
      <ReactFlow
        nodes={styledNodes}
        edges={edges}
        fitView
        onNodeClick={(evt, node) => handleToggle(node.id)}
      >
        <Background />
        <Controls />
        <MiniMap />
      </ReactFlow>
    </div>
  );
}

export default App;