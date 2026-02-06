import React, { useState, useEffect } from 'react';
import { ArrowRight, Download } from 'lucide-react';
import '../styles/Hero.css';

const Hero: React.FC = () => {
  const [displayedText, setDisplayedText] = useState('');
  const fullText = 'Hola, soy Mateo Andres';
  const typingSpeed = 100; // Velocidad en milisegundos

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex < fullText.length) {
        setDisplayedText(fullText.substring(0, currentIndex + 1));
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, typingSpeed);

    return () => clearInterval(interval);
  }, []);

  // Separar el texto para aplicar el gradiente solo a "Mateo Andres"
  const getDisplayedParts = () => {
    const prefix = 'Hola, soy ';
    if (displayedText.startsWith(prefix)) {
      const namePart = displayedText.substring(prefix.length);
      return { prefix, namePart };
    }
    return { prefix: displayedText, namePart: '' };
  };

  const { prefix, namePart } = getDisplayedParts();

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
          {prefix}
          {namePart && (
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
              {namePart}
              <span 
                className="inline-block w-0.5 h-[1em] bg-gradient-to-r from-cyan-400 to-blue-600 ml-1 align-middle"
                style={{
                  animation: 'blink 1s step-end infinite'
                }}
              ></span>
            </span>
          )}
          {!namePart && (
            <span 
              className="inline-block w-0.5 h-[1em] bg-white ml-1 align-middle"
              style={{
                animation: 'blink 1s step-end infinite'
              }}
            ></span>
          )}
        </h1>
        
        <h2 className="text-2xl md:text-3xl text-slate-300 font-light mb-8">
          Analista en Sistemas y Desarrollador Web
        </h2>
        
        <div className="max-w-3xl mx-auto mb-10">
          <p className="text-lg md:text-xl text-slate-400 leading-relaxed">
          ¿Tienes una idea compleja? Me especializo en transformarla en una realidad digital. Como estudiante de Ingeniería en Sistemas en la UTN,
           combino bases técnicas sólidas con diseño eficiente para construir tu aplicación o web desde cero.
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
            href="/Currículum Mateo Andrés.pdf"
            download="Currículum Mateo Andrés.pdf"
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