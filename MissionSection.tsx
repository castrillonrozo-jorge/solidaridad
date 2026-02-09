import React from 'react';
import { Target, Shield, Zap, Globe } from 'lucide-react';

const MissionSection: React.FC = () => {
  const pillars = [
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Alcance Global",
      desc: "Coordinamos una red internacional de observadores y activistas por la soberanía."
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Defensa Jurídica",
      desc: "Proveemos el marco legal para denunciar el secuestro diplomático ante cortes internacionales."
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Objetivo: Verdad",
      desc: "Combatimos la desinformación con datos verificados y testimonios directos del pueblo."
    }
  ];

  return (
    <section id="mision" className="py-24 scroll-mt-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-full border border-primary/20 mx-auto">
              <Zap className="w-3 h-3 fill-primary" />
              <span className="text-[10px] font-black uppercase tracking-widest">Nuestra Razón de Ser</span>
            </div>
            <h2 className="font-display text-5xl md:text-7xl font-bold text-secondary tracking-tighter leading-tight">
              Una voz unida por la <br />
              <span className="text-primary italic">Justicia Internacional.</span>
            </h2>
            <p className="text-zinc-600 text-xl font-medium leading-relaxed max-w-3xl mx-auto">
              Nuestra misión es clara: denunciar el atropello a la soberanía de Venezuela y exigir el respeto a la integridad del presidente Nicolás Maduro y Cilia Flores. Somos el puente entre el clamor popular y la legalidad global.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            {pillars.map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center gap-6 p-8 bg-white rounded-3xl border border-zinc-100 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1">
                <div className="w-16 h-16 bg-zinc-50 rounded-2xl flex items-center justify-center text-secondary shrink-0 group-hover:bg-primary transition-colors">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-bold text-secondary text-lg mb-2">{item.title}</h4>
                  <p className="text-sm text-zinc-500 font-medium leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;