import React, { useState } from 'react';
import { OffshoreHeader } from './components/OffshoreHeader';
import { DesktopDashboard } from './components/DesktopDashboard';
import { DisqusSection } from './components/DisqusSection';
import { mockNodes, mockAlerts } from './data/mockNodes';
import { NodeMetric } from './types';

export function App() {
  const [selectedNode, setSelectedNode] = useState<NodeMetric | null>(mockNodes[0]);

  const currentArticle = {
    url: typeof window !== 'undefined' ? window.location.href : 'https://offshore-routing-platform.local',
    id: selectedNode ? selectedNode.id : 'spy-4-article-01',
    title: selectedNode ? `${selectedNode.name} - Offshore Routing Security Audit` : 'Offshore Routing Security & Community Forum'
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans">
      <OffshoreHeader />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 lg:px-8 py-6 space-y-8">
        <DesktopDashboard
          nodes={mockNodes}
          alerts={mockAlerts}
          selectedNode={selectedNode}
          onSelectNode={(node) => setSelectedNode(node)}
        />

        {/* Disqus Forum Integration at the bottom */}
        <section className="pt-4 border-t border-zinc-800">
          <DisqusSection article={currentArticle} />
        </section>
      </main>

      <footer className="border-t border-zinc-900 bg-zinc-950 py-6 text-center text-xs text-zinc-500 font-mono">
        <p>Offshore Data Proxy & Routing Platform • Disqus Forum Active (spy-4)</p>
      </footer>
    </div>
  );
}

export default App;
