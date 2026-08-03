import React from 'react';
import { Shield, Activity, Globe, Radio } from 'lucide-react';

export const OffshoreHeader: React.FC = () => {
  return (
    <header className="border-b border-zinc-800 bg-zinc-950/80 sticky top-0 z-50 backdrop-blur-md px-4 lg:px-8 py-3.5">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-red-600 to-red-900 rounded-lg shadow-lg shadow-red-950/50">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-bold text-zinc-100 tracking-tight font-mono">
                OFFSHORE // ROUTER
              </h1>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-red-950 text-red-400 border border-red-800">
                v4.2-PRO
              </span>
            </div>
            <p className="text-xs text-zinc-400 hidden sm:block">
              Encrypted Global Proxy Network & Node Security Monitoring
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800">
            <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span className="text-zinc-400">Network:</span>
            <span className="text-emerald-400 font-semibold">OPTIMAL (99.98%)</span>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800">
            <Globe className="w-3.5 h-3.5 text-red-400" />
            <span className="text-zinc-400 hidden sm:inline">Active Relays:</span>
            <span className="text-zinc-100 font-bold">4 Nodes</span>
          </div>
        </div>
      </div>
    </header>
  );
};
