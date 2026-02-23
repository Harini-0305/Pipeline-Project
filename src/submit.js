import axios from 'axios';

const BACKEND_URL = 'http://localhost:8000';

/**
 * Send pipeline data to backend for analysis
 * @param {Array} nodes - Array of node objects from ReactFlow
 * @param {Array} edges - Array of edge objects from ReactFlow
 */
export const submitPipeline = async (nodes, edges) => {
  try {
    const response = await axios.post(`${BACKEND_URL}/pipelines/parse`, {
      nodes,
      edges,
    });

    const { num_nodes, num_edges, is_dag } = response.data;

    // Display user-friendly alert
    const message = `
Pipeline Analysis:
━━━━━━━━━━━━━━━━━━━━━
📊 Nodes: ${num_nodes}
🔗 Edges: ${num_edges}
✓ Valid DAG: ${is_dag ? '✅ Yes' : '❌ No'}
━━━━━━━━━━━━━━━━━━━━━

${
      is_dag
        ? '✨ Your pipeline is valid!'
        : '⚠️ Warning: Pipeline contains cycles'
    }
    `;

    alert(message);
    return response.data;
  } catch (error) {
    console.error('Error submitting pipeline:', error);
    alert(
      `Error: ${error.response?.data?.detail || error.message || 'Failed to submit pipeline'}`
    );
    throw error;
  }
};

export default submitPipeline;