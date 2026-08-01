import React from 'react';
import { BaseEdge, EdgeLabelRenderer, getSmoothStepPath } from 'reactflow';
import { X } from 'lucide-react';
import { useStore } from '../../store/pipeline.store';

export const DeletableEdge = ({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd,
  selected,
  reconnectable,
}) => {
  const [edgePath, labelX, labelY] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  const deleteEdge = useStore((state) => state.deleteEdge);

  const onEdgeClick = (evt) => {
    evt.stopPropagation();
    deleteEdge(id);
  };

  return (
    <>
      <BaseEdge path={edgePath} markerEnd={markerEnd} style={style} reconnectable={reconnectable} />
      <EdgeLabelRenderer>
        {/* pointerEvents: 'none' on the wrapper so reconnect drags pass through;
            only the button itself catches pointer events via pointerEvents: 'auto' */}
        <div
          style={{
            position: 'absolute',
            transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
            fontSize: 12,
            pointerEvents: 'none',
          }}
          className="nodrag nopan group"
        >
          <button
            type="button"
            style={{ pointerEvents: 'auto' }}
            className={`w-5 h-5 flex items-center justify-center rounded-full bg-node border border-border text-text-secondary hover:text-red-400 hover:border-red-500/50 hover:bg-node-header shadow-md transition-all duration-150 ${
              selected ? 'opacity-100 scale-110 border-accent text-text-primary' : 'opacity-0 group-hover:opacity-100'
            }`}
            onClick={onEdgeClick}
            title="Delete Edge"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      </EdgeLabelRenderer>
    </>
  );
};
