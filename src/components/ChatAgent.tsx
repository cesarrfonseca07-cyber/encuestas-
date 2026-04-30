import React, { useState, useRef, useEffect } from 'react';
import { Send, Terminal, X, Minimize2, Maximize2, Loader2, Bot } from 'lucide-react';
import { askAgent } from '../services/geminiService';
import ReactMarkdown from 'react-markdown';

const ChatAgent: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'model'; content: string }[]>([
    { role: 'model', content: 'SYSTEM_READY: Terminal de consulta R-Analytics activa. ¿Qué dato estadístico desea verificar?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await askAgent(userMessage, messages);
      setMessages(prev => [...prev, { role: 'model', content: response || "NO_DATA_RETURNED" }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', content: "ERROR_SYSTEM_TIMEOUT: Fallo en la conexión con el núcleo de inteligencia." }]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-12 right-12 p-4 bg-brand-ink text-brand-bg rounded-none border border-brand-ink shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all z-[100] flex items-center gap-3 font-mono font-bold text-xs uppercase"
      >
        <Terminal size={18} />
        Consul-Terminal_v1.0
      </button>
    );
  }

  return (
    <div className={`fixed bottom-12 right-12 w-96 bg-brand-bg border-[4px] border-brand-ink shadow-[8px_8px_0px_0px_rgba(20,20,20,1)] flex flex-col z-[100] transition-all ${isMinimized ? 'h-14' : 'h-[500px]'}`}>
      {/* Header */}
      <div className="bg-brand-ink p-3 flex justify-between items-center text-white shrink-0 cursor-default" onDoubleClick={() => setIsMinimized(!isMinimized)}>
        <div className="flex items-center gap-2">
          <Bot size={14} className="text-blue-400" />
          <span className="text-[10px] font-mono font-bold tracking-widest uppercase">Agent_Query_System // 0x42A</span>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => setIsMinimized(!isMinimized)} className="hover:text-blue-400">
            {isMinimized ? <Maximize2 size={12} /> : <Minimize2 size={12} />}
          </button>
          <button onClick={() => setIsOpen(false)} className="hover:text-red-500">
            <X size={14} />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 font-mono text-[11px] bg-brand-secondary/30">
            {messages.map((msg, i) => (
              <div key={i} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div className={`max-w-[85%] p-3 border border-brand-ink ${msg.role === 'user' ? 'bg-brand-secondary text-brand-ink' : 'bg-white text-brand-ink shadow-[2px_2px_0px_0px_#141414]'}`}>
                  <div className="prose-industrial">
                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                  </div>
                </div>
                <span className="text-[8px] opacity-40 mt-1 uppercase tracking-tighter">
                  {msg.role === 'user' ? 'CLIENT_USER' : 'ANALYTICS_CORE'} // {new Date().toLocaleTimeString()}
                </span>
              </div>
            ))}
            {isLoading && (
              <div className="flex items-center gap-2 text-blue-600 animate-pulse text-[10px]">
                <Loader2 size={12} className="animate-spin" />
                PROCESANDO_CONSULTA...
              </div>
            )}
            <div ref={scrollRef} />
          </div>

          {/* Input */}
          <div className="p-3 border-t border-brand-ink bg-white shrink-0">
            <div className="flex border border-brand-ink">
              <input 
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="[ESCRIBA_CONSULTA_AQUÍ]"
                className="flex-1 p-2 outline-none font-mono text-xs uppercase"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="p-2 bg-brand-ink text-brand-bg hover:bg-brand-ink/90 disabled:opacity-50"
              >
                <Send size={14} />
              </button>
            </div>
            <div className="mt-2 text-[8px] opacity-30 font-mono tracking-widest text-center">
              SYSTEM_LATENCY: 42ms // SECURE_ENCRYPTION_ACTIVE
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ChatAgent;
