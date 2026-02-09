import React from 'react';
import { Menu, Search } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 w-full z-50 px-4 py-4">
      <div className="max-w-7xl mx-auto glass border border-white/20 rounded-2xl h-16 flex items-center justify-between px-6 shadow-xl shadow-zinc-200/20">
        <div className="flex items-center gap-2 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center shadow-lg group-hover:rotate-6 transition-transform">
            <span className="text-primary text-xs font-black">SJ</span>
          </div>
          <div className="flex flex-col">
            <span className="font-display font-black text-sm uppercase tracking-tighter">Soberanía</span>
            <span className="text-[8px] font-bold text-primary bg-secondary px-1 rounded-sm uppercase tracking-widest">Portal Oficial</span>
          </div>
        </div>

        <div className="hidden md:flex items-center space-x-8 text-[10px] font-black tracking-[0.2em] text-zinc-400 uppercase">
          <a href="#mision" className="hover:text-secondary transition-colors">Misión</a>
          <a href="#firmar" className="hover:text-secondary transition-colors">Petitorios</a>
          <a href="#eventos" className="hover:text-secondary transition-colors">Eventos</a>
          <a href="#estatutos" className="hover:text-secondary transition-colors">Estatutos</a>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 text-zinc-400 hover:text-secondary transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <a href="#firmar" className="px-5 py-2.5 bg-secondary text-primary rounded-xl text-[10px] font-black tracking-widest hover:scale-105 transition-all shadow-lg shadow-zinc-900/10 inline-block">
            ÚNETE
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;