import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, X, Sparkles } from 'lucide-react';
import { getAuraReply, QUICK_QUESTIONS } from '../data/auraKnowledge';

function renderRichText(text) {
  const tokenRegex = /(https?:\/\/[^\s]+|[\w.+-]+@[\w-]+\.[\w.-]+)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    if (/^https?:\/\//.test(part)) {
      return (
        <a
          key={idx}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#ccff00] underline decoration-[#ccff00]/60 underline-offset-2 hover:text-[#d9ff33] break-all"
        >
          {part}
        </a>
      );
    }
    if (/^[\w.+-]+@[\w-]+\.[\w.-]+$/.test(part)) {
      return (
        <a
          key={idx}
          href={`mailto:${part}`}
          className="text-[#ccff00] underline decoration-[#ccff00]/60 underline-offset-2 hover:text-[#d9ff33] break-all"
        >
          {part}
        </a>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export default function AuraChatModal({ isOpen: controlledOpen, setIsOpen: setControlledOpen }) {
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const setIsOpen = setControlledOpen !== undefined ? setControlledOpen : setInternalOpen;
  const [messages, setMessages] = useState([
    {
      sender: 'aura',
      text: "Hi! I'm AURA, Pratik's AI portfolio assistant. Ask me about his 3 live AI products (SmartChat AI, NovaQuest AI, SmartHire), tech stack, Star Softech experience, B.Tech CSE education, certifications, or hiring info in English, Hindi or Hinglish!"
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = (rawText) => {
    const userText = rawText.trim();
    if (!userText || isTyping) return;

    setInput('');
    setMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setIsTyping(true);

    setTimeout(() => {
      const reply = getAuraReply(userText);
      setMessages(prev => [...prev, { sender: 'aura', text: reply }]);
      setIsTyping(false);
    }, 320);
  };

  const handleSend = (e) => {
    e?.preventDefault();
    sendMessage(input);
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
        <div className="fixed bottom-16 right-4 left-4 sm:left-auto sm:bottom-20 sm:right-6 z-50 sm:w-96 rounded-2xl bg-[#0e0e11] border border-white/10 shadow-2xl overflow-hidden flex flex-col h-[70vh] max-h-[500px] animate-fade-in backdrop-blur-2xl">
          {/* Header */}
          <div className="p-4 bg-neutral-900/90 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#ccff00]/15 flex items-center justify-center text-[#ccff00]">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-white tracking-wide">AURA AI Assistant</div>
                <div className="text-[10px] text-neutral-400 font-mono">Portfolio Knowledge • Active</div>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              aria-label="Close AURA chat"
              className="p-1 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs leading-relaxed">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`p-3 rounded-xl max-w-[88%] whitespace-pre-line ${
                  m.sender === 'user'
                    ? 'bg-[#ccff00] text-black font-medium'
                    : 'bg-neutral-800/80 text-neutral-200 border border-white/5'
                }`}>
                  {m.sender === 'aura' ? renderRichText(m.text) : m.text}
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

          {/* Quick Question Chips */}
          <div className="px-3 py-2 bg-neutral-900/60 border-t border-white/5 flex items-center gap-1.5 overflow-x-auto">
            {QUICK_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendMessage(q)}
                className="flex-shrink-0 px-2.5 py-1 rounded-full text-[11px] font-mono bg-white/5 hover:bg-[#ccff00] text-neutral-300 hover:text-black border border-white/10 hover:border-[#ccff00] transition-colors cursor-pointer whitespace-nowrap"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <form onSubmit={handleSend} className="p-3 bg-neutral-900/80 border-t border-white/10 flex items-center gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, stack, experience..."
              className="flex-1 bg-black/60 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#ccff00]"
            />
            <button type="submit" aria-label="Send message" className="p-2 rounded-xl bg-[#ccff00] text-black hover:bg-[#b8e600] transition-colors cursor-pointer">
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
