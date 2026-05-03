import API_HOST from '../config';
import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCommentDots, faTimes, faPaperPlane } from '@fortawesome/free-solid-svg-icons';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: 'Hi! Welcome to RU Novel. How can we help you today?', isBot: true },
  ]);
  const [inputValue, setInputValue] = useState('');

  const handleSend = async (e) => {
  e.preventDefault();
  if (!inputValue.trim()) return;

  const userMsg = { text: inputValue.trim(), isBot: false };
  setMessages((prev) => [...prev, userMsg]);
  setInputValue('');

  // Show a loading message
  setMessages((prev) => [...prev, { text: '...', isBot: true }]);

  try {
    const response = await fetch(`${API_HOST.replace(':5001', ':8000')}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: userMsg.text }),
    });

    const data = await response.json();

    // Replace loading message with actual response
    setMessages((prev) => [
      ...prev.slice(0, -1),
      { text: data.response || data.message || data.answer || data.reply || data.text || JSON.stringify(data), isBot: true },
    ]);
  } catch (error) {
    setMessages((prev) => [
      ...prev.slice(0, -1),
      { text: 'Error connecting to the server. Please try again.', isBot: true },
    ]);
  }
};

  return (
    <>
      {/* Chat window */}
      {isOpen && (
        <div
          className="fixed bottom-28 right-6 w-96 max-w-[calc(100vw-3rem)] h-[480px] flex flex-col z-[9999] animate-[slideUp_0.25s_ease-out]"
          style={{
            background: 'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)',
            borderRadius: '20px',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(0, 0, 0, 0.05)',
          }}
        >
          {/* Header */}
          <div
            className="px-5 py-4 rounded-t-[20px] flex justify-between items-center"
            style={{
              background: 'linear-gradient(135deg, #10b981 0%, #059669 50%, #047857 100%)',
              boxShadow: '0 4px 14px rgba(16, 185, 129, 0.4)',
            }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: 'rgba(255,255,255,0.25)' }}
              >
                <FontAwesomeIcon icon={faCommentDots} className="text-white text-lg" />
              </div>
              <div>
                <span className="font-bold text-white text-base block">RU Novel Support</span>
                <span className="text-emerald-100 text-xs">Online • Typically replies in minutes</span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-all duration-200 hover:rotate-90"
              aria-label="Close chat"
            >
              <FontAwesomeIcon icon={faTimes} />
            </button>
          </div>

          {/* Messages */}
          <div
            className="flex-1 overflow-y-auto p-5 space-y-4"
            style={{
              background: 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)',
            }}
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'} animate-[fadeIn_0.3s_ease-out]`}
              >
                <div
                  className={`max-w-[85%] px-4 py-3 text-sm leading-relaxed ${
                    msg.isBot
                      ? 'bg-white text-gray-700 rounded-2xl rounded-tl-sm shadow-sm'
                      : 'text-white rounded-2xl rounded-tr-sm'
                  }`}
                  style={
                    msg.isBot
                      ? {
                          boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
                          border: '1px solid rgba(0,0,0,0.04)',
                        }
                      : {
                          background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                          boxShadow: '0 4px 14px rgba(16, 185, 129, 0.35)',
                        }
                  }
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input area */}
          <form
            onSubmit={handleSend}
            className="p-4 rounded-b-[20px]"
            style={{
              background: 'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)',
              boxShadow: '0 -4px 20px rgba(0, 0, 0, 0.04)',
              borderTop: '1px solid rgba(0,0,0,0.06)',
            }}
          >
            <div className="flex gap-3">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 px-4 py-3 rounded-xl text-sm border-0 bg-gray-100/80 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-400/50 focus:ring-offset-1 transition-all duration-200 placeholder:text-gray-400"
              />
              <button
                type="submit"
                className="px-5 py-3 rounded-xl text-sm font-semibold text-white flex items-center gap-2 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  boxShadow: '0 4px 14px rgba(16, 185, 129, 0.4)',
                }}
              >
                <FontAwesomeIcon icon={faPaperPlane} />
                <span className="hidden sm:inline">Send</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Floating button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-16 h-16 text-white rounded-full flex items-center justify-center z-[9998] transition-all duration-300 hover:scale-110 hover:rotate-12 active:scale-95"
        style={{
          background: 'linear-gradient(135deg, #10b981 0%, #059669 50%, #047857 100%)',
          boxShadow: '0 8px 32px rgba(16, 185, 129, 0.5), 0 0 0 4px rgba(16, 185, 129, 0.15)',
        }}
        aria-label="Open chat"
      >
        <FontAwesomeIcon icon={faCommentDots} className="text-2xl" />
      </button>

      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.96);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  );
};

export default Chatbot;
