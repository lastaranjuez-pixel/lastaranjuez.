import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, X, Instagram, Mail, 
  Dumbbell, Brain, Activity, Loader2, ArrowRight, 
  BookOpen, Music, Youtube, Utensils, 
  Zap, Heart, Crosshair, ArrowUp, Send, CheckCircle,
  ShieldCheck, Trophy, ExternalLink, Globe
} from 'lucide-react';
import { SectionTitle, Button } from './components/UIComponents';
import { generateCoreWorkout } from './services/geminiService';
import { DifficultyLevel, WorkoutPlan } from './types';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  
  // Generator State
  const [loading, setLoading] = useState(false);
  const [workout, setWorkout] = useState<WorkoutPlan | null>(null);
  const [difficulty, setDifficulty] = useState<DifficultyLevel>(DifficultyLevel.BEGINNER);
  const [error, setError] = useState<string | null>(null);

  // Contact Form State
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactStatus, setContactStatus] = useState<'idle' | 'error' | 'success'>('idle');

  // Refs for scrolling
  const servicesRef = useRef<HTMLElement>(null);
  const generatorRef = useRef<HTMLElement>(null);
  const nutritionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  // Scroll to Top Logic
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (ref: React.RefObject<HTMLElement | null>) => {
    setIsMenuOpen(false);
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    setWorkout(null);
    try {
      const plan = await generateCoreWorkout(difficulty);
      setWorkout(plan);
    } catch (e) {
      setError("Hubo un error generando la rutina. Por favor intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  const openExternalLink = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!emailRegex.test(contactForm.email)) {
      setContactStatus('error');
      return;
    }

    // Simulate sending
    setContactStatus('success');
    setTimeout(() => {
      setContactStatus('idle');
      setContactForm({ name: '', email: '', message: '' });
    }, 3000);
  };

  const requestDiet = () => {
    window.location.href = `mailto:lastaranjuez@gmail.com?subject=Solicitud de Dieta Personalizada`;
  };

  return (
    <div className="min-h-screen bg-brand-light text-slate-800 font-sans selection:bg-brand-orange selection:text-white">
      
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-brand-blue/95 backdrop-blur-md border-b border-white/10 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <div className="text-2xl font-black tracking-tighter flex items-center gap-2 cursor-pointer" onClick={scrollToTop}>
            <span className="text-brand-orange">LAST</span>ARANJUEZ
          </div>
          
          <div className="hidden md:flex items-center gap-8 font-medium text-sm tracking-wide">
            <button onClick={() => scrollToSection(servicesRef)} className="hover:text-brand-orange transition-colors">SERVICIOS</button>
            <button onClick={() => scrollToSection(generatorRef)} className="hover:text-brand-orange transition-colors">RUTINAS IA</button>
            <button onClick={() => scrollToSection(nutritionRef)} className="hover:text-brand-orange transition-colors">NUTRICIÓN</button>
            <button onClick={() => scrollToSection(mediaRef)} className="hover:text-brand-orange transition-colors">LIBROS & MÚSICA</button>
            <button onClick={() => scrollToSection(contactRef)} className="hover:text-brand-orange transition-colors">CONTACTO</button>
            
            {/* External Webador Link */}
            <a 
              href="https://www.lastaranjuez.com" // CAMBIA ESTO POR TU URL DE WEBADOR
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-brand-orange px-5 py-2 rounded-full hover:bg-orange-600 transition-colors shadow-lg shadow-orange-900/20 flex items-center gap-2"
            >
              <Globe size={16} /> Web Oficial
            </a>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-brand-blue border-t border-white/10 px-6 py-8 flex flex-col gap-6 text-center">
            <button onClick={() => scrollToSection(servicesRef)} className="text-lg font-medium">Servicios</button>
            <button onClick={() => scrollToSection(generatorRef)} className="text-lg font-medium">Rutinas IA</button>
            <button onClick={() => scrollToSection(nutritionRef)} className="text-lg font-medium">Nutrición</button>
            <button onClick={() => scrollToSection(mediaRef)} className="text-lg font-medium">Multimedia</button>
            <button onClick={() => scrollToSection(contactRef)} className="text-lg font-medium">Contacto</button>
            <a 
              href="https://www.lastaranjuez.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-lg font-bold text-brand-orange flex items-center justify-center gap-2"
            >
              <Globe size={18} /> Ir a Web Oficial
            </a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <header className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden bg-brand-blue">
        <div className="absolute inset-0 z-0 opacity-20">
             <img 
               src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
               alt="Gym Background" 
               className="w-full h-full object-cover grayscale"
             />
        </div>
        <div className="absolute inset-0 hero-gradient opacity-90 z-10"></div>
        
        <div className="relative z-20 max-w-5xl mx-auto text-center">
          <div className="inline-block bg-brand-orange/20 border border-brand-orange/30 rounded-full px-4 py-1 text-brand-orange text-sm font-bold mb-6 tracking-wider uppercase animate-fade-in-up">
            Federación Española de Fitness
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tight leading-tight">
            ENTRENAMIENTO <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-yellow-500">
              CORE PROFESIONAL
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
            Metodología científica aplicada al fitness. Dirigido por <span className="text-white font-semibold">Luis Sanchez Trucido</span>, Director de LASTARANJUEZ.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Button onClick={() => scrollToSection(generatorRef)}>
              <Brain size={20} /> Generar Rutina IA
            </Button>
            <Button variant="outline" onClick={() => scrollToSection(servicesRef)}>
              Explorar Servicios <ArrowRight size={20} />
            </Button>
          </div>
        </div>
      </header>

      <main className="relative z-20 -mt-10 rounded-t-[3rem] bg-brand-light">
        
        {/* Director Section */}
        <section className="py-20 px-6 max-w-6xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl shadow-slate-200/50 overflow-hidden flex flex-col md:flex-row border border-slate-100">
             <div className="md:w-2/5 relative h-96 md:h-auto">
              <img 
                src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Entrenador Deportivo" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/90 to-transparent flex items-end p-8 md:hidden">
                <h3 className="text-white text-2xl font-bold">Luis Sanchez Trucido</h3>
              </div>
            </div>
            <div className="md:w-3/5 p-8 md:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-6">
                <ShieldCheck className="text-brand-orange" size={32} />
                <span className="text-slate-400 font-bold tracking-widest text-sm uppercase">Director Técnico</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-brand-blue mb-6">Luis Sanchez Trucido</h2>
              <p className="text-slate-500 leading-relaxed mb-8 text-lg">
                Certificado por la <strong className="text-slate-800">Federación Española de Fitness</strong>. 
                Especialista en biomecánica del core, prevención de lesiones y alto rendimiento. 
                Fundador de la metodología LASTARANJUEZ.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center gap-3 text-slate-700 font-medium">
                  <CheckCircle className="text-brand-orange shrink-0" size={20} /> Master en Alto Rendimiento
                </div>
                <div className="flex items-center gap-3 text-slate-700 font-medium">
                  <CheckCircle className="text-brand-orange shrink-0" size={20} /> Especialista en Core
                </div>
                <div className="flex items-center gap-3 text-slate-700 font-medium">
                  <CheckCircle className="text-brand-orange shrink-0" size={20} /> Nutrición Deportiva
                </div>
                <div className="flex items-center gap-3 text-slate-700 font-medium">
                  <CheckCircle className="text-brand-orange shrink-0" size={20} /> +20 Años Experiencia
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section ref={servicesRef} className="py-20 px-6 bg-white">
          <div className="max-w-7xl mx-auto">
            <SectionTitle title="Oferta de Servicios" subtitle="Soluciones integrales para tu salud y rendimiento." />
            
            {/* General Services */}
            <div className="grid md:grid-cols-2 gap-8 mb-20">
              <div className="bg-slate-50 p-10 rounded-3xl border border-slate-100 hover:border-brand-orange/30 transition-all group">
                <div className="bg-white w-16 h-16 rounded-2xl flex items-center justify-center text-brand-orange mb-6 shadow-md group-hover:scale-110 transition-transform">
                  <Activity size={32} />
                </div>
                <h3 className="text-2xl font-bold text-brand-blue mb-4">Entrenamiento Personal</h3>
                <p className="text-slate-500 leading-relaxed">
                  Planificación individualizada basada en tus objetivos. Evaluaciones periódicas y ajustes constantes para garantizar el progreso seguro y eficiente.
                </p>
              </div>
              <div className="bg-slate-50 p-10 rounded-3xl border border-slate-100 hover:border-brand-orange/30 transition-all group">
                <div className="bg-white w-16 h-16 rounded-2xl flex items-center justify-center text-brand-orange mb-6 shadow-md group-hover:scale-110 transition-transform">
                  <Utensils size={32} />
                </div>
                <h3 className="text-2xl font-bold text-brand-blue mb-4">Asesoría en Nutrición</h3>
                <p className="text-slate-500 leading-relaxed">
                  Estrategias nutricionales adaptadas a tu deporte y estilo de vida. Optimización de la composición corporal y mejora del rendimiento energético.
                </p>
              </div>
            </div>

            {/* Specialized Methodologies Grid */}
            <div className="grid lg:grid-cols-3 gap-6">
              
              {/* Lastdance */}
              <div className="bg-brand-blue text-white p-8 rounded-3xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Music size={120} />
                </div>
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <Zap className="text-brand-orange" />
                    <h3 className="text-2xl font-bold">Lastdance</h3>
                  </div>
                  <p className="text-slate-300 mb-6 text-sm leading-relaxed">
                    Entrenamiento cardiovascular de alta energía que combina música y coordinación.
                  </p>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-start gap-2 text-sm text-slate-300">
                      <Heart size={16} className="text-brand-orange mt-0.5" />
                      <span><strong>Cardio & Resistencia:</strong> Mantén la frecuencia cardíaca alta con coreografías progresivas.</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm text-slate-300">
                      <Activity size={16} className="text-brand-orange mt-0.5" />
                      <span><strong>Core Dinámico:</strong> Giros y estabilización pélvica integrados en el baile.</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Lastfitness */}
              <div className="bg-slate-900 text-white p-8 rounded-3xl relative overflow-hidden group border border-slate-800">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Dumbbell size={120} />
                </div>
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <Activity className="text-brand-orange" />
                    <h3 className="text-2xl font-bold">Lastfitness</h3>
                  </div>
                  <p className="text-slate-300 mb-6 text-sm leading-relaxed">
                    Fuerza y biomecánica pura. La base científica para construir un cuerpo funcional.
                  </p>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-start gap-2 text-sm text-slate-300">
                      <ShieldCheck size={16} className="text-brand-orange mt-0.5" />
                      <span><strong>Estabilidad Central:</strong> Planchas y ejercicios anti-rotación como base.</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm text-slate-300">
                      <Dumbbell size={16} className="text-brand-orange mt-0.5" />
                      <span><strong>Multiarticulares:</strong> Squats, peso muerto y empujes para fuerza real.</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Lastbox */}
              <div className="bg-brand-orange text-white p-8 rounded-3xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Crosshair size={120} />
                </div>
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <Crosshair className="text-white" />
                    <h3 className="text-2xl font-bold">Lastbox</h3>
                  </div>
                  <p className="text-white/90 mb-6 text-sm leading-relaxed">
                    Boxeo funcional y acondicionamiento metabólico. Potencia y velocidad.
                  </p>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-start gap-2 text-sm text-white/90">
                      <Zap size={16} className="text-white mt-0.5" />
                      <span><strong>Potencia Rotacional:</strong> Golpes que nacen de la fuerza del core.</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm text-white/90">
                      <Activity size={16} className="text-white mt-0.5" />
                      <span><strong>HIIT:</strong> Rondas de alta intensidad para quema calórica máxima.</span>
                    </li>
                  </ul>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Generator Section */}
        <section ref={generatorRef} className="py-20 px-6 bg-slate-50">
          <SectionTitle title="Generador IA de Core" subtitle="Rutinas inteligentes adaptadas a tu nivel en segundos." />
          
          <div className="flex flex-col items-center justify-center gap-8 max-w-xl mx-auto">
            <div className="flex flex-wrap justify-center gap-4 w-full">
              {Object.values(DifficultyLevel).map((level) => (
                <button
                  key={level}
                  onClick={() => setDifficulty(level)}
                  className={`px-6 py-3 rounded-xl font-bold border-2 transition-all duration-300 ${
                    difficulty === level 
                      ? 'bg-brand-orange border-brand-orange text-white shadow-lg shadow-orange-500/30 scale-105' 
                      : 'border-slate-200 text-slate-500 bg-white hover:border-brand-orange hover:text-brand-orange'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>

            <Button onClick={handleGenerate} disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={20} /> Diseñando Plan...
                </>
              ) : (
                <>
                  <Brain size={20} /> Generar Rutina
                </>
              )}
            </Button>
            
            {error && <p className="text-red-500 bg-red-50 px-4 py-2 rounded-lg border border-red-100">{error}</p>}
          </div>

          {workout && (
            <div className="mt-16 max-w-4xl mx-auto bg-white border border-slate-100 rounded-[2rem] p-8 md:p-12 shadow-2xl shadow-slate-200/50 animate-fade-in-up">
              <div className="text-center mb-12">
                <div className="inline-block p-3 bg-blue-50 text-brand-blue rounded-2xl mb-4">
                  <Trophy size={32} />
                </div>
                <h3 className="text-3xl md:text-4xl font-black text-brand-blue mb-4">{workout.title}</h3>
                <p className="text-slate-500 text-lg max-w-2xl mx-auto">{workout.description}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {workout.exercises.map((ex, idx) => (
                  <div key={idx} className="bg-slate-50 p-6 rounded-2xl hover:bg-white hover:shadow-xl transition-all duration-300 border border-slate-100 group">
                    <div className="flex justify-between items-start mb-4">
                      <div className="bg-white text-brand-orange p-3 rounded-xl shadow-sm group-hover:bg-brand-orange group-hover:text-white transition-colors">
                        <Dumbbell size={20} />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-wider bg-slate-200 text-slate-600 px-3 py-1 rounded-full">
                        {ex.difficulty}
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-brand-blue mb-2">{ex.name}</h4>
                    <p className="text-slate-500 text-sm mb-4 leading-relaxed">{ex.description}</p>
                    <div className="flex items-center gap-4 text-sm font-medium border-t border-slate-200 pt-4 mt-4">
                      <div className="flex items-center gap-1 text-brand-orange">
                        <Activity size={16} /> {ex.reps}
                      </div>
                    </div>
                    <div className="mt-2 text-xs text-slate-400 font-medium">
                      Objetivo: {ex.benefits}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Nutrition Section */}
        <section ref={nutritionRef} className="py-20 px-6 bg-white">
          <div className="max-w-6xl mx-auto">
            <SectionTitle title="Nutrición Deportiva" subtitle="El combustible que tu cuerpo necesita para rendir al máximo." />
            
            <div className="grid md:grid-cols-4 gap-6 mb-16">
              {[
                { icon: <CheckCircle />, title: "Hidratación", text: "Fundamental para el rendimiento muscular y cognitivo." },
                { icon: <Activity />, title: "Timing", text: "Come en el momento adecuado para maximizar la energía." },
                { icon: <Zap />, title: "Carbohidratos", text: "La fuente principal de combustible para alta intensidad." },
                { icon: <Heart />, title: "Comida Real", text: "Priorizamos alimentos no procesados y ricos en nutrientes." }
              ].map((item, i) => (
                <div key={i} className="bg-slate-50 p-6 rounded-2xl text-center border border-slate-100">
                  <div className="text-brand-orange w-12 h-12 mx-auto mb-4 flex items-center justify-center bg-white rounded-full shadow-sm">
                    {item.icon}
                  </div>
                  <h4 className="font-bold text-brand-blue mb-2">{item.title}</h4>
                  <p className="text-sm text-slate-500">{item.text}</p>
                </div>
              ))}
            </div>

            <div className="bg-brand-blue rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
              <div className="relative z-10">
                <h3 className="text-3xl font-bold text-white mb-6">¿Necesitas un plan nutricional a medida?</h3>
                <p className="text-slate-300 max-w-2xl mx-auto mb-8 text-lg">
                  Diseñamos dietas personalizadas adaptadas a tus horarios, gustos y objetivos deportivos.
                </p>
                <Button onClick={requestDiet} variant="primary">
                  <Mail size={20} /> Solicitar Dieta Personalizada
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Media Section */}
        <section ref={mediaRef} className="py-20 px-6 bg-slate-50">
          <SectionTitle title="Publicaciones y Multimedia" subtitle="Explora el contenido educativo y artístico." />
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            
            {/* Books Card */}
            <div className="bg-white p-8 rounded-3xl border border-slate-100 flex flex-col items-center text-center shadow-lg hover:shadow-xl transition-all group">
              <div className="bg-orange-50 p-6 rounded-full text-brand-orange mb-6 group-hover:scale-110 transition-transform">
                <BookOpen size={40} />
              </div>
              <h3 className="text-2xl font-bold text-brand-blue mb-4">Libros Publicados</h3>
              <p className="text-slate-500 mb-8 flex-grow">
                Descubre "Ejercicio físico y la importancia del core" y otras obras disponibles en Amazon.
              </p>
              <Button onClick={() => openExternalLink('https://www.amazon.com/s?k=Luis+Sanchez+Trucido')} variant="outline">
                Ver en Amazon <ExternalLink size={18} />
              </Button>
            </div>

            {/* Music Card */}
            <div className="bg-white p-8 rounded-3xl border border-slate-100 flex flex-col items-center text-center shadow-lg hover:shadow-xl transition-all group">
              <div className="bg-blue-50 p-6 rounded-full text-brand-blue mb-6 group-hover:scale-110 transition-transform">
                <Music size={40} />
              </div>
              <h3 className="text-2xl font-bold text-brand-blue mb-4">Discos y Música</h3>
              <p className="text-slate-500 mb-8 flex-grow">
                Escucha las producciones musicales y composiciones originales de Luis Sanchez Trucido.
              </p>
              <Button onClick={() => openExternalLink('https://www.youtube.com/results?search_query=Luis+Sanchez+Trucido')} variant="outline">
                Buscar en YouTube <ExternalLink size={18} />
              </Button>
            </div>

            {/* Official Channel Card */}
            <div className="bg-white p-8 rounded-3xl border border-slate-100 flex flex-col items-center text-center shadow-lg hover:shadow-xl transition-all group">
              <div className="bg-red-50 p-6 rounded-full text-red-600 mb-6 group-hover:scale-110 transition-transform">
                <Youtube size={40} />
              </div>
              <h3 className="text-2xl font-bold text-brand-blue mb-4">Canal Oficial</h3>
              <p className="text-slate-500 mb-8 flex-grow">
                Suscríbete al canal oficial de LASTARANJUEZ para novedades y contenido exclusivo.
              </p>
              <button 
                onClick={() => openExternalLink('https://youtube.com/@lastaranjuez?si=0hX3vFXXsCMBgDJt')}
                className="w-full py-4 bg-[#FF0000] text-white rounded-full font-bold hover:bg-[#cc0000] transition-all flex items-center justify-center gap-3 shadow-lg shadow-red-500/20 transform hover:-translate-y-1"
              >
                Ver Canal <Youtube size={20} />
              </button>
            </div>

          </div>
        </section>

        {/* Contact Section */}
        <section ref={contactRef} className="py-20 px-6 bg-white">
          <div className="max-w-4xl mx-auto">
            <SectionTitle title="Contacto" subtitle="Estamos aquí para ayudarte a alcanzar tus metas." />
            
            <div className="bg-slate-50 rounded-[2.5rem] p-8 md:p-12 shadow-xl border border-slate-100">
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-brand-blue ml-2">Nombre</label>
                    <input 
                      type="text" 
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                      className="w-full px-6 py-4 rounded-xl border border-slate-200 focus:border-brand-orange focus:ring-4 focus:ring-brand-orange/10 outline-none transition-all"
                      placeholder="Tu nombre completo"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-brand-blue ml-2">Email</label>
                    <input 
                      type="email" 
                      required
                      value={contactForm.email}
                      onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                      className="w-full px-6 py-4 rounded-xl border border-slate-200 focus:border-brand-orange focus:ring-4 focus:ring-brand-orange/10 outline-none transition-all"
                      placeholder="tu@email.com"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-brand-blue ml-2">Mensaje</label>
                  <textarea 
                    required
                    rows={4}
                    value={contactForm.message}
                    onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                    className="w-full px-6 py-4 rounded-xl border border-slate-200 focus:border-brand-orange focus:ring-4 focus:ring-brand-orange/10 outline-none transition-all resize-none"
                    placeholder="¿En qué podemos ayudarte?"
                  />
                </div>

                {contactStatus === 'error' && (
                  <div className="bg-red-50 text-red-600 px-6 py-3 rounded-xl text-sm font-bold flex items-center gap-2">
                    <Activity size={16} /> Por favor introduce un email válido.
                  </div>
                )}
                {contactStatus === 'success' && (
                  <div className="bg-green-50 text-green-600 px-6 py-3 rounded-xl text-sm font-bold flex items-center gap-2">
                    <CheckCircle size={16} /> Mensaje enviado correctamente.
                  </div>
                )}

                <div className="pt-4">
                  <Button disabled={contactStatus === 'success'}>
                    Enviar Mensaje <Send size={20} />
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-brand-blue text-white py-16 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-black tracking-tighter mb-2">
              <span className="text-brand-orange">LAST</span>ARANJUEZ
            </h2>
            <p className="text-slate-400 text-sm">© 2024 Todos los derechos reservados.</p>
          </div>
          
          <div className="flex gap-6">
            <a href="https://instagram.com/lastarajuez" target="_blank" rel="noreferrer" className="bg-white/5 hover:bg-brand-orange p-3 rounded-full transition-all text-white">
              <Instagram size={24} />
            </a>
            <a href="mailto:lastaranjuez@gmail.com" className="bg-white/5 hover:bg-brand-orange p-3 rounded-full transition-all text-white">
              <Mail size={24} />
            </a>
          </div>

          <div className="text-center md:text-right text-slate-400 text-sm space-y-1">
             <p className="font-bold text-white">Contacto</p>
             <p>lastaranjuez@gmail.com</p>
             <p>@lastarajuez</p>
          </div>
        </div>
      </footer>

      {/* Floating Scroll Top Button */}
      <button 
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 bg-brand-orange text-white p-4 rounded-full shadow-2xl shadow-orange-900/40 transition-all duration-500 z-50 hover:bg-orange-600 hover:-translate-y-1 ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20 pointer-events-none'
        }`}
      >
        <ArrowUp size={24} strokeWidth={3} />
      </button>

    </div>
  );
};

export default App;