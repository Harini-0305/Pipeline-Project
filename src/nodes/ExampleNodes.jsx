import React, { useState } from 'react';
import BaseNode from './BaseNode';
import './ExampleNodes.css';

/**
 * DatabaseNode - Represents a database connection
 */
export const DatabaseNode = ({ id, data, onDataChange = () => {} }) => {
  const [dbName, setDbName] = useState(data.dbName || 'mydb');

  const inputs = [{ id: 'query-in', label: 'Query' }];
  const outputs = [{ id: 'data-out', label: 'Results' }];

  return (
    <BaseNode
      id={id}
      data={data}
      nodeType="database"
      title="Database"
      icon="🗄️"
      inputs={inputs}
      outputs={outputs}
    >
      <div className="example-node__content">
        <label className="example-node__label">
          Database:
          <input
            type="text"
            value={dbName}
            onChange={(e) => {
              setDbName(e.target.value);
              onDataChange(id, { dbName: e.target.value });
            }}
            className="example-node__input"
            placeholder="Database name"
          />
        </label>
      </div>
    </BaseNode>
  );
};

/**
 * ProcessorNode - Represents data processing/transformation
 */
export const ProcessorNode = ({ id, data, onDataChange = () => {} }) => {
  const [processType, setProcessType] = useState(data.processType || 'filter');

  const inputs = [{ id: 'data-in', label: 'Input' }];
  const outputs = [{ id: 'data-out', label: 'Output' }];

  return (
    <BaseNode
      id={id}
      data={data}
      nodeType="processor"
      title="Processor"
      icon="⚡"
      inputs={inputs}
      outputs={outputs}
    >
      <div className="example-node__content">
        <label className="example-node__label">
          Type:
          <select
            value={processType}
            onChange={(e) => {
              setProcessType(e.target.value);
              onDataChange(id, { processType: e.target.value });
            }}
            className="example-node__select"
          >
            <option value="filter">Filter</option>
            <option value="map">Map</option>
            <option value="reduce">Reduce</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};

/**
 * LogicNode - Represents conditional logic
 */
export const LogicNode = ({ id, data, onDataChange = () => {} }) => {
  const [operator, setOperator] = useState(data.operator || 'AND');

  const inputs = [
    { id: 'condition-1', label: 'Condition 1' },
    { id: 'condition-2', label: 'Condition 2' },
  ];
  const outputs = [
    { id: 'true-out', label: 'True' },
    { id: 'false-out', label: 'False' },
  ];

  return (
    <BaseNode
      id={id}
      data={data}
      nodeType="logic"
      title="Logic"
      icon="🔀"
      inputs={inputs}
      outputs={outputs}
    >
      <div className="example-node__content">
        <label className="example-node__label">
          Operator:
          <select
            value={operator}
            onChange={(e) => {
              setOperator(e.target.value);
              onDataChange(id, { operator: e.target.value });
            }}
            className="example-node__select"
          >
            <option value="AND">AND</option>
            <option value="OR">OR</option>
            <option value="XOR">XOR</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};

/**
 * APINode - Represents an API call
 */
export const APINode = ({ id, data, onDataChange = () => {} }) => {
  const [method, setMethod] = useState(data.method || 'GET');

  const inputs = [{ id: 'params', label: 'Params' }];
  const outputs = [{ id: 'response', label: 'Response' }];

  return (
    <BaseNode
      id={id}
      data={data}
      nodeType="processor"
      title="API Call"
      icon="🌐"
      inputs={inputs}
      outputs={outputs}
    >
      <div className="example-node__content">
        <label className="example-node__label">
          Method:
          <select
            value={method}
            onChange={(e) => {
              setMethod(e.target.value);
              onDataChange(id, { method: e.target.value });
            }}
            className="example-node__select"
          >
            <option value="GET">GET</option>
            <option value="POST">POST</option>
            <option value="PUT">PUT</option>
            <option value="DELETE">DELETE</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};

/**
 * AggregatorNode - Aggregates multiple inputs into one
 */
export const AggregatorNode = ({ id, data, onDataChange = () => {} }) => {
  const [aggregationType, setAggregationType] = useState(
    data.aggregationType || 'combine'
  );

  const inputs = [
    { id: 'input-1', label: 'Input 1' },
    { id: 'input-2', label: 'Input 2' },
    { id: 'input-3', label: 'Input 3' },
  ];
  const outputs = [{ id: 'aggregated', label: 'Aggregated' }];

  return (
    <BaseNode
      id={id}
      data={data}
      nodeType="custom"
      title="Aggregator"
      icon="📦"
      inputs={inputs}
      outputs={outputs}
    >
      <div className="example-node__content">
        <label className="example-node__label">
          Type:
          <select
            value={aggregationType}
            onChange={(e) => {
              setAggregationType(e.target.value);
              onDataChange(id, { aggregationType: e.target.value });
            }}
            className="example-node__select"
          >
            <option value="combine">Combine</option>
            <option value="merge">Merge</option>
            <option value="concat">Concatenate</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};

export default {
  DatabaseNode,
  ProcessorNode,
  LogicNode,
  APINode,
  AggregatorNode,
};