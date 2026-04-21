import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { motion, AnimatePresence } from 'motion/react';
import { Send, User, Bot, Sparkles, X } from 'lucide-react';

interface Message {
  role: 'user' | 'model';
  content: string;
}

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const MentorChat: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', content: "Hello! I am your Nursing Mentor. I can help you with hospital ward questions or midwifery study tips. What would you like to talk about today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [...messages, { role: 'user', content: userMessage }].map(m => ({
          role: m.role,
          parts: [{ text: m.content }]
        })),
        config: {
          systemInstruction: "You are a friendly and helpful Senior Nursing Mentor for GNM (General Nursing and Midwifery) students. Use simple and clear English. Give advice about hospital ward work, patient safety, medicine doses, and midwifery care. Be supportive and encourage safe medical practices.",
        }
      });

      const modelResponse = response.text || "Sorry, bit of a problem with the internet. Can you try again?";
      setMessages(prev => [...prev, { role: 'model', content: modelResponse }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', content: "Something went wrong. Please check your internet and try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className="fixed bottom-8 right-8 w-[420px] h-[650px] max-w-[95vw] bg-dark-card border border-white/10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.8)] flex flex-col z-50 overflow-hidden rounded-[2rem]"
    >
      <div className="glass p-6 flex justify-between items-center border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />
          <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-zinc-100">Mentor AI</span>
        </div>
        <button onClick={onClose} className="text-zinc-500 hover:text-white transition-colors">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 font-serif italic text-zinc-300">
        <AnimatePresence>
          {messages.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[90%] p-4 rounded-2xl border ${m.role === 'user' ? 'bg-white/5 border-white/5' : 'bg-gold/5 border-gold/10'}`}>
                <div className="flex items-center gap-2 mb-2 opacity-40">
                  <span className="text-[9px] uppercase tracking-widest font-sans font-bold">{m.role === 'user' ? 'Student' : 'Mentor'}</span>
                </div>
                <p className="text-[15px] leading-relaxed italic">{m.content}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {isLoading && (
          <div className="flex justify-start">
            <div className="p-4 rounded-2xl border border-gold/10 bg-gold/5 animate-pulse">
              <span className="text-[10px] uppercase tracking-widest text-gold font-bold font-sans">Synthesizing perspective...</span>
            </div>
          </div>
        )}
      </div>

      <div className="p-6 border-t border-white/5 glass">
        <div className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Introduce an inquiry..."
            className="flex-1 bg-white/5 border border-white/10 rounded-xl p-4 text-sm focus:outline-none focus:border-gold/50 text-white placeholder:text-zinc-600 transition-all"
          />
          <button
            onClick={handleSend}
            disabled={isLoading}
            className="p-4 bg-gold text-dark-bg rounded-xl hover:opacity-90 transition-all disabled:opacity-50"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
