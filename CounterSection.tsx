
import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CounterState } from '../types';

interface CounterProps {
  stats: CounterState;
}

const CounterSection: React.FC<CounterProps> = ({ stats }) => {
  return (
    <div className="max-w-7xl mx-auto">
      {/* Primary Counter Card - Spanning full width for cleaner look */}
      <div className="bg-white rounded-[2.5rem] p-10 lg:p-14 shadow-2xl shadow-zinc-200/50 border border-zinc-100 flex flex-col justify-between overflow-hidden relative group">
        <div className="relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
            <h3 className="text-xs font-black text-zinc-400 uppercase tracking-[0.3em]">Métrica de Impacto Real</h3>
            <span className="flex items-center gap-2 text-xs font-bold text-green-600 bg-green-50 px-4 py-2 rounded-full w-fit">
              <ArrowUpRight className="w-4 h-4" />
              +12.4% crecimiento sostenido
            </span>
          </div>
          
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
            <div>
              <div className="text-7xl md:text-9xl font-display font-black tracking-tighter text-secondary mb-4 tabular-nums">
                {stats.signatures.toLocaleString()}
              </div>
              <p className="text-zinc-400 text-xl font-medium tracking-tight">Firmas globales recolectadas y validadas biométricamente</p>
            </div>
            
            <div className="w-full lg:max-w-md text-right">
              <div className="flex justify-between items-end mb-3">
                <span className="text-sm font-bold text-zinc-400 uppercase tracking-widest">Progreso Actual</span>
                <span className="text-2xl font-bold text-secondary tabular-nums">Objetivo: 2.0M</span>
              </div>
              <div className="w-full h-4 bg-zinc-100 rounded-full overflow-hidden border border-zinc-100">
                <div 
                  className="bg-primary h-full rounded-full transition-all duration-1000 shadow-[0_0_20px_rgba(250,204,21,0.6)] relative overflow-hidden"
                  style={{ width: `${(stats.signatures / stats.goal) * 100}%` }}
                >
                    <div className="absolute inset-0 bg-white/20 w-full h-full animate-[shimmer_2s_infinite]"></div>
                </div>
              </div>
              <div className="mt-4 flex justify-end gap-2 text-[10px] font-black uppercase tracking-widest text-zinc-400">
                <span>Verificado por Blockchain</span>
                <span className="text-primary">•</span>
                <span>Nodos Activos</span>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 h-full w-1/2 bg-gradient-to-l from-primary/5 to-transparent pointer-events-none transition-opacity duration-500 group-hover:opacity-75"></div>
      </div>
    </div>
  );
};

export default CounterSection;
