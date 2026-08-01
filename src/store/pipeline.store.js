import { create } from 'zustand';
import { addEdge, applyNodeChanges, applyEdgeChanges, updateEdge, MarkerType } from 'reactflow';
import { ACCENT_COLOR } from '../constants/theme';

export const useStore = create((set, get) => ({
  nodes: [],
  edges: [],
  nodeIDs: {},
  isSidebarOpen: false,
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  closeSidebar: () => set({ isSidebarOpen: false }),
  getNodeID: (type) => {
    const newIDs = { ...get().nodeIDs };
    newIDs[type] = (newIDs[type] || 0) + 1;
    set({ nodeIDs: newIDs });
    return `${type}-${newIDs[type]}`;
  },
  addNode: (node) => {
    set({ nodes: [...get().nodes, node] });
  },
  addNodeAtCenter: (type) => {
    const nodeID = get().getNodeID(type);
    const existingCount = get().nodes.length;
    const offset = (existingCount % 5) * 20;
    const newNode = {
      id: nodeID,
      type,
      position: { x: 150 + offset, y: 150 + offset },
      data: { id: nodeID, nodeType: type },
    };
    set({ nodes: [...get().nodes, newNode] });
  },
  deleteNode: (nodeId) => {
    set({
      nodes: get().nodes.filter((node) => node.id !== nodeId),
      edges: get().edges.filter((edge) => edge.source !== nodeId && edge.target !== nodeId),
    });
  },
  deleteEdge: (edgeId) => {
    set({
      edges: get().edges.filter((edge) => edge.id !== edgeId),
    });
  },
  onNodesChange: (changes) => {
    set({ nodes: applyNodeChanges(changes, get().nodes) });
  },
  onEdgesChange: (changes) => {
    set({ edges: applyEdgeChanges(changes, get().edges) });
  },
  onConnect: (connection) => {
    set({
      edges: addEdge(
        {
          ...connection,
          type: 'deletable',
          animated: true,
          reconnectable: true,
          style: { stroke: ACCENT_COLOR },
          markerEnd: { type: MarkerType.Arrow, height: 20, width: 20, color: ACCENT_COLOR },
        },
        get().edges
      ),
    });
  },
  onReconnect: (oldEdge, newConnection) => {
    set({
      edges: updateEdge(oldEdge, newConnection, get().edges),
    });
  },
  updateNodeField: (nodeId, fieldName, fieldValue) => {
    set({
      nodes: get().nodes.map((node) =>
        node.id === nodeId ? { ...node, data: { ...node.data, [fieldName]: fieldValue } } : node
      ),
    });
  },
}));
