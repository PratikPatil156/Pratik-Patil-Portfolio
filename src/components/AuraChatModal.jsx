import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, X, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function AuraChatModal({ isOpen: controlledOpen, setIsOpen: setControlledOpen }) {
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const setIsOpen = setControlledOpen !== undefined ? setControlledOpen : setInternalOpen;
  const [messages, setMessages] = useState([
    {
      sender: 'aura',
      text: "Hi! I'm AURA, Pratik's AI assistant powered by his NovaQuest RAG architecture. Ask me anything about Pratik's full-stack projects, FastAPI & React experience, or hiring details in English, Hindi or Hinglish!"
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (e) => {
    e?.preventDefault();
    if (!input.trim()) return;

    const userText = input.trim();
    setInput('');
    setMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setIsTyping(true);

    setTimeout(() => {
      const lower = userText.toLowerCase();
      let reply = '';

      if (lower.includes('project') || lower.includes('smarthire') || lower.includes('youtube') || lower.includes('agent') || lower.includes('greenclassify') || lower.includes('restaurant')) {
        reply = "Pratik built 7 flagship projects: 'SmartHire Enterprise' (ATS resume scoring), 'NovaQuest AI' (multilingual RAG), 'YouTube AI Agent' (timestamped video RAG), 'AI Blog Generation Agent' (LangGraph Orchestrator-Worker), 'SmartChat AI' (stateful agent with tool calling), 'GreenClassify' (CNN vegetable vision with 99.8% accuracy), and 'Restaurant Recommendation System' (TF-IDF & Cosine Similarity). He also worked on Champion XI, Salana Pay, and Aanchal during his 11-month internship at Star Softech.";
      } else if (lower.includes('skill') || lower.includes('stack')) {
        reply = "Pratik's core stack: Python, FastAPI, React.js, Tailwind CSS, LangChain, LangGraph, MCP, LangSmith, TensorFlow, CNN, ChromaDB, FAISS, Groq API, SQLite, MySQL, PostgreSQL, Docker, and Git.";
      } else if (lower.includes('experience') || lower.includes('intern') || lower.includes('star softech') || lower.includes('champion') || lower.includes('salana') || lower.includes('aanchal')) {
        reply = "Pratik has 11 months of internship experience as Junior Software Intern at Star Softech (Sep 2025 – Jul 2026) in Hubli, Karnataka. He built the Aanchal Jewellery platform (https://aanchaljewellery.com/) end-to-end and also contributed to Champion XI and Salana Pay using React.js, Tailwind CSS, FastAPI REST APIs, and MySQL.";
      } else if (lower.includes('contact') || lower.includes('hire') || lower.includes('email')) {
        reply = `You can reach Pratik directly at ${personalInfo.email} or call/WhatsApp +91 8767182863. He is an immediate joiner!`;
      } else if (lower.includes('kya') || lower.includes('kaise') || lower.includes('hai')) {
        reply = "Pratik ek Python Full Stack & Generative AI Developer hain jinhone Star Softech me 11 months internship ki hai aur SmartHire Enterprise, NovaQuest AI, YouTube AI Agent, LangGraph Blog Agent, SmartChat AI, GreenClassify aur Restaurant Recommendation System jaise 7 flagship projects banaye hain. Aap unhe pratikarjunpatil2863@gmail.com par contact kar sakte hain!";
      } else {
        reply = `Pratik Patil is a Python Full Stack & AI Developer specializing in FastAPI, React.js, LangGraph, Deep Learning, and RAG architectures. Check out the Projects section or reach out at ${personalInfo.email}!`;
      }

      setMessages(prev => [...prev, { sender: 'aura', text: reply }]);
      setIsTyping(false);
    }, 400);
  };

  return (
    <>
      {/* Floating Pill Trigger Widget */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 sm:gap-2.5 px-3 py-2 sm:px-4 sm:py-2.5 rounded-full bg-[#11131a]/90 border border-white/15 hover:border-[#ccff00]/60 text-white shadow-2xl backdrop-blur-xl transition-all duration-300 group hover:scale-105"
          aria-label="Chat with AURA"
        >
          <div className="w-6 h-6 rounded-full bg-[#ccff00]/20 flex items-center justify-center text-[#ccff00]">
            <Bot className="w-3.5 h-3.5" />
          </div>
          <span className="text-xs font-semibold tracking-wider font-display">
            <span className="hidden sm:inline">Chat with </span>
            <strong className="text-[#ccff00]">AURA</strong>
          </span>
          <span className="w-2 h-2 rounded-full bg-[#ccff00] shadow-[0_0_8px_#ccff00] animate-pulse"></span>
        </button>
      </div>

      {/* Interactive Chat Popup */}
      {isOpen && (
        <div className="fixed bottom-16 right-4 left-4 sm:left-auto sm:bottom-20 sm:right-6 z-50 sm:w-96 rounded-2xl bg-[#0e0e11] border border-white/10 shadow-2xl overflow-hidden flex flex-col h-[65vh] max-h-[460px] animate-fade-in backdrop-blur-2xl">
          {/* Header */}
          <div className="p-4 bg-neutral-900/90 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#ccff00]/15 flex items-center justify-center text-[#ccff00]">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-white tracking-wide">AURA AI Assistant</div>
                <div className="text-[10px] text-neutral-400 font-mono">NovaQuest RAG • Active</div>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs leading-relaxed">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`p-3 rounded-xl max-w-[85%] ${
                  m.sender === 'user'
                    ? 'bg-[#ccff00] text-black font-medium'
                    : 'bg-neutral-800/80 text-neutral-200 border border-white/5'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="text-[11px] text-neutral-500 font-mono flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#ccff00] animate-ping"></span>
                <span>AURA is searching knowledge chunks...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSend} className="p-3 bg-neutral-900/80 border-t border-white/10 flex items-center gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about skills, projects or experience..."
              className="flex-1 bg-black/60 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#ccff00]"
            />
            <button type="submit" className="p-2 rounded-xl bg-[#ccff00] text-black hover:bg-[#b8e600] transition-colors">
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
