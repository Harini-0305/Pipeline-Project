from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any
from collections import defaultdict, deque

app = FastAPI()

# Enable CORS for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class Node(BaseModel):
    id: str
    data: Dict[str, Any] = {}
    position: Dict[str, float] = {}
    type: str = ""


class Edge(BaseModel):
    id: str
    source: str
    target: str


class PipelineData(BaseModel):
    nodes: List[Node]
    edges: List[Edge]


def is_dag(nodes: List[Node], edges: List[Edge]) -> bool:
    """
    Check if the graph formed by nodes and edges is a Directed Acyclic Graph (DAG)
    using topological sort with DFS (Kahn's algorithm variant)
    """
    if not nodes or not edges:
        return True

    # Build adjacency list and in-degree count
    node_ids = {node.id for node in nodes}
    adjacency = defaultdict(list)
    in_degree = defaultdict(int)

    # Initialize in-degree for all nodes
    for node_id in node_ids:
        if node_id not in in_degree:
            in_degree[node_id] = 0

    # Build graph
    for edge in edges:
        if edge.source in node_ids and edge.target in node_ids:
            adjacency[edge.source].append(edge.target)
            in_degree[edge.target] += 1

    # Kahn's Algorithm for topological sort
    queue = deque([node_id for node_id in node_ids if in_degree[node_id] == 0])
    sorted_count = 0

    while queue:
        node = queue.popleft()
        sorted_count += 1

        for neighbor in adjacency[node]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)

    # If we can sort all nodes, it's a DAG
    return sorted_count == len(node_ids)


@app.get("/health")
def health_check():
    """Health check endpoint"""
    return {"status": "ok", "message": "Backend is running"}


@app.post("/pipelines/parse")
def parse_pipeline(data: PipelineData):
    """
    Parse pipeline and return analysis:
    - Number of nodes
    - Number of edges
    - Whether the pipeline is a valid DAG (no cycles)
    """
    num_nodes = len(data.nodes)
    num_edges = len(data.edges)
    dag_valid = is_dag(data.nodes, data.edges)

    return {
        "num_nodes": num_nodes,
        "num_edges": num_edges,
        "is_dag": dag_valid,
    }


@app.get("/")
def root():
    """Root endpoint"""
    return {
        "message": "VectorShift Pipeline Backend",
        "endpoints": {
            "health": "/health",
            "parse": "/pipelines/parse",
        },
    }


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="0.0.0.0", port=8000)