import React, { useState, useEffect, useRef } from 'react';
import { Send, Terminal, X, Code2, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { GoogleGenerativeAI } from '@google/generative-ai';

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef(null);
  
  const [messages, setMessages] = useState([
    { 
      role: 'model', 
      content: "Olá! Sou o **Mestre do Frontend**. Como posso ajudar?", 
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
    }
  ]);


  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isLoading]);

  const handleSend = async (e) => {
    if (e) e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userText = input.trim();
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setMessages(prev => [...prev, { role: 'user', content: userText, time }]);
    setInput('');
    setIsLoading(true);

    try {
      // 1. Verificação da Chave dentro da função para evitar crash no boot
      const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
      
      if (!API_KEY) {
        throw new Error("Chave VITE_GEMINI_API_KEY não encontrada no .env");
      }

      const genAI = new GoogleGenerativeAI(API_KEY);
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

      // 2. Formatação rigorosa do histórico
      const history = messages.map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }],
      }));

      const chat = model.startChat({ history });
      const result = await chat.sendMessage(userText);
      const response = await result.response;
      
      setMessages(prev => [...prev, { 
        role: 'model', 
        content: response.text(), 
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
      }]);

    } catch (error) {
      console.error("Erro no Chatbot:", error);
      setMessages(prev => [...prev, { 
        role: 'model', 
        content: " **Erro de Configuração:** Verifique se sua chave no `.env` começa com `VITE_` e se você reiniciou o servidor.", 
        time: "Agora" 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-9999 font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="w-87.5 sm:w-105 h-137.5 bg-white border border-slate-200 rounded-3xl shadow-2xl flex flex-col overflow-hidden mb-4"
          >
            {/* Header */}
            <header className="bg-slate-900 p-4 text-white flex justify-between items-center shadow-lg">
              <div className="flex items-center gap-3">
                <div className="bg-[#9942f0] p-2 rounded-xl">
                  <Code2 size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-sm tracking-tight">Mestre do Frontend</h3>
                  <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">IA Ativa</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:bg-slate-800 p-2 rounded-full transition-colors">
                <X size={20}/>
              </button>
            </header>

            {/* Chat */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-4 rounded-2xl text-sm shadow-sm ${
                    msg.role === 'user' 
                    ? 'bg-[#9942f0] text-white rounded-tr-none' 
                    : 'bg-white border border-slate-100 text-slate-800 rounded-tl-none'
                  }`}>
                    <div className="prose prose-sm max-w-none">
                       <ReactMarkdown>{msg.content}</ReactMarkdown>
                    </div>
                    <span className="text-[9px] opacity-50 mt-2 block">{msg.time}</span>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex items-center gap-2 text-slate-400 text-xs animate-pulse">
                  <Loader2 size={14} className="animate-spin" />
                  pensando...
                </div>
              )}
            </div>

            {/* Input */}
            <form onSubmit={handleSend} className="p-4 bg-white border-t border-slate-100 flex gap-2">
              <input 
                className="flex-1 bg-slate-100 p-3 rounded-2xl outline-none text-sm focus:ring-2 focus:ring-[#9942f0]/20 transition-all"
                value={input} 
                onChange={(e) => setInput(e.target.value)}
                placeholder="Escreva a sua dúvida..."
              />
              <button 
                type="submit" 
                disabled={isLoading || !input.trim()} 
                className="bg-[#9942f0] text-white p-3 rounded-2xl hover:opacity-90 disabled:opacity-50 transition-all shadow-md active:scale-95"
              >
                <Send size={20}/>
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-[#9942f0] rounded-full flex items-center justify-center text-white shadow-2xl hover:scale-110 active:scale-90 transition-all border-4 border-white"
      >
        {isOpen ? <X size={28}/> : <Code2 size={28}/>}
      </button>
    </div>
  );
}

export default Chatbot;