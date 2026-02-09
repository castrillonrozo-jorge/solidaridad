
import React from 'react';
import { Shield, Globe } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-zinc-100 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">
          <div className="max-w-sm space-y-6">
             <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-secondary rounded flex items-center justify-center">
                    <span className="text-primary text-[10px] font-black">SJ</span>
                </div>
                <span className="font-display font-black text-xl tracking-tighter uppercase">Soberanía</span>
            </div>
            <p className="text-zinc-500 text-sm font-medium leading-relaxed">
              La plataforma oficial para la defensa de la justicia venezolana en el escenario digital internacional.
            </p>
            <div className="flex gap-4">
              <div className="p-2 bg-zinc-50 rounded-lg text-zinc-400 hover:text-primary cursor-pointer transition-colors"><Globe className="w-5 h-5" /></div>
              <div className="p-2 bg-zinc-50 rounded-lg text-zinc-400 hover:text-primary cursor-pointer transition-colors"><Shield className="w-5 h-5" /></div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-16">
            <div className="space-y-6">
              <h5 className="text-[10px] font-black text-secondary uppercase tracking-[0.2em]">Campaña</h5>
              <ul className="space-y-4 text-sm text-zinc-500 font-medium">
                <li><a href="#" className="hover:text-primary transition-colors">Petición</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Agenda</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Nodos Globales</a></li>
              </ul>
            </div>
            <div className="space-y-6">
              <h5 className="text-[10px] font-black text-secondary uppercase tracking-[0.2em]">Legal</h5>
              <ul className="space-y-4 text-sm text-zinc-500 font-medium">
                <li><a href="#" className="hover:text-primary transition-colors">Estatutos</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Privacidad</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Cookies</a></li>
              </ul>
            </div>
            <div className="hidden sm:block space-y-6">
              <h5 className="text-[10px] font-black text-secondary uppercase tracking-[0.2em]">Contacto</h5>
              <ul className="space-y-4 text-sm text-zinc-500 font-medium">
                <li><a href="#" className="hover:text-primary transition-colors">Prensa</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Embajadas</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-zinc-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest" style={{ fontFamily: 'Impact, sans-serif' }}>
            #FreeMaduro #FreeCilia #Justice
          </p>
          <div className="flex items-center gap-8 text-[10px] font-black text-zinc-400 uppercase tracking-widest">
            <span>© 2024 Justica Digital</span>
            <div className="flex items-center gap-2 text-green-600 bg-green-50 px-2 py-0.5 rounded">
                <div className="w-1.5 h-1.5 bg-green-600 rounded-full animate-pulse"></div>
                Sistemas Operativos
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
