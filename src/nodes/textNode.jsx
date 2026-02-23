import React, { useState, useEffect, useRef } from 'react';
import { Handle, Position } from 'reactflow';
import BaseNode from './BaseNode';
import './TextNode.css';

const TextNode = ({ id, data, onDataChange = () => {} }) => {
  const [text, setText] = useState(data.text || '');
  const [variables, setVariables] = useState(data.variables || []);
  const [height, setHeight] = useState(80);
  const [width, setWidth] = useState(200);
  const textareaRef = useRef(null);

  // Extract variables from text (e.g., {{ variable }})
  useEffect(() => {
    const variableRegex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const matches = [...text.matchAll(variableRegex)];
    const extractedVars = [...new Set(matches.map(m => m[1]))];

    setVariables(extractedVars);
    onDataChange(id, { text, variables: extractedVars });
  }, [text, id, onDataChange]);

  // Auto-resize textarea based on content
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      const newHeight = Math.max(80, textarea.scrollHeight);
      setHeight(newHeight);

      // Adjust width based on content
      const lineLength = Math.max(
        ...text.split('\n').map(line => line.length)
      );
      const newWidth = Math.max(200, Math.min(lineLength * 8 + 40, 400));
      setWidth(newWidth);
    }
  }, [text]);

  const inputs = variables.map(varName => ({
    id: `var-${varName}`,
    label: varName,
  }));

  const outputs = [{ id: 'output', label: 'output' }];

  return (
    <BaseNode
      id={id}
      data={data}
      nodeType="text"
      title="Text"
      icon="📝"
      inputs={inputs}
      outputs={outputs}
      customStyle={{
        width: `${width}px`,
        minHeight: `${height}px`,
      }}
    >
      <div className="text-node__content">
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="text-node__textarea"
          placeholder="Enter text... Use {{ variable }} for variables"
          style={{
            width: '100%',
            height: height - 60,
            minHeight: 50,
          }}
        />
        {variables.length > 0 && (
          <div className="text-node__variables">
            <small>Variables: {variables.join(', ')}</small>
          </div>
        )}
      </div>
    </BaseNode>
  );
};

export default TextNode;