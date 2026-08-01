import { AppHeader } from './components/AppHeader';
import { NodeSidebar } from './components/NodeSidebar';
import { PipelineCanvas } from './components/PipelineCanvas';

function App() {
  return (
    <div className="flex flex-col h-screen overflow-hidden bg-canvas text-text-primary">
      <AppHeader />
      <div className="flex-1 flex min-h-0">
        <NodeSidebar />
        <PipelineCanvas />
      </div>
    </div>
  );
}

export default App;
