import React from 'react';
import { SKILLS } from '../constants';
import '../styles/Skills.css';

const Skills: React.FC = () => {
  return (
    <section id="habilidades" className="py-24 bg-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Stack Tecnológico / Conocimientos </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Herramientas, lenguajes y conocimientos que utilizo día a día para construir software de alta calidad.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {SKILLS.map((skill, index) => {
            const isLearning = skill.name === 'React' || skill.name === 'TypeScript' || skill.name === 'Tailwind' || skill.name === 'Express';
            const isKnowledge = skill.name === 'Analisis de Requerimientos' || skill.name === 'Bases de datos' || 
                               skill.name === 'Diseño de Sistemas' || skill.name === 'Gestion de Hardware';
            const hasCustomIcon = skill.name === 'React' || skill.name === 'TypeScript' || skill.name === 'Node.js' 
            || skill.name === 'Javascript' || skill.name === 'CSS' || skill.name === 'Bootstrap' || skill.name === 'Tailwind' 
            || skill.name === 'Express' || skill.name === 'Bases de datos' || skill.name === 'MySQL' 
            || skill.name === 'Vite' || skill.name === 'Turso' || skill.name === 'Drizzle' || skill.name === 'Vercel' || skill.name === 'Git';
            return (
              <div 
                key={index}
                className={`group relative ${
                  isLearning ? 'learning-wrapper' : ''
                }`}
              >
                {isLearning && (
                  <div className="learning-border"></div>
                )}
                <div 
                  className={`bg-slate-900 p-6 rounded-xl border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 hover:-translate-y-2 flex flex-col items-center justify-center gap-4 relative overflow-hidden ${
                    isLearning ? 'z-10' : ''
                  }`}
                >
                  {isLearning && (
                    <div className="absolute top-0 right-0 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-xs font-bold px-2 py-1 rounded-bl-lg shadow-lg z-20">
                      Aprendiendo
                    </div>
                  )}
                  {isKnowledge && (
                    <div className="absolute top-0 left-0 bg-gradient-to-r from-red-500 to-rose-500 text-white text-xs font-bold px-2 py-1 rounded-br-lg shadow-lg z-20">
                      Conocimiento
                    </div>
                  )}
                  
                  {/* Descripción en hover */}
                  <div className="absolute inset-0 bg-slate-900/95 backdrop-blur-sm flex items-center justify-center p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 rounded-xl">
                    <p className="text-slate-200 text-sm text-center leading-relaxed">
                      {skill.descripcion}
                    </p>
                  </div>
                  
                  <div className={`p-4 rounded-full bg-slate-800 group-hover:bg-slate-700 transition-colors ${skill.color}`}>
                    {hasCustomIcon ? (
                      <skill.icon size={36} />
                    ) : (
                      <skill.icon size={40} strokeWidth={1.5} />
                    )}
                  </div>
                  <h3 className="text-lg font-semibold text-slate-200 group-hover:text-white transition-colors">
                    {skill.name}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;