import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { DraggableNode } from '../DraggableNode';
import { NODE_CHIPS } from '../../nodes/registry';
import { useStore } from '../../store/pipeline.store';

const groupByCategory = (chips) =>
  chips.reduce((groups, chip) => {
    const existing = groups.find((group) => group.category === chip.category);
    if (existing) {
      existing.items.push(chip);
    } else {
      groups.push({ category: chip.category, items: [chip] });
    }
    return groups;
  }, []);

export const NodeSidebar = () => {
  const [query, setQuery] = useState('');
  const isSidebarOpen = useStore((state) => state.isSidebarOpen);
  const closeSidebar = useStore((state) => state.closeSidebar);

  const groups = useMemo(() => {
    const filtered = NODE_CHIPS.filter((chip) =>
      chip.label.toLowerCase().includes(query.trim().toLowerCase())
    );
    return groupByCategory(filtered);
  }, [query]);

  return (
    <>
      {/* Mobile backdrop overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-canvas/70 backdrop-blur-sm z-40 md:hidden transition-opacity duration-200"
          onClick={closeSidebar}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] bg-node border-r border-border p-4 flex flex-col gap-4 overflow-y-auto transition-transform duration-300 ease-in-out md:static md:w-64 md:z-auto md:max-w-none md:translate-x-0 shrink-0 ${
          isSidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="flex items-center justify-between md:hidden border-b border-border pb-2.5">
          <span className="text-xs font-bold tracking-wider text-text-primary uppercase">
            Add Nodes
          </span>
          <button
            onClick={closeSidebar}
            className="p-1 text-text-secondary hover:text-text-primary rounded-md"
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        <div className="relative">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none"
          />
          <input
            className="w-full pl-8 pr-3 py-1.5 bg-canvas border border-border rounded-input text-xs text-text-primary placeholder:text-text-secondary outline-none focus:border-accent transition-colors duration-150"
            type="text"
            placeholder="Search nodes..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-4">
          {groups.map((group) => (
            <div key={group.category} className="flex flex-col gap-2">
              <h3 className="text-[11px] font-semibold tracking-wider text-text-secondary uppercase px-1">
                {group.category}
              </h3>
              <div className="flex flex-col gap-1.5">
                {group.items.map(({ type, label, icon }) => (
                  <DraggableNode key={type} type={type} label={label} icon={icon} />
                ))}
              </div>
            </div>
          ))}
          {groups.length === 0 && (
            <p className="text-xs text-text-secondary italic text-center py-4">
              No nodes match "{query}"
            </p>
          )}
        </div>
      </aside>
    </>
  );
};
