import { useStore } from '../../store/pipeline.store';

export const DraggableNode = ({ type, label, icon: Icon }) => {
  const addNodeAtCenter = useStore((state) => state.addNodeAtCenter);
  const closeSidebar = useStore((state) => state.closeSidebar);

  const onDragStart = (event) => {
    event.dataTransfer.setData('application/reactflow', JSON.stringify({ nodeType: type }));
    event.dataTransfer.effectAllowed = 'move';
  };

  const handleClick = () => {
    addNodeAtCenter(type);
    if (window.innerWidth < 768) {
      closeSidebar();
    }
  };

  return (
    <div
      className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-node-header border border-border cursor-grab select-none text-text-primary hover:border-accent hover:text-accent hover:shadow-sm active:cursor-grabbing transition-all duration-150 focus:outline-none focus:ring-1 focus:ring-accent group"
      onDragStart={onDragStart}
      onClick={handleClick}
      draggable
      tabIndex={0}
      title="Drag to canvas or click to add"
    >
      {Icon && <Icon className="shrink-0 text-accent group-hover:text-accent" size={16} strokeWidth={1.75} />}
      <span className="text-[13px] font-medium leading-none">{label}</span>
    </div>
  );
};
