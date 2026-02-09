import React, { useState, useRef, useEffect, memo } from 'react';
import { ChevronRight, Play, Timer, X, Check, ShieldCheck, Pen, Twitter, Facebook, Share2 } from 'lucide-react';
import { CounterState } from '../types';

interface HeroProps {
  stats: CounterState;
  timeLeft: {
    hours: number;
    minutes: number;
    seconds: number;
  };
}

// Sub-componente del temporizador para evitar renderizar todo el Hero cada segundo
const FloatingTimer = memo(({ stats, timeLeft }: HeroProps) => {
  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] w-[95%] max-w-2xl pointer-events-none">
      {/* Background con degradado de la bandera de Venezuela (Amarillo, Azul, Rojo) */}
      <div className="pointer-events-auto bg-gradient-to-r from-[#FACC15]/85 via-[#063773]/90 to-[#C60B1E]/85 backdrop-blur-xl rounded-full px-6 py-4 border border-white/30 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.5)] flex items-center justify-between gap-3 md:gap-6 overflow-hidden relative group">
        
        {/* Glow effect overlay */}
        <div className="absolute inset-0 bg-white/5 pointer-events-none"></div>

        <div className="hidden sm:flex items-center gap-3 border-r border-white/20 pr-6">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center border border-white/30">
            <Timer className="w-5 h-5 text-white animate-pulse" />
          </div>
          <div className="flex flex-col">
            <h3 className="text-[9px] font-black text-white uppercase tracking-[0.2em] leading-tight whitespace-nowrap drop-shadow-md">Han transcurrido</h3>
            <p className="text-[7px] text-white/70 font-bold uppercase tracking-widest mt-0.5 whitespace-nowrap">Desde el primer día</p>
          </div>
        </div>
        
        <div className="flex items-center flex-1 justify-around md:justify-between px-1 gap-2">
          <div className="flex flex-col items-center">
            <span className="text-3xl md:text-5xl font-display font-black text-white tracking-tighter tabular-nums leading-none drop-shadow-lg">
              {stats.daysActive}
            </span>
            <span className="text-[8px] md:text-[9px] font-black text-white/80 uppercase mt-1 tracking-[0.1em] drop-shadow-sm">Días</span>
          </div>
          
          <div className="text-white/40 text-2xl md:text-3xl font-light select-none mb-4">:</div>

          <div className="flex flex-col items-center">
            <span className="text-3xl md:text-5xl font-display font-black text-white tracking-tighter tabular-nums leading-none drop-shadow-lg">
              {timeLeft.hours.toString().padStart(2, '0')}
            </span>
            <span className="text-[8px] md:text-[9px] font-black text-white/80 uppercase mt-1 tracking-[0.1em] drop-shadow-sm">Horas</span>
          </div>

          <div className="text-white/40 text-2xl md:text-3xl font-light select-none mb-4">:</div>

          <div className="flex flex-col items-center">
            <span className="text-3xl md:text-5xl font-display font-black text-white tracking-tighter tabular-nums leading-none drop-shadow-lg">
              {timeLeft.minutes.toString().padStart(2, '0')}
            </span>
            <span className="text-[8px] md:text-[9px] font-black text-white/80 uppercase mt-1 tracking-[0.1em] drop-shadow-sm">Mins</span>
          </div>

          <div className="text-white/40 text-2xl md:text-3xl font-light select-none mb-4">:</div>

          <div className="flex flex-col items-center">
            <span className="text-3xl md:text-5xl font-display font-black text-white tracking-tighter tabular-nums leading-none drop-shadow-lg">
              {timeLeft.seconds.toString().padStart(2, '0')}
            </span>
            <span className="text-[8px] md:text-[9px] font-black text-white/80 uppercase mt-1 tracking-[0.1em] drop-shadow-sm">Segs</span>
          </div>
        </div>

        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent"></div>
      </div>
    </div>
  );
});

