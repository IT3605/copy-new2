import React from 'react';
import { NodeMetric, SecurityAlert } from '../types';
import { Activity, ShieldCheck, Lock, Cpu, ArrowUpRight, AlertTriangle } from 'lucide-react';

interface DesktopDashboardProps {
  nodes: NodeMetric[];
  alerts: SecurityAlert[];
  selectedNode: NodeMetric | null;
  onSelectNode: (node: NodeMetric) => void;
}

export const DesktopDashboard: React.FC<DesktopDashboardProps> = ({
  nodes,
  alerts,
  selectedNode,
  onSelectNode
}) => {
  return (
    <div className="space-y-6">
      {/* Top Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-4">
          <div className="flex items-center justify-between text-zinc-400 mb-2">
            <span className="text-xs font-mono">GLOBAL BANDWIDTH</span>
            <Activity className="w-4 h-4 text-red-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-zinc-100">80 Gbps</div>
          <div className="text-[11px] text-zinc-500 mt-1">Cross-jurisdiction fiber links</div>
        </div>

        <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-4">
          <div className="flex items-center justify-between text-zinc-400 mb-2">
            <span className="text-xs font-mono">ACTIVE SESSIONS</span>
            <Lock className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-zinc-100">8,350</div>
          <div className="text-[11px] text-emerald-400 mt-1">+12% peak traffic load</div>
        </div>

        <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-4">
          <div className="flex items-center justify-between text-zinc-400 mb-2">
            <span className="text-xs font-mono">AVG LATENCY</span>
            <Cpu className="w-4 h-4 text-sky-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-zinc-100">28.5 ms</div>
          <div className="text-[11px] text-zinc-500 mt-1">Zero-hop tunnel response</div>
        </div>

        <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-4">
          <div className="flex items-center justify-between text-zinc-400 mb-2">
            <span className="text-xs font-mono">THREAT MITIGATION</span>
            <ShieldCheck className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-zinc-100">100%</div>
          <div className="text-[11px] text-amber-400 mt-1">Automatic IP failover</div>
        </div>
      </div>

      {/* Nodes Table & Alerts split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Nodes Grid Table */}
        <div className="lg:col-span-2 bg-zinc-900/80 border border-zinc-800 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
            <h3 className="text-sm font-bold font-mono text-zinc-100 uppercase tracking-wider">
              Offshore Relay Nodes
            </h3>
            <span className="text-xs text-zinc-400 font-mono">Click node to inspect</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {nodes.map((node) => {
              const isSelected = selectedNode?.id === node.id;
              return (
                <div
                  key={node.id}
                  onClick={() => onSelectNode(node)}
                  className={`cursor-pointer border rounded-xl p-4 transition-all duration-200 ${
                    isSelected
                      ? 'border-red-500 bg-red-950/20 shadow-lg shadow-red-950/30'
                      : 'border-zinc-800 bg-zinc-950/50 hover:border-zinc-700 hover:bg-zinc-900'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{node.flag}</span>
                      <div>
                        <div className="text-sm font-semibold text-zinc-100">{node.name}</div>
                        <div className="text-[11px] text-zinc-400 font-mono">{node.region}</div>
                      </div>
                    </div>
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded font-semibold ${
                        node.status === 'ONLINE'
                          ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                          : node.status === 'ROUTING'
                          ? 'bg-sky-950 text-sky-400 border border-sky-800'
                          : 'bg-amber-950 text-amber-400 border border-amber-800'
                      }`}
                    >
                      {node.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs font-mono mt-3 pt-2 border-t border-zinc-800/80 text-zinc-400">
                    <div>
                      <span className="block text-[10px] text-zinc-500">IP ADDRESS</span>
                      <span className="text-zinc-200">{node.ipAddress}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-zinc-500">LATENCY / LOAD</span>
                      <span className="text-zinc-200">{node.latency}ms ({node.loadPercentage}%)</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Security Alerts Side Panel */}
        <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
            <div className="flex items-center gap-2 text-amber-400">
              <AlertTriangle className="w-4 h-4" />
              <h3 className="text-sm font-bold font-mono text-zinc-100 uppercase tracking-wider">
                Threat Monitoring
              </h3>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800">
              LIVE
            </span>
          </div>

          <div className="space-y-3">
            {alerts.map((alert) => (
              <div key={alert.id} className="p-3 bg-zinc-950/80 rounded-lg border border-zinc-800/80">
                <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 mb-1">
                  <span className="text-red-400 font-semibold">{alert.severity}</span>
                  <span>{alert.timestamp}</span>
                </div>
                <div className="text-xs font-medium text-zinc-200 mb-1">{alert.title}</div>
                <div className="text-[10px] font-mono text-zinc-500">Node: {alert.nodeName}</div>
              </div>
            ))}
          </div>

          <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-400 space-y-1 font-mono">
            <div className="text-zinc-200 font-semibold">Jurisdiction Shield</div>
            <p className="text-[11px] leading-relaxed text-zinc-400">
              All discussions and traffic logs are scrubbed under Swiss-Icelandic strict data privacy laws.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
