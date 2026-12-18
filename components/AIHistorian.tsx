import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { historianService } from '../services/geminiService';
import { ChatMessage } from '../types';

const AIHistorian: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    const response = await historianService.askHistorian(userMsg, messages);

    setMessages((prev) => [...prev, { role: 'model', content: response }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-[60]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-label="Consulta histórica con El Historiador"
            initial={{ opacity: 0, scale: 0.94, y: 16, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.18 }}
            className="bg-card-depth border border-gold/30 w-[calc(100vw-2rem)] max-w-[380px] h-[min(500px,74dvh)] flex flex-col shadow-[0_30px_60px_-15px_rgba(0,0,0,0.75)] rounded-md overflow-hidden mb-3"
          >
            <div className="px-4 py-3.5 border-b border-stone-900/15 bg-[#E8DCC5] flex justify-between items-center relative">
              <div className="flex items-center gap-2.5">
                <span className="material-icons-outlined text-stone-900 text-lg" aria-hidden="true">
                  history_edu
                </span>
                <div className="flex flex-col">
                  <span className="font-display text-xs tracking-[0.16em] text-stone-900 font-bold uppercase">
                    El Historiador
                  </span>
                  <span className="text-[11px] text-stone-700 font-medium">
                    Crónicas y Tradición
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Cerrar chat de El Historiador"
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-md text-stone-700 hover:text-stone-900 hover:bg-stone-900/10 transition-colors cursor-pointer"
              >
                <span className="material-icons-outlined text-lg" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-4 bg-[#F5DEB3] relative">
              <div className="absolute inset-0 bg-grain opacity-10 pointer-events-none"></div>
              {messages.length === 0 && (
                <div className="text-center py-12 px-4 relative z-10">
                  <span className="material-icons-outlined text-stone-800/60 text-4xl mb-4" aria-hidden="true">
                    menu_book
                  </span>
                  <p className="text-sm text-stone-800 leading-relaxed font-medium">
                    "Bienvenido, forastero. Si busca saber de facones, duelos de honor o la vida del gaucho, pregunte que yo guardo la historia."
                  </p>
                </div>
              )}
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[90%] p-3.5 text-sm leading-relaxed relative shadow-sm rounded-md ${
                      msg.role === 'user'
                        ? 'bg-white/90 border border-stone-900/15 text-stone-900 font-medium'
                        : 'bg-[#E8DCC5] border border-stone-900/15 text-stone-900 font-sans'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-[#E8DCC5] border border-stone-900/15 px-4 py-3 rounded-md text-xs text-stone-800 font-medium">
                    Consultando el archivo...
                  </div>
                </div>
              )}
            </div>

            <div className="p-3.5 border-t border-stone-900/15 bg-[#E8DCC5]">
              <div className="relative flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  aria-label="Escribir consulta histórica"
                  placeholder="Pregunte sobre la destreza..."
                  className="w-full min-h-[44px] bg-white/80 border border-stone-900/20 py-2.5 px-3.5 pr-12 text-sm text-stone-900 focus:outline-none focus:border-stone-900 placeholder:text-stone-600 rounded-md transition-all"
                />
                <button
                  type="button"
                  onClick={handleSend}
                  disabled={isLoading || !input.trim()}
                  aria-label="Enviar consulta"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 min-w-[38px] min-h-[38px] flex items-center justify-center rounded-md text-stone-700 hover:text-stone-900 transition-colors disabled:opacity-35 cursor-pointer"
                >
                  <span className="material-icons-outlined text-xl" aria-hidden="true">
                    send
                  </span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        ref={buttonRef}
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? 'Cerrar El Historiador' : 'Abrir El Historiador'}
        aria-expanded={isOpen}
        className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#E8DCC5] border border-gold/60 flex items-center justify-center text-stone-900 shadow-lg hover:bg-gold hover:scale-105 active:scale-95 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        <span className="material-icons-outlined text-xl md:text-2xl" aria-hidden="true">
          {isOpen ? 'close' : 'history_edu'}
        </span>
      </button>
    </div>
  );
};

export default AIHistorian;
