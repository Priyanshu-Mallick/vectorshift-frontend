import { Handle, Position } from 'reactflow';
import { X } from 'lucide-react';
import { DEFAULT_NODE_WIDTH } from '../../constants/nodes.constants';
import { useStore } from '../../store/pipeline.store';

const distributeHandles = (handles) =>
  handles.map((handle, index) => ({
    ...handle,
    topPercent: handle.position ?? ((index + 1) / (handles.length + 1)) * 100,
  }));

const HandleColumn = ({ id, handles, type, position }) => {
  const isLeft = position === Position.Left;
  return distributeHandles(handles).map((handle) => {
    const label = handle.label ?? handle.id;
    const topStyle = `calc(41px + (100% - 41px) * ${handle.topPercent / 100})`;

    return (
      <div key={handle.id}>
        <Handle
          type={type}
          position={position}
          id={`${id}-${handle.id}`}
          data-label={label}
          className="base-node-handle"
          style={{ top: topStyle }}
        />
        {label && (
          <span
            className={`absolute z-20 text-[10.5px] font-medium tracking-tight text-accent bg-node-header border border-border px-1.5 py-0.5 rounded shadow-md whitespace-nowrap pointer-events-none select-none -translate-y-1/2 ${
              isLeft ? 'right-full mr-2.5 text-right' : 'left-full ml-2.5 text-left'
            }`}
            style={{ top: topStyle }}
          >
            {label}
          </span>
        )}
      </div>
    );
  });
};

export const BaseNode = ({
  id,
  title,
  icon: Icon,
  children,
  inputs = [],
  outputs = [],
  width = DEFAULT_NODE_WIDTH,
  height,
  className = '',
  selected = false,
}) => {
  const deleteNode = useStore((state) => state.deleteNode);

  const handleDelete = (e) => {
    e.stopPropagation();
    deleteNode(id);
  };

  return (
    <div
      className={`group/node min-h-[80px] bg-node border border-border rounded-node shadow-node text-text-primary transition-all duration-150 hover:border-accent hover:-translate-y-[1px] ${
        selected ? 'border-accent shadow-node-selected' : ''
      } ${className}`}
      style={{ width, height }}
    >
      <HandleColumn id={id} handles={inputs} type="target" position={Position.Left} />
      <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-node-header border-b border-border rounded-t-node">
        <div className="flex items-center gap-2 min-w-0">
          {Icon ? (
            <Icon className="shrink-0 text-accent" size={14} strokeWidth={2} />
          ) : (
            <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
          )}
          <span className="text-[13.5px] font-semibold tracking-tight text-text-primary truncate">
            {title}
          </span>
        </div>
        <button
          onClick={handleDelete}
          className="p-1 text-text-secondary hover:text-error hover:bg-error/15 rounded-md opacity-70 group-hover/node:opacity-100 transition-all duration-150 shrink-0"
          title="Delete node"
          aria-label="Delete node"
        >
          <X size={13} strokeWidth={2} />
        </button>
      </div>
      <div className="p-3.5 flex flex-col gap-2.5 text-xs text-text-secondary">{children}</div>
      <HandleColumn id={id} handles={outputs} type="source" position={Position.Right} />
    </div>
  );
};