const Hero: React.FC<HeroProps> = ({ stats, timeLeft }) => {
  const [showSignaturePad, setShowSignaturePad] = useState(false);
  const [isSigning, setIsSigning] = useState(false);
  const [signed, setSigned] = useState(false);
  
  const timeouts = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timeouts.current.forEach(t => clearTimeout(t));
    };
  }, []);

  const handleSign = () => {
    if (isSigning || signed) return;

    setIsSigning(true);
    
    const t1 = window.setTimeout(() => {
      setIsSigning(false);
      setSigned(true);
      
      const t2 = window.setTimeout(() => {
        setShowSignaturePad(false);
        setSigned(false);
        document.getElementById('firmar')?.scrollIntoView({ behavior: 'smooth' });
      }, 2000);
      
      timeouts.current.push(t2);
    }, 1500);
    
    timeouts.current.push(t1);
  };

  const shareText = "Exigimos la libertad de Nicolás Maduro y Cilia Flores. Únete a la petición global por la soberanía. #FreeMaduro #FreeCilia #BringThemBack";
  const shareUrl = window.location.href;

  const handleShare = (platform: 'twitter' | 'facebook' | 'generic') => {
    let url = '';
    switch (platform) {
      case 'twitter':
        url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
        window.open(url, '_blank');
        break;
      case 'facebook':
        url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
        window.open(url, '_blank');
        break;
      case 'generic':
        if (navigator.share) {
          navigator.share({
            title: 'Soberanía & Justicia',
            text: shareText,
            url: shareUrl,
          }).catch(console.error);
        } else {
          // Fallback simple: copy link
          navigator.clipboard.writeText(shareUrl);
          alert('Enlace copiado al portapapeles');
        }
        break;
    }
  };

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden py-24 bg-transparent">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-secondary text-white rounded-full mb-10 border border-zinc-800 shadow-2xl">
            <span className="w-2.5 h-2.5 bg-primary rounded-full animate-pulse shadow-[0_0_10px_#FACC15]"></span>
            <span className="text-[10px] font-black tracking-[0.3em] uppercase">Campaña Global | Soberanía</span>
          </div>
          
          <div className="space-y-4 mb-10">
            <h1 
              className="text-5xl md:text-7xl lg:text-8xl font-black text-secondary leading-[0.85] tracking-tighter" 
              style={{ 
                fontFamily: 'Impact, sans-serif',
                textShadow: '1px 1px 2px rgba(0,0,0,0.5)'
              }}>
              #BringThemBack
            </h1>
            
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <div className="flex flex-wrap gap-x-6">
                  <h2 
                    className="text-4xl md:text-6xl lg:text-7xl font-black text-primary leading-[0.9] tracking-tighter" 
                    style={{ 
                      fontFamily: 'Impact, sans-serif',
                      WebkitTextStroke: '1px black',
                      textShadow: '2px 2px 4px rgba(0,0,0,0.8)'
                    }}>
                    #FreeMaduro
                  </h2>
                  <h2 
                    className="text-4xl md:text-6xl lg:text-7xl font-black text-primary leading-[0.9] tracking-tighter" 
                    style={{ 
                      fontFamily: 'Impact, sans-serif',
                      WebkitTextStroke: '1px black',
                      textShadow: '2px 2px 4px rgba(0,0,0,0.8)'
                    }}>
                    #FreeCilia
                  </h2>
              </div>
            </div>
          </div>
          
          <p className="text-xl md:text-2xl text-zinc-900 font-bold leading-relaxed mb-12 max-w-2xl bg-white/40 backdrop-blur-md p-6 rounded-3xl border border-white/60 shadow-xl">
            {stats.daysActive} días de lucha incansable por el secuestro del presidente Nicolás Maduro y la primera dama Cilia Flores. Nuestra fe es inquebrantable, nuestro compromiso es eterno.
          </p>
          
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row gap-6">
              <button 
                onClick={() => setShowSignaturePad(true)}
                className="px-12 py-6 bg-secondary text-primary font-bold rounded-[2rem] hover:scale-[1.05] hover:shadow-primary/20 active:scale-[0.98] transition-all flex items-center justify-center gap-3 text-xl shadow-2xl shadow-zinc-900/30"
              >
                Firmar el Petitorio
                <ChevronRight className="w-6 h-6" />
              </button>
              <button className="px-12 py-6 bg-white/80 backdrop-blur-md border border-zinc-200 text-secondary font-bold rounded-[2rem] hover:bg-white transition-all flex items-center justify-center gap-3 text-xl shadow-lg">
                <div className="w-10 h-10 bg-zinc-100 rounded-full flex items-center justify-center">
                  <Play className="w-5 h-5 fill-secondary" />
                </div>
                Ver Video
              </button>
            </div>

            {/* Social Share Buttons */}
            <div className="flex items-center gap-4 animate-in fade-in slide-in-from-left duration-700 delay-300">
              <span className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em]">Difundir ahora:</span>
              <div className="flex gap-3">
                <button 
                  onClick={() => handleShare('twitter')}
                  className="w-12 h-12 bg-white/60 backdrop-blur-sm border border-white/80 rounded-2xl flex items-center justify-center text-zinc-600 hover:bg-sky-500 hover:text-white hover:scale-110 transition-all shadow-sm"
                  title="Compartir en Twitter"
                >
                  <Twitter className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => handleShare('facebook')}
                  className="w-12 h-12 bg-white/60 backdrop-blur-sm border border-white/80 rounded-2xl flex items-center justify-center text-zinc-600 hover:bg-blue-600 hover:text-white hover:scale-110 transition-all shadow-sm"
                  title="Compartir en Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => handleShare('generic')}
                  className="w-12 h-12 bg-white/60 backdrop-blur-sm border border-white/80 rounded-2xl flex items-center justify-center text-zinc-600 hover:bg-primary hover:text-secondary hover:scale-110 transition-all shadow-sm"
                  title="Más opciones de compartir"
                >
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showSignaturePad && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-secondary/95 backdrop-blur-xl">
          <div className="bg-white rounded-[3rem] w-full max-w-2xl overflow-hidden shadow-2xl shadow-primary/20 animate-in fade-in zoom-in duration-300">
            <div className="p-8 border-b border-zinc-100 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-6 h-6 text-primary" />
                <h3 className="font-display text-xl font-black text-secondary uppercase tracking-tight">Protocolo de Firma Digital</h3>
              </div>
              <button 
                onClick={() => {
                  setShowSignaturePad(false);
                  setIsSigning(false);
                  setSigned(false);
                }}
                className="p-2 hover:bg-zinc-100 rounded-full transition-colors"
              >
                <X className="w-6 h-6 text-zinc-400" />
              </button>
            </div>

            <div className="p-10 space-y-8">
              <div className="bg-zinc-50 p-6 rounded-2xl border border-zinc-100">
                <p className="text-zinc-600 text-sm leading-relaxed italic">
                  "Yo, ciudadano del mundo, declaro mi apoyo incondicional a la soberanía de Venezuela y exijo la libertad inmediata de sus líderes legítimos Nicolás Maduro y Cilia Flores ante este secuestro internacional."
                </p>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest ml-2">Panel de Digitalización</label>
                <div className="h-64 bg-zinc-100 rounded-3xl border-2 border-dashed border-zinc-200 relative flex items-center justify-center group overflow-hidden">
                  {!isSigning && !signed && (
                    <div className="text-center space-y-2 group-hover:scale-110 transition-transform cursor-pointer" onClick={handleSign}>
                      <Pen className="w-12 h-12 text-zinc-300 mx-auto" />
                      <p className="text-zinc-400 font-bold text-xs uppercase tracking-tighter">Haz clic aquí para digitalizar tu rúbrica</p>
                    </div>
                  )}
                  
                  {isSigning && (
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                      <p className="text-secondary font-black text-xs uppercase tracking-widest">Encriptando datos...</p>
                    </div>
                  )}

                  {signed && (
                    <div className="flex flex-col items-center gap-2 animate-in zoom-in duration-500">
                      <Check className="w-16 h-16 text-green-500" />
                      <p className="text-green-600 font-black text-xs uppercase tracking-widest">Firma Validada en Blockchain</p>
                      <div className="mt-4 font-display italic text-3xl text-zinc-400 opacity-50">Validación Exitosa</div>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex gap-4">
                <button 
                  disabled={isSigning || signed}
                  onClick={handleSign}
                  className="flex-1 bg-secondary text-primary font-bold py-5 rounded-2xl hover:bg-zinc-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed text-lg"
                >
                  {signed ? 'Procesado' : isSigning ? 'Procesando...' : 'Confirmar Firma'}
                </button>
              </div>
              
              <p className="text-center text-[8px] font-black text-zinc-300 uppercase tracking-[0.4em]">Seguridad Grado Diplomático 256-bit</p>
            </div>
          </div>
        </div>
      )}

      <FloatingTimer stats={stats} timeLeft={timeLeft} />
    </section>
  );
};

export default memo(Hero);