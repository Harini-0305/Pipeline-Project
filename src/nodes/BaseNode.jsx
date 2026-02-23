import React from 'react';
import { Handle, Position } from 'reactflow';
import './BaseNode.css';

/**
 * BaseNode - A reusable abstraction for all node types
 * This component reduces code duplication and makes creating new nodes easier
 */
const BaseNode = ({
  id,
  data,
  nodeType = 'default',
  title = 'Node',
  icon = '⚙️',
  inputs = [],
  outputs = [],
  children = null,
  customStyle = {},
  onDataChange = () => {},
}) => {
  return (
    <div className={`base-node base-node--${nodeType}`} style={customStyle}>
      {/* Node Header */}
      <div className="base-node__header">
        <span className="base-node__icon">{icon}</span>
        <span className="base-node__title">{title}</span>
      </div>

      {/* Node Content */}
      <div className="base-node__content">
        {children}
      </div>

      {/* Input Handles */}
      <div className="base-node__handles base-node__handles--input">
        {inputs.map((input, idx) => (
          <div key={`input-${idx}`} className="base-node__handle-wrapper">
            <Handle
              type="target"
              position={Position.Left}
              id={input.id || `input-${idx}`}
              className="base-node__handle"
            />
            <span className="base-node__handle-label">{input.label}</span>
          </div>
        ))}
      </div>

      {/* Output Handles */}
      <div className="base-node__handles base-node__handles--output">
        {outputs.map((output, idx) => (
          <div key={`output-${idx}`} className="base-node__handle-wrapper">
            <span className="base-node__handle-label">{output.label}</span>
            <Handle
              type="source"
              position={Position.Right}
              id={output.id || `output-${idx}`}
              className="base-node__handle"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default BaseNode;