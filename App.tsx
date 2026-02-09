import React, { useState, useEffect, useCallback } from 'react';
import { 
  Share2, 
  Twitter,
  Instagram,
  Quote,
  Loader2
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CounterSection from './components/CounterSection';
import SignatureForm from './components/SignatureForm';
import EventsList from './components/EventsList';
import MissionSection from './components/MissionSection';
import StatutesSection from './components/StatutesSection';
import Footer from './components/Footer';
import { CounterState } from './types';

const App: React.FC = () => {
  const [stats, setStats] = useState<CounterState>({
    signatures: 1489320,
    goal: 2000000,
    daysActive: 38,
    activeCountries: 152
  });

  const [timeLeft, setTimeLeft] = useState({
    hours: 14,
    minutes: 45,
    seconds: 32
  });

  const [bgImage, setBgImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(true);

  const optimizeImage = (base64Str: string): Promise<string> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) return resolve(base64Str);
        
        const maxDim = 1920;
        let width = img.width;
        let height = img.height;
        if (width > maxDim) {
          height *= maxDim / width;
          width = maxDim;
        }
        
        canvas.width = width;
        canvas.height = height;
        ctx.drawImage(img, 0, 0, width, height);
        // Convert to WebP with 0.8 quality for optimal performance/quality balance
        resolve(canvas.toDataURL('image/webp', 0.8));
      };
      img.onerror = () => resolve(base64Str);
      img.src = base64Str;
    });
  };

  const generateHeroImage = useCallback(async () => {
    try {
      setIsGenerating(true);
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = "A professional, highly realistic wide-angle photograph of a massive gathering in the streets of Caracas, Venezuela. Hundreds of people are carrying Venezuelan flags (yellow, blue, and red). In the crowd, there are large, professional, and clearly legible banners that read 'FREE MADURO' and 'FREE CILIA'. Cinematic lighting, high resolution, 8k quality, authentic Venezuelan urban environment with the iconic Avila mountain in the background.";
      
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts: [{ text: prompt }] },
      });

      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const base64Data = part.inlineData.data;
          const mimeType = part.inlineData.mimeType || 'image/png';
          const optimized = await optimizeImage(`data:${mimeType};base64,${base64Data}`);
          setBgImage(optimized);
          break;
        }
      }
    } catch (error) {
      console.error("Error generating image:", error);
      // Optimized Unsplash URL with WebP format and compression parameters
      setBgImage('https://images.unsplash.com/photo-1598413242038-f938f38f7d97?q=80&w=2000&auto=format&fit=crop&fm=webp&q=80');
    } finally {
      setIsGenerating(false);
    }
  }, []);

  useEffect(() => {
    generateHeroImage();

    const statsInterval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        signatures: prev.signatures + Math.floor(Math.random() * 3) + 1
      }));
    }, 5000);

    const timerInterval = setInterval(() => {
      setTimeLeft(prev => {
        let hours = prev.hours;
        let minutes = prev.minutes;
        let seconds = prev.seconds + 1;

        if (seconds >= 60) {
          seconds = 0;
          minutes++;
        }
        if (minutes >= 60) {
          minutes = 0;
          hours++;
        }
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => {
      clearInterval(statsInterval);
      clearInterval(timerInterval);
    };
  }, [generateHeroImage]);

  const handleSignatureSubmit = useCallback((data: any) => {
    setStats(prev => ({ ...prev, signatures: prev.signatures + 1 }));
  }, []);

  return (
    <div className="flex flex-col min-h-screen relative overflow-x-hidden bg-zinc-50">
      {/* Sistema de Fondo de Portada Superior */}
      <div className="absolute top-0 left-0 w-full h-[120vh] z-0 pointer-events-none overflow-hidden bg-zinc-100">
        {isGenerating ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-yellow-400/20 via-blue-600/20 to-red-600/20">
            <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-secondary/40">Generando Entorno de Soberanía...</span>
          </div>
        ) : (
          <img 
            src={bgImage || ""}
            alt="Fondo Hero"
            className="absolute inset-0 w-full h-full object-cover transition-all duration-1000 scale-100 animate-in fade-in zoom-in duration-1000"
            loading="eager"
            fetchpriority="high"
          />
        )}
        {/* Overlay Multicapa para legibilidad */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-white/50 to-zinc-50 backdrop-blur-[1px]"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-50 via-transparent to-transparent"></div>
      </div>

      <Navbar />
      
      <main className="flex-grow pt-20 relative z-10">
        <Hero stats={stats} timeLeft={timeLeft} />
        
        {/* Misión Section */}
        <MissionSection />

        {/* Quote Section */}
        <section className="bg-secondary/90 backdrop-blur-xl py-24 overflow-hidden relative border-y border-white/5">
          <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
            <Quote className="w-96 h-96 text-white" />
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <div className="inline-block px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-[10px] font-bold tracking-[0.2em] uppercase mb-8">
              Declaración Oficial
            </div>
            <h2 className="font-display text-4xl md:text-6xl text-white leading-tight max-w-5xl mx-auto tracking-tight">
              “Soy inocente. No soy culpable. Soy un hombre decente. <span className="text-primary italic">Sigo siendo presidente de mi país.</span>”
            </h2>
            <div className="mt-10 flex flex-col items-center">
              <div className="w-16 h-1 bg-primary mb-4"></div>
              <p className="text-zinc-400 font-bold tracking-widest text-xs uppercase">Nicolás Maduro Moros</p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16">
          <CounterSection stats={stats} />
        </section>

        {/* Content Area */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-7 space-y-24">
              <section id="firmar" className="scroll-mt-32">
                <div className="mb-10 p-6 bg-white/80 backdrop-blur-md rounded-3xl border border-white/80 shadow-sm">
                  <h2 className="font-display text-5xl font-bold text-secondary mb-6 tracking-tighter">Únete a la Petición.</h2>
                  <p className="text-zinc-800 text-xl font-semibold leading-relaxed max-w-2xl">
                    Estamos construyendo la mayor base de apoyo digital en la historia de la región en apoyo al presidente Nicolás Maduro y Cilia Flores. Tu firma es un acto de soberanía.
                  </p>
                </div>
                <div className="bg-white p-2 rounded-[2.5rem] shadow-2xl shadow-zinc-200/50">
                  <div className="bg-white border border-zinc-100 rounded-[2rem] p-8 md:p-12">
                    <SignatureForm onSubmit={handleSignatureSubmit} />
                  </div>
                </div>
              </section>

              <section id="eventos" className="scroll-mt-32">
                <div className="mb-10 p-6 bg-white/80 backdrop-blur-md rounded-3xl border border-white/80 shadow-sm">
                  <h2 className="font-display text-5xl font-bold text-secondary mb-6 tracking-tighter">Próximos Eventos</h2>
                  <p className="text-zinc-800 text-xl font-semibold leading-relaxed max-w-2xl">
                    Mantente informado sobre las movilizaciones y encuentros diplomáticos programados para la defensa de la justicia.
                  </p>
                </div>
                <EventsList />
              </section>
            </div>

            <div className="lg:col-span-5 space-y-10 lg:sticky lg:top-32">
              <div className="bg-primary/95 rounded-[2.5rem] p-10 text-secondary relative overflow-hidden group shadow-2xl border border-primary/20">
                <div className="relative z-10">
                  <h3 className="font-display text-3xl font-bold mb-4 tracking-tight">Difunde el Movimiento.</h3>
                  <p className="text-secondary/70 font-medium mb-8 leading-relaxed">
                    La verdad no se puede silenciar. Usa nuestras etiquetas oficiales para inundar las redes.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-10">
                    <span className="px-4 py-2 bg-secondary text-primary rounded-full text-sm font-black tracking-tight" style={{ fontFamily: 'Impact, sans-serif' }}>#FreeMaduro</span>
                    <span className="px-4 py-2 bg-secondary text-primary rounded-full text-sm font-black tracking-tight" style={{ fontFamily: 'Impact, sans-serif' }}>#FreeCilia</span>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <button className="h-14 bg-black/5 hover:bg-black/10 rounded-2xl flex items-center justify-center transition-colors">
                      <Twitter className="w-6 h-6" />
                    </button>
                    <button className="h-14 bg-black/5 hover:bg-black/10 rounded-2xl flex items-center justify-center transition-colors">
                      <Instagram className="w-6 h-6" />
                    </button>
                    <button className="h-14 bg-black/5 hover:bg-black/10 rounded-2xl flex items-center justify-center transition-colors">
                      <Share2 className="w-6 h-6" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Estatutos Section */}
        <StatutesSection />
      </main>

      <Footer />
    </div>
  );
};

export default App;