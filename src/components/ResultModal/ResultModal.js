import { useEffect } from 'react';
import { Hash, GitCommit, CheckCircle2, XCircle } from 'lucide-react';

export const ResultModal = ({ result, onClose }) => {
  useEffect(() => {
    if (!result) {
      return;
    }
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [result, onClose]);

  if (!result) {
    return null;
  }

  const { num_nodes: numNodes, num_edges: numEdges, is_dag: isDag } = result;

  return (
    <div
      className="fixed inset-0 z-50 bg-canvas/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm bg-node border border-border rounded-xl shadow-2xl p-6 flex flex-col gap-5 text-text-primary"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-lg font-bold tracking-tight text-text-primary border-b border-border pb-3">
          Pipeline Summary
        </h2>
        
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2 text-text-secondary">
              <Hash size={16} className="text-accent" />
              Number of Nodes
            </span>
            <span className="font-semibold">{numNodes}</span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2 text-text-secondary">
              <GitCommit size={16} className="text-accent" />
              Number of Edges
            </span>
            <span className="font-semibold">{numEdges}</span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2 text-text-secondary">
              Is DAG
            </span>
            <span
              className={`flex items-center gap-1.5 font-bold ${
                isDag ? 'text-success' : 'text-error'
              }`}
            >
              {isDag ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
              {isDag ? 'Yes' : 'No'}
            </span>
          </div>
        </div>

        <button
          className="w-full py-2 px-4 bg-node-header hover:bg-border border border-border rounded-lg text-sm font-semibold transition-colors duration-150"
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </div>
  );
};
