import React, { useState } from 'react';
import { ExternalLink, PlayCircle, X } from 'lucide-react';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  
  const openVideo = (url: string) => {
    setSelectedVideo(url);
    document.body.style.overflow = 'hidden';
  }

  const closeVideo = () => {
    setSelectedVideo(null);
    document.body.style.overflow = 'auto';
  }

  return (
    <section id="proyectos" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Proyectos Recientes</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Una selección de mis últimos trabajos, desde páginas web hasta aplicaciones completas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project) => (
            <div 
              key={project.id} 
              className="group bg-slate-800 rounded-xl overflow-hidden border border-slate-700 hover:border-cyan-500/30 transition-all duration-300 hover:shadow-2xl flex flex-col"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-slate-900/20 transition-colors duration-300"></div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {project.demoType === 'video' ? (
                    <PlayCircle size={48} className="text-white drop-shadow-lg" />
                  ) : (
                    <ExternalLink size={48} className="text-white drop-shadow-lg" />
                  )}
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-slate-400 text-sm mb-4 flex-grow">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, i) => (
                    <span 
                      key={i} 
                      className="px-2 py-1 text-xs font-medium text-cyan-300 bg-cyan-900/30 rounded-full border border-cyan-900/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                {project.demoType === 'external' ? (
                  <a 
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full px-4 py-2 bg-slate-700 hover:bg-cyan-600 text-white text-sm font-medium rounded-lg transition-colors duration-300"
                >
                  Ver Proyecto <ExternalLink size={16} className="ml-2" />
                </a>
                ):(
                  <button 
                    onClick={() => project.videoUrl && openVideo(project.videoUrl)}
                    className="inline-flex items-center justify-center w-full px-4 py-2 bg-slate-700 hover:bg-indigo-600 text-white text-sm font-medium rounded-lg transition-colors duration-300"
                  >
                    Ver Demo (Video) <PlayCircle size={16} className="ml-2" />
                  </button>
                )
              }
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedVideo && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
            onClick={closeVideo}
          ></div>
          
          <div className="relative w-full max-w-4xl bg-slate-900 rounded-xl shadow-2xl overflow-hidden border border-slate-700 animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center p-4 border-b border-slate-800">
              <h3 className="text-lg font-medium text-white">Visualización de Proyecto</h3>
              <button 
                onClick={closeVideo}
                className="text-slate-400 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="relative pt-[56.25%] bg-black">
               <video 
                 className="absolute top-0 left-0 w-full h-full"
                 controls
                 autoPlay
                 src={selectedVideo}
               >
                 Tu navegador no soporta el tag de video.
               </video>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;