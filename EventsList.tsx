
import React from 'react';
import { MapPin, Clock, ChevronRight, FileText, Globe, Radio } from 'lucide-react';
import { EventItem } from '../types';

interface ProfessionalEvent extends EventItem {
  status: 'Confirmado' | 'En Progreso' | 'Programado';
  category: string;
}

const MOCK_EVENTS: ProfessionalEvent[] = [
  { 
    id: '1', 
    date: '28', 
    month: 'ENE', 
    day: 'Mie', 
    title: 'Sesión de Coordinación: Comité Internacional', 
    location: 'Centro de Prensa, Caracas', 
    time: '09:00 AM', 
    type: 'foro',
    status: 'Confirmado',
    category: 'ESTRATEGIA'
  },
  { 
    id: '2', 
    date: '02', 
    month: 'FEB', 
    day: 'Lun', 
    title: 'Concentración Masiva: 2 Meses de Verdad', 
    location: 'Av. Bolívar / Mundial', 
    time: '10:00 AM', 
    type: 'marcha',
    status: 'Programado',
    category: 'MOVILIZACIÓN'
  },
  { 
    id: '3', 
    date: '10', 
    month: 'FEB', 
    day: 'Mar', 
    title: 'Debate Internacional: Legalidad y Soberanía', 
    location: 'Streaming Multicanal', 
    time: '02:00 PM', 
    type: 'foro',
    status: 'Programado',
    category: 'ACADÉMICO'
  }
];

const EventsList: React.FC = () => {
  return (
    <div className="bg-white rounded-[2.5rem] border border-zinc-100 shadow-2xl shadow-zinc-200/50 overflow-hidden">
      <div className="p-10 border-b border-zinc-50 bg-zinc-50/30">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-secondary tracking-tight italic">Agenda Enero/Feb 2026</h2>
            <p className="text-[10px] text-zinc-400 font-black uppercase tracking-[0.3em] mt-1.5 flex items-center gap-2">
              <span className="w-2 h-2 bg-primary rounded-full"></span>
              Registro de Operaciones
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-zinc-100 shadow-sm">
            <Radio className="w-3 h-3 text-red-500 animate-pulse" />
            <span className="text-[9px] font-black text-secondary uppercase tracking-widest">En Vivo</span>
          </div>
        </div>
      </div>
      
      <div className="divide-y divide-zinc-50">
        {MOCK_EVENTS.map((event) => (
          <div key={event.id} className="group hover:bg-zinc-50 transition-colors duration-300">
            <div className="p-8 flex flex-col sm:flex-row sm:items-center gap-6">
              {/* Fecha */}
              <div className="flex flex-row sm:flex-col items-center justify-center sm:w-20 gap-4 sm:gap-0">
                <span className="text-secondary font-black text-2xl tracking-tighter leading-none">{event.date}</span>
                <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mt-1">{event.month}</span>
              </div>

              {/* Info del Evento */}
              <div className="flex-1 space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-2 py-0.5 bg-zinc-100 text-zinc-500 text-[8px] font-black rounded uppercase tracking-widest">
                    {event.category}
                  </span>
                  <div className={`flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider ${
                    event.status === 'Confirmado' ? 'text-green-600' : 'text-zinc-400'
                  }`}>
                    <span className={`w-1 h-1 rounded-full ${
                      event.status === 'Confirmado' ? 'bg-green-600' : 'bg-zinc-400'
                    }`}></span>
                    {event.status}
                  </div>
                </div>
                
                <h4 className="text-lg font-bold text-secondary group-hover:text-zinc-900 transition-colors tracking-tight leading-snug">
                  {event.title}
                </h4>
                
                <div className="flex flex-wrap gap-x-6 gap-y-2">
                  <div className="flex items-center text-[10px] text-zinc-500 font-bold uppercase tracking-wide">
                    <MapPin className="w-3.5 h-3.5 mr-2 text-primary" />
                    {event.location}
                  </div>
                  <div className="flex items-center text-[10px] text-zinc-500 font-bold uppercase tracking-wide">
                    <Clock className="w-3.5 h-3.5 mr-2 text-zinc-300" />
                    {event.time}
                  </div>
                </div>
              </div>

              {/* Acción */}
              <div className="flex items-center justify-end sm:pl-4">
                <button className="p-3 bg-zinc-100 rounded-xl group-hover:bg-primary group-hover:text-secondary transition-all duration-300">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="p-8 bg-zinc-50/50 border-t border-zinc-100">
        <button className="w-full flex items-center justify-center gap-3 py-4 bg-secondary text-primary rounded-2xl text-[10px] font-black uppercase tracking-widest hover:scale-[1.02] transition-all shadow-lg shadow-zinc-900/10">
          <Globe className="w-4 h-4" />
          Ver Calendario Completo 2026
        </button>
      </div>
    </div>
  );
};

export default EventsList;
