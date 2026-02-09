
import React, { useState } from 'react';
import { PenTool, ArrowRight } from 'lucide-react';
import { SignatureData } from '../types';

interface FormProps {
  onSubmit: (data: SignatureData) => void;
}

const SignatureForm: React.FC<FormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<SignatureData>({
    firstName: '',
    lastName: '',
    email: '',
    country: '',
    acceptTerms: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.acceptTerms) return;
    onSubmit(formData);
    setFormData({ firstName: '', lastName: '', email: '', country: '', acceptTerms: false });
  };

  const inputClasses = "w-full bg-zinc-50 border-transparent rounded-2xl py-5 px-6 focus:ring-4 focus:ring-primary/10 focus:border-primary focus:bg-white text-secondary placeholder-zinc-400 transition-all font-medium text-lg";

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <div className="space-y-3">
          <label className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em] ml-1">Nombre</label>
          <input 
            className={inputClasses}
            required
            placeholder="Introduce tu nombre" 
            value={formData.firstName}
            onChange={e => setFormData({...formData, firstName: e.target.value})}
            type="text" 
          />
        </div>
        <div className="space-y-3">
          <label className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em] ml-1">Apellidos</label>
          <input 
            className={inputClasses}
            required
            placeholder="Introduce tus apellidos" 
            value={formData.lastName}
            onChange={e => setFormData({...formData, lastName: e.target.value})}
            type="text" 
          />
        </div>
      </div>
      
      <div className="space-y-3">
        <label className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em] ml-1">Email Corporativo o Personal</label>
        <input 
          className={inputClasses}
          required
          placeholder="email@dominio.com" 
          value={formData.email}
          onChange={e => setFormData({...formData, email: e.target.value})}
          type="email" 
        />
      </div>
      
      <div className="space-y-3">
        <label className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em] ml-1">Región Diplomática / País</label>
        <select 
          className={inputClasses}
          value={formData.country}
          required
          onChange={e => setFormData({...formData, country: e.target.value})}
        >
          <option value="">Selecciona una región</option>
          <option value="VZ">Venezuela (Sede)</option>
          <option value="ES">España</option>
          <option value="MX">México</option>
          <option value="RU">Rusia</option>
          <option value="CN">China</option>
          <option value="CU">Cuba</option>
        </select>
      </div>
      
      <div className="flex items-start space-x-4 py-6 px-8 bg-zinc-50 rounded-3xl border border-zinc-100">
        <div className="flex items-center h-6">
          <input 
            className="h-6 w-6 rounded-lg border-zinc-300 text-primary focus:ring-primary cursor-pointer" 
            id="privacy" 
            type="checkbox" 
            checked={formData.acceptTerms}
            onChange={e => setFormData({...formData, acceptTerms: e.target.checked})}
          />
        </div>
        <label className="text-sm text-zinc-500 leading-relaxed cursor-pointer font-medium" htmlFor="privacy">
          Confirmo que mi adhesión es voluntaria y autorizo la inclusión de mis datos en el registro oficial de apoyo a la soberanía venezolana.
        </label>
      </div>
      
      <button 
        type="submit"
        className="group w-full bg-secondary hover:bg-zinc-800 text-primary font-bold py-6 rounded-2xl shadow-xl shadow-zinc-900/10 transition-all active:scale-[0.98] flex items-center justify-center gap-4 text-xl"
      >
        <PenTool className="w-6 h-6 transition-transform group-hover:rotate-12" />
        Registrar Firma Digital
        <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-all" />
      </button>
    </form>
  );
};

export default SignatureForm;
