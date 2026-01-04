import React from 'react';
import { ArrowRight, Download } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl -z-10 animate-pulse delay-1000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center z-10">
        <div className="inline-block mb-4 px-4 py-1 rounded-full bg-slate-800 border border-slate-700 text-cyan-400 text-sm font-medium">
          Disponible para trabajar
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
          Hola, soy <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">Mateo Andres</span>
        </h1>
        
        <h2 className="text-2xl md:text-3xl text-slate-300 font-light mb-8">
          Analista en Sistemas & Desarrollador Web
        </h2>
        
        <div className="max-w-3xl mx-auto mb-10">
          <p className="text-lg md:text-xl text-slate-400 leading-relaxed">
            Actualmente estudiando Ingeniería en Sistemas. Me especializo en crear soluciones digitales robustas, 
            eficientes y atractivas. Mi pasión es transformar ideas complejas en interfaces de usuario intuitivas 
            utilizando las tecnologías más modernas del mercado.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <a 
            href="#contacto" 
            className="group relative inline-flex items-center justify-center px-8 py-3 text-base font-bold text-white transition-all duration-200 bg-cyan-600 rounded-lg hover:bg-cyan-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-600 focus:ring-offset-slate-900"
          >
            Contactarme
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a 
            href="#" 
            className="inline-flex items-center justify-center px-8 py-3 text-base font-bold text-slate-200 transition-all duration-200 bg-slate-800 border border-slate-700 rounded-lg hover:bg-slate-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 focus:ring-offset-slate-900"
          >
            Descargar CV
            <Download className="ml-2 w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;