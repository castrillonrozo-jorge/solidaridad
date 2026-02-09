import React from 'react';
import { Scale, Heart, Eye, Handshake } from 'lucide-react';

const StatutesSection: React.FC = () => {
  const statutes = [
    {
      id: "ART 01",
      title: "Soberanía Irrenunciable",
      icon: <Scale className="w-5 h-5" />,
      desc: "El portal reconoce únicamente la voluntad popular expresada en las urnas y el marco constitucional vigente de la República Bolivariana de Venezuela."
    },
    {
      id: "ART 02",
      title: "Solidaridad Orgánica",
      icon: <Handshake className="w-5 h-5" />,
      desc: "Toda acción coordinada en esta plataforma es estrictamente pacífica y busca el diálogo diplomático como única vía para la resolución de conflictos."
    },
    {
      id: "ART 03",
      title: "Transparencia de Datos",
      icon: <Eye className="w-5 h-5" />,
      desc: "Cada firma es validada mediante protocolos de encriptación y no será utilizada para fines distintos a la entrega formal ante organismos internacionales."
    },
    {
      id: "ART 04",
      title: "Defensa Humana",
      icon: <Heart className="w-5 h-5" />,
      desc: "Exigimos el trato digno y la libertad plena de Nicolás Maduro y Cilia Flores, rechazando cualquier forma de detención arbitraria extranacional."
    }
  ];

  return (
    <section id="estatutos" className="py-24 scroll-mt-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-1 bg-secondary text-primary rounded-full text-[10px] font-black tracking-[0.3em] uppercase mb-4">
            Marco Normativo
          </div>
          <h2 className="font-display text-5xl font-bold text-secondary tracking-tighter">Estatutos de la Coalición</h2>
          <p className="mt-4 text-zinc-500 font-medium text-lg">
            Nuestra organización se rige por principios de derecho internacional y ética diplomática inquebrantable.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statutes.map((item, i) => (
            <div key={i} className="group p-8 bg-white rounded-[2.5rem] border border-zinc-100 hover:border-primary/30 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between h-full">
              <div>
                <div className="flex justify-between items-start mb-8">
                  <div className="w-10 h-10 bg-zinc-50 rounded-xl flex items-center justify-center text-zinc-400 group-hover:bg-primary group-hover:text-secondary transition-colors">
                    {item.icon}
                  </div>
                  <span className="text-[10px] font-black text-zinc-300 tracking-widest">{item.id}</span>
                </div>
                <h3 className="font-display text-xl font-bold text-secondary mb-3 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-zinc-500 text-sm leading-relaxed font-medium">
                  {item.desc}
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-zinc-50 flex justify-end">
                <div className="w-2 h-2 bg-zinc-100 rounded-full group-hover:bg-primary"></div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 p-10 bg-secondary rounded-[3rem] text-center relative overflow-hidden">
          <div className="relative z-10">
            <h4 className="text-white font-bold text-xl mb-4">Descarga el Documento Completo</h4>
            <p className="text-zinc-400 text-sm mb-8 max-w-xl mx-auto">Versión 2.0.4 aprobada por el Consejo Consultivo Internacional para el periodo 2026-2030.</p>
            <button className="px-8 py-4 bg-primary text-secondary font-black rounded-2xl text-xs tracking-widest hover:scale-105 transition-all">
              PDF ESTATUTOS (4.2MB)
            </button>
          </div>
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/5 to-transparent"></div>
        </div>
      </div>
    </section>
  );
};

export default StatutesSection;