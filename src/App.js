import React, { useState } from "react";
import "./App.css";

function App() {
  // Graph as adjacency list (hexagonal cycle)
  const graph = {
    A: ["B", "F"],
    B: ["A", "C"],
    C: ["B", "D"],
    D: ["C", "E"],
    E: ["D", "F"],
    F: ["E", "A"],
  };

  const nodes = Object.keys(graph);

  // Generate perfect hexagon positions
  const radius = 200; // size of hexagon
  const centerX = 300;
  const centerY = 300;

  const positions = {};
  nodes.forEach((node, i) => {
    const angle = (2 * Math.PI * i) / nodes.length - Math.PI / 2; // start at top
    positions[node] = {
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle),
    };
  });

  const [visited, setVisited] = useState([]);
  const [visitedEdges, setVisitedEdges] = useState([]);
  const [isRunning, setIsRunning] = useState(false);

  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const bfs = async (start) => {
    setVisited([]);
    setVisitedEdges([]);
    setIsRunning(true);
    let queue = [start];
    let seen = new Set([start]);

    while (queue.length) {
      let node = queue.shift();
      setVisited((prev) => [...prev, node]);
      await delay(800);

      for (let neighbor of graph[node]) {
        if (!seen.has(neighbor)) {
          seen.add(neighbor);
          setVisitedEdges((prev) => [...prev, [node, neighbor]]);
          queue.push(neighbor);
        }
      }
    }
    setIsRunning(false);
  };

  const dfs = async (start) => {
    setVisited([]);
    setVisitedEdges([]);
    setIsRunning(true);
    let stack = [start];
    let seen = new Set([start]);

    while (stack.length) {
      let node = stack.pop();
      setVisited((prev) => [...prev, node]);
      await delay(800);

      for (let neighbor of graph[node]) {
        if (!seen.has(neighbor)) {
          seen.add(neighbor);
          setVisitedEdges((prev) => [...prev, [node, neighbor]]);
          stack.push(neighbor);
        }
      }
    }
    setIsRunning(false);
  };

  const isEdgeVisited = (u, v) => {
    return visitedEdges.some(
      (e) => (e[0] === u && e[1] === v) || (e[0] === v && e[1] === u)
    );
  };

  return (
    <div className="app">
      <h1>Hexagonal Graph Traversal Visualizer</h1>
      <div className="buttons">
        {nodes.map((node) => (
          <button key={node} disabled={isRunning} onClick={() => bfs(node)}>
            BFS from {node}
          </button>
        ))}
        {nodes.map((node) => (
          <button key={node + "-dfs"} disabled={isRunning} onClick={() => dfs(node)}>
            DFS from {node}
          </button>
        ))}
      </div>

      <div className="graph-area">
        <svg className="edges" width="600" height="600">
          {nodes.map((node) =>
            graph[node].map((neighbor) =>
              nodes.indexOf(neighbor) > nodes.indexOf(node) ? (
                <line
                  key={node + neighbor}
                  x1={positions[node].x}
                  y1={positions[node].y}
                  x2={positions[neighbor].x}
                  y2={positions[neighbor].y}
                  stroke={isEdgeVisited(node, neighbor) ? "#ffeb3b" : "#ccc"}
                  strokeWidth="3"
                />
              ) : null
            )
          )}
        </svg>

        {nodes.map((node) => (
          <div
            key={node}
            className={`node ${visited.includes(node) ? "visited" : ""}`}
            style={{
              left: positions[node].x - 35,
              top: positions[node].y - 35,
            }}
          >
            {node}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
