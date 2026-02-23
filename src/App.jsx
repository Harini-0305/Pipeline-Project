import React, { useCallback, useState } from 'react';
import ReactFlow, {
  addEdge,
  FitView,
  Background,
  Controls,
  MiniMap,
  Connection,
  useNodesState,
  useEdgesState,
} from 'reactflow';
import 'reactflow/dist/style.css';

import { InputNode } from './nodes/inputNode';
import { OutputNode } from './nodes/outputNode';
import { LLMNode as LlmNode } from './nodes/llmNode';
import TextNode from './nodes/textNode';
import {
  DatabaseNode,
  ProcessorNode,
  LogicNode,
  APINode,
  AggregatorNode,
} from './nodes/ExampleNodes';
import { submitPipeline } from './submit';

import './App.css';
import './index.css';

const nodeTypes = {
  input: InputNode,
  output: OutputNode,
  llm: LlmNode,
  text: TextNode,
  database: DatabaseNode,
  processor: ProcessorNode,
  logic: LogicNode,
  api: APINode,
  aggregator: AggregatorNode,
};

const initialNodes = [
  {
    id: '1',
    data: { label: 'Input Node' },
    position: { x: 250, y: 5 },
    type: 'input',
  },
  {
    id: '2',
    data: { label: 'LLM Node' },
    position: { x: 100, y: 150 },
    type: 'llm',
  },
  {
    id: '3',
    data: { label: 'Output Node' },
    position: { x: 250, y: 250 },
    type: 'output',
  },
];

const initialEdges = [
  { id: 'e1-2', source: '1', target: '2' },
  { id: 'e2-3', source: '2', target: '3' },
];

function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [isLoading, setIsLoading] = useState(false);

  const onConnect = useCallback(
    (connection) => setEdges((eds) => addEdge(connection, eds)),
    [setEdges]
  );

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      await submitPipeline(nodes, edges);
    } catch (error) {
      console.error('Submit failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddNode = (nodeType) => {
    const newNode = {
      id: `node-${Date.now()}`,
      data: { label: `${nodeType} Node` },
      position: {
        x: Math.random() * 500,
        y: Math.random() * 500,
      },
      type: nodeType,
    };
    setNodes((nds) => [...nds, newNode]);
  };

  const handleClear = () => {
    if (window.confirm('Clear all nodes and edges?')) {
      setNodes([]);
      setEdges([]);
    }
  };

  return (
    <div className="app">
      <div className="app__header">
        <h1 className="app__title">Pipeline Builder</h1>
        <div className="app__toolbar">
          <button
            className="app__btn app__btn--primary"
            onClick={handleSubmit}
            disabled={isLoading || nodes.length === 0}
          >
            {isLoading ? '⏳ Submitting...' : '📤 Submit Pipeline'}
          </button>
          <button className="app__btn app__btn--secondary" onClick={handleClear}>
            🗑️ Clear
          </button>
        </div>
      </div>

      <div className="app__sidebar">
        <h3 className="app__sidebar-title">Add Nodes</h3>
        <div className="app__node-buttons">
          {Object.keys(nodeTypes).map((nodeType) => (
            <button
              key={nodeType}
              className="app__node-btn"
              onClick={() => handleAddNode(nodeType)}
            >
              + {nodeType.charAt(0).toUpperCase() + nodeType.slice(1)}
            </button>
          ))}
        </div>
        <div className="app__info">
          <p>
            <strong>Nodes:</strong> {nodes.length}
          </p>
          <p>
            <strong>Edges:</strong> {edges.length}
          </p>
        </div>
      </div>

     <div className="app__canvas">
  <ReactFlow
    nodes={nodes}
    edges={edges}
    onNodesChange={onNodesChange}
    onEdgesChange={onEdgesChange}
    onConnect={onConnect}
    nodeTypes={nodeTypes}
    fitView
  >
    <Background color="#aaa" gap={16} />
    <Controls />
    <MiniMap 
  style={{
    backgroundColor: '#1a1f35',
    border: '3px solid #667eea',
    borderRadius: '8px',
  }}
  nodeColor="#667eea"
  nodeStrokeColor="#764ba2"
  nodeBorderRadius={8}
  width={window.innerWidth / 2 - 20}
  height={window.innerHeight / 2 - 20}
  pannable
  zoomable
/>
  </ReactFlow>
</div>
    </div>
  );
}

export default App;