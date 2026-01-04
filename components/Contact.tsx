import React, { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setFormData({ email: '', subject: '', message: '' });
      
      // Reset success message after 3 seconds
      setTimeout(() => setIsSent(false), 5000);
    }, 1500);
  };

  return (
    <section id="contacto" className="py-24 bg-slate-800/50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Contáctame</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            ¿Tienes un proyecto en mente o quieres saber más sobre mi trabajo? 
            Envíame un mensaje o encuéntrame en mis redes sociales.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Social Links Side */}
          <div className="flex flex-col gap-6">
            <h3 className="text-2xl font-bold text-white mb-4">Conectemos</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-4 p-4 rounded-xl bg-slate-900 border border-slate-700 transition-all duration-300 hover:border-slate-500 hover:shadow-lg group`}
                >
                  <div className={`p-3 rounded-lg bg-slate-800 text-slate-400 transition-colors ${link.color} group-hover:bg-slate-700`}>
                    <link.icon size={24} />
                  </div>
                  <span className="text-slate-200 font-medium">{link.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-slate-900 p-8 rounded-2xl border border-slate-700 shadow-xl">
            <h3 className="text-xl font-bold text-white mb-6">Envíame un correo</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-400 mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-white placeholder-slate-500 transition-all"
                  placeholder="tu@email.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-slate-400 mb-2">Asunto</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-white placeholder-slate-500 transition-all"
                  placeholder="Propuesta de proyecto"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-400 mb-2">Contenido</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-white placeholder-slate-500 transition-all resize-none"
                  placeholder="Hola Mateo, me gustaría hablar sobre..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting || isSent}
                className={`w-full flex items-center justify-center px-6 py-4 rounded-lg font-bold text-white transition-all duration-300 ${
                  isSent 
                    ? 'bg-green-600 cursor-default' 
                    : 'bg-cyan-600 hover:bg-cyan-500'
                } disabled:opacity-70 disabled:cursor-not-allowed`}
              >
                {isSubmitting ? (
                  <span className="animate-pulse">Enviando...</span>
                ) : isSent ? (
                  <>
                    <CheckCircle className="mr-2" /> Enviado con éxito
                  </>
                ) : (
                  <>
                    Enviar Mensaje <Send className="ml-2 w-5 h-5" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;