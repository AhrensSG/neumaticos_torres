import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, AlertTriangle, Loader2 } from 'lucide-react';
import { ChatMessage } from '../types';
import { getVirtualMechanicResponse } from '../services/geminiService';

const VirtualMechanic: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: '¡Hola! Soy el Mecánico Virtual de Neumáticos Torres. ¿Notas algún ruido extraño, vibración o problema en tu coche? Descríbemelo y te daré una primera opinión.',
      timestamp: Date.now()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = { role: 'user', text: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    // Prepare history for API
    const history = messages.map(m => ({ role: m.role, text: m.text }));
    
    try {
      const responseText = await getVirtualMechanicResponse(userMsg.text, history);
      
      const botMsg: ChatMessage = {
        role: 'model',
        text: responseText,
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      const errorMsg: ChatMessage = {
        role: 'model',
        text: 'Lo siento, he tenido un problema técnico. Por favor llama directamente al taller.',
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <section className="bg-gray-100 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
          <div className="bg-boca-blue p-6 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-white p-2 rounded-full">
                 <Bot className="text-boca-blue w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Mecánico Virtual IA</h2>
                <p className="text-boca-yellow text-xs font-medium">Diagnóstico preliminar 24/7</p>
              </div>
            </div>
            <AlertTriangle className="text-boca-yellow opacity-50 w-8 h-8" />
          </div>

          <div className="h-[400px] overflow-y-auto p-6 bg-gray-50 space-y-4">
            {messages.map((msg, idx) => (
              <div 
                key={idx} 
                className={`flex w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div 
                  className={`max-w-[80%] rounded-2xl px-5 py-3 shadow-sm ${
                    msg.role === 'user' 
                      ? 'bg-boca-blue text-white rounded-br-none' 
                      : 'bg-white text-gray-800 border border-gray-200 rounded-bl-none'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1 opacity-70 text-xs">
                    {msg.role === 'user' ? <User size={12} /> : <Bot size={12} />}
                    <span>{msg.role === 'user' ? 'Tú' : 'Mecánico Virtual'}</span>
                  </div>
                  <p className="whitespace-pre-wrap text-sm leading-relaxed">{msg.text}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start w-full">
                <div className="bg-white border border-gray-200 rounded-2xl rounded-bl-none px-5 py-4 shadow-sm flex items-center space-x-2">
                  <Loader2 className="animate-spin text-boca-blue h-4 w-4" />
                  <span className="text-gray-500 text-sm">Analizando síntomas...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 bg-white border-t border-gray-100">
             <div className="relative flex items-center">
               <input
                 type="text"
                 value={input}
                 onChange={(e) => setInput(e.target.value)}
                 onKeyDown={handleKeyPress}
                 placeholder="Describe tu problema (ej: 'Mi coche hace un ruido al frenar')..."
                 className="w-full bg-gray-100 text-gray-800 border-0 rounded-full py-3 pl-5 pr-12 focus:ring-2 focus:ring-boca-yellow focus:bg-white transition-all"
               />
               <button 
                 onClick={handleSend}
                 disabled={isLoading || !input.trim()}
                 className="absolute right-2 p-2 bg-boca-yellow text-boca-blue rounded-full hover:bg-yellow-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
               >
                 <Send size={18} />
               </button>
             </div>
             <p className="text-center text-xs text-gray-400 mt-2">
               *Este asistente usa IA. Los diagnósticos son orientativos. Consulta siempre a nuestros mecánicos reales.
             </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VirtualMechanic;