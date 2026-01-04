import React from 'react';
import { SKILLS } from '../constants';

const Skills: React.FC = () => {
  return (
    <section id="habilidades" className="py-24 bg-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Tecnologías que Domino</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Herramientas y lenguajes que utilizo día a día para construir software de alta calidad.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {SKILLS.map((skill, index) => (
            <div 
              key={index}
              className="group bg-slate-900 p-6 rounded-xl border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 hover:-translate-y-2 flex flex-col items-center justify-center gap-4"
            >
              <div className={`p-4 rounded-full bg-slate-800 group-hover:bg-slate-700 transition-colors ${skill.color}`}>
                <skill.icon size={40} strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-semibold text-slate-200 group-hover:text-white transition-colors">
                {skill.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;