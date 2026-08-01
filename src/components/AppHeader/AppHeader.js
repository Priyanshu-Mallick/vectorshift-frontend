import { shallow } from 'zustand/shallow';
import { Workflow, Loader2, AlertCircle, Menu, X } from 'lucide-react';
import { useStore } from '../../store/pipeline.store';
import { usePipelineSubmit } from '../../hooks/usePipelineSubmit';
import { ResultModal } from '../ResultModal';

const headerSelector = (state) => ({
  nodeCount: state.nodes.length,
  edgeCount: state.edges.length,
  isSidebarOpen: state.isSidebarOpen,
  toggleSidebar: state.toggleSidebar,
});

export const AppHeader = () => {
  const { nodeCount, edgeCount, isSidebarOpen, toggleSidebar } = useStore(headerSelector, shallow);
  const { submit, loading, result, error, clearResult } = usePipelineSubmit();

  return (
    <header className="flex items-center justify-between gap-3 px-3 sm:px-5 py-3 bg-node border-b border-border shrink-0 z-30">
      <div className="flex items-center gap-2.5">
        <button
          onClick={toggleSidebar}
          className="md:hidden p-1.5 rounded-lg bg-canvas border border-border text-text-secondary hover:text-text-primary active:scale-95 transition-all"
          aria-label="Toggle node menu"
        >
          {isSidebarOpen ? <X size={18} /> : <Menu size={18} />}
        </button>

        <div className="flex items-center gap-2 font-bold text-sm sm:text-base">
          <Workflow size={20} strokeWidth={2} className="text-accent shrink-0" />
          <div className="tracking-tight">
            <span className="text-text-primary font-normal">Vector</span>
            <span className="text-accent font-extrabold">Shift</span>
            <span className="hidden sm:inline text-text-secondary font-medium text-xs ml-1.5 opacity-80">Pipeline Builder</span>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 text-text-secondary text-xs ml-2 border-l border-border pl-3">
          <span>{nodeCount} nodes</span>
          <span className="opacity-50">·</span>
          <span>{edgeCount} edges</span>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3.5">
        {error && (
          <span className="flex items-center gap-1 text-error text-[11px] sm:text-[12.5px] truncate max-w-[140px] sm:max-w-none">
            <AlertCircle size={14} className="shrink-0" />
            <span className="truncate">{error}</span>
          </span>
        )}
        <button
          className="flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full bg-gradient-to-r from-accent to-accent-hover text-white font-semibold text-xs sm:text-[13.5px] shadow-sm hover:scale-[1.04] active:scale-[0.98] disabled:opacity-60 disabled:scale-100 disabled:cursor-not-allowed transition-all duration-150 shrink-0"
          onClick={submit}
          disabled={loading}
        >
          {loading && <Loader2 size={15} className="spin shrink-0" />}
          {loading ? 'Submitting...' : 'Submit'}
        </button>
      </div>

      <ResultModal result={result} onClose={clearResult} />
    </header>
  );
};
