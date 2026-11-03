import React, { useState } from 'react';
import { MessageCircle, X, Send, Bot, Phone, ShieldCheck, ArrowRight } from 'lucide-react';

export const FloatingHelpDesk: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ sender: 'bot' | 'user'; text: string }>>([
    {
      sender: 'bot',
      text: 'Namaste! 👋 Welcome to Recykal. How can we assist your circular economy or EPR compliance goals today?',
    },
  ]);
  const [inputText, setInputText] = useState('');

  const quickPrompts = [
    'How do I calculate our EPR target?',
    'Buy rPET flakes on Marketplace',
    'How does Kedarnath DRS work?',
    'Contact Recykal helpline',
  ];

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    setMessages((prev) => [...prev, { sender: 'user', text }]);
    setInputText('');

    setTimeout(() => {
      let botReply =
        'Thank you for reaching out! Our circular economy specialist is reviewing your query. You can also directly call our toll-free enterprise desk at +91 73373 34999.';

      if (text.toLowerCase().includes('epr')) {
        botReply =
          'Under CPCB rules, Recykal helps you meet statutory recycling quotas across Categories I, II, III & IV with 100% audit-proof digital credits. Check out our interactive EPR calculator above!';
      } else if (text.toLowerCase().includes('rpet') || text.toLowerCase().includes('market')) {
        botReply =
          'Our B2B marketplace features certified hot-washed rPET flakes (>99.5% purity) and PCR pellets from audited recyclers across Gujarat, Maharashtra, and Telangana with automated GST invoicing.';
      } else if (text.toLowerCase().includes('drs') || text.toLowerCase().includes('kedarnath')) {
        botReply =
          'Recykal DRS deployed dynamic serialized QR codes on over 2.5 million containers in Kedarnath, achieving a 98% return rate with instant UPI refunds to pilgrims!';
      }

      setMessages((prev) => [...prev, { sender: 'bot', text: botReply }]);
    }, 700);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {isOpen ? (
        <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-80 sm:w-96 overflow-hidden flex flex-col h-[460px] animate-in slide-in-from-bottom-6 duration-200">
          {/* Header */}
          <div className="bg-recykal-forest text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-xs">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">
                  Recykal Assistant
                </h4>
                <div className="text-[10px] text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  Online • Circular Desk
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white p-1 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50 text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl p-3 leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-recykal-500 text-white rounded-br-none shadow-xs'
                      : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none shadow-xs'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {/* Quick Prompts */}
            {messages.length < 3 && (
              <div className="pt-2 space-y-1.5">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Quick Inquiries:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {quickPrompts.map((q, i) => (
                    <button
                      key={i}
                      onClick={() => handleSend(q)}
                      className="text-[11px] bg-white border border-slate-200 hover:border-emerald-400 text-slate-700 hover:text-recykal-600 px-2.5 py-1 rounded-full transition-colors text-left"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Input Box */}
          <div className="p-3 bg-white border-t border-slate-200">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(inputText);
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Ask about scrap, EPR, or DRS..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-1 px-3 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-1 focus:ring-recykal-500"
              />
              <button
                type="submit"
                className="w-8 h-8 rounded-xl bg-recykal-500 hover:bg-recykal-600 text-white flex items-center justify-center transition-colors flex-shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 rounded-full bg-recykal-500 hover:bg-recykal-600 text-white flex items-center justify-center shadow-xl shadow-recykal-500/30 hover:scale-105 transition-all group"
          aria-label="Open Recykal Assistant"
        >
          <MessageCircle className="w-6 h-6 group-hover:rotate-12 transition-transform" />
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-400 rounded-full border-2 border-white" />
        </button>
      )}
    </div>
  );
};
