import { useState, useRef, useCallback } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import { shallow } from 'zustand/shallow';
import { useStore } from '../../store/pipeline.store';
import { NODE_TYPES } from '../../nodes/registry';
import { DeletableEdge } from '../Edges/DeletableEdge';
import 'reactflow/dist/style.css';

const GRID_SIZE = 20;
const PRO_OPTIONS = { hideAttribution: true };
const CONNECTION_LINE_STYLE = { stroke: '#c89446', strokeWidth: 2 };
const EDGE_TYPES = {
  deletable: DeletableEdge,
};

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
  onReconnect: state.onReconnect,
  deleteEdge: state.deleteEdge,
});

export const PipelineCanvas = () => {
  const reactFlowWrapper = useRef(null);
  const edgeReconnectSuccessful = useRef(true);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);
  const {
    nodes,
    edges,
    getNodeID,
    addNode,
    onNodesChange,
    onEdgesChange,
    onConnect,
    onReconnect: storeOnReconnect,
    deleteEdge,
  } = useStore(selector, shallow);

  const onReconnectStart = useCallback(() => {
    edgeReconnectSuccessful.current = false;
  }, []);

  const onReconnect = useCallback(
    (oldEdge, newConnection) => {
      edgeReconnectSuccessful.current = true;
      storeOnReconnect(oldEdge, newConnection);
    },
    [storeOnReconnect]
  );

  const onReconnectEnd = useCallback(
    (_, edge) => {
      if (!edgeReconnectSuccessful.current) {
        deleteEdge(edge.id);
      }
      edgeReconnectSuccessful.current = true;
    },
    [deleteEdge]
  );

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
      if (!event?.dataTransfer?.getData('application/reactflow')) {
        return;
      }

      const { nodeType: type } = JSON.parse(event.dataTransfer.getData('application/reactflow'));
      if (!type) {
        return;
      }

      const position = reactFlowInstance.project({
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      });

      const nodeID = getNodeID(type);
      addNode({
        id: nodeID,
        type,
        position,
        data: { id: nodeID, nodeType: type },
      });
    },
    [reactFlowInstance, getNodeID, addNode]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  return (
    <div ref={reactFlowWrapper} className="flex-1 h-full relative bg-canvas">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onReconnectStart={onReconnectStart}
        onReconnect={onReconnect}
        onReconnectEnd={onReconnectEnd}
        reconnectable={true}
        reconnectRadius={25}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onInit={setReactFlowInstance}
        nodeTypes={NODE_TYPES}
        edgeTypes={EDGE_TYPES}
        proOptions={PRO_OPTIONS}
        snapGrid={[GRID_SIZE, GRID_SIZE]}
        connectionLineType="smoothstep"
        connectionLineStyle={CONNECTION_LINE_STYLE}
      >
        <Background color="#36312a" gap={GRID_SIZE} />
        <Controls className="!bg-node !border-border !shadow-node rounded-lg overflow-hidden [&>button]:!bg-node [&>button]:!border-border [&>button]:!fill-text-primary hover:[&>button]:!bg-node-header" />
        <MiniMap
          className="!bg-node !border-border !shadow-node rounded-lg overflow-hidden !hidden sm:!block"
          maskColor="rgba(200, 148, 70, 0.15)"
          nodeColor="#24211d"
        />
      </ReactFlow>
      {nodes.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none text-text-secondary text-xs sm:text-sm font-medium tracking-wide opacity-60 px-4 text-center">
          Tap or drag a node from the sidebar to get started
        </div>
      )}
    </div>
  );
};
