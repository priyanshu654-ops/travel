'use client';

import React, { useState } from 'react';

interface Message {
  sender: 'user' | 'bot';
  text: string;
}

export default function UttarakhandTourismBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { sender: 'bot', text: 'Namaste! 👋 I\'m your Uttarakhand Tourism Assistant. Ask me anything about places, routes, weather, treks, temples, hotels, or travel tips!' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendToGemini = async (userText: string) => {
    try {
      setLoading(true);
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.NEXT_PUBLIC_GEMINI_API_KEY}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: userText }] }]
          })
        }
      );
      const data = await response.json();
      return data?.candidates?.[0]?.content?.parts?.[0]?.text || 'Sorry, I couldn\'t understand. Please try again.';
    } catch (err) {
      return 'Oops! Something went wrong.';
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: Message = { sender: 'user', text: input };
    setMessages((prev) => [...prev, userMsg]);

    const botReply = await sendToGemini(input);

    setMessages((prev) => [...prev, { sender: 'bot', text: botReply }]);
    setInput('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: '#2E8B57',
            color: 'white',
            border: 'none',
            cursor: 'pointer',
            fontSize: '24px',
            boxShadow: '0px 4px 15px rgba(0,0,0,0.2)',
            zIndex: 1000,
          }}
        >
          💬
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div
          style={{
            position: 'fixed',
            bottom: '80px',
            right: '20px',
            width: '350px',
            height: '500px',
            borderRadius: '16px',
            background: 'white',
            boxShadow: '0px 4px 15px rgba(0,0,0,0.2)',
            display: 'flex',
            flexDirection: 'column',
            zIndex: 1000,
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: '15px',
              background: '#2E8B57',
              color: 'white',
              borderRadius: '16px 16px 0 0',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <h3 style={{ margin: 0, fontSize: '16px' }}>🌄 Uttarakhand Tourism Chatbot</h3>
            <button
              onClick={() => setIsOpen(false)}
              style={{
                background: 'none',
                border: 'none',
                color: 'white',
                fontSize: '18px',
                cursor: 'pointer',
              }}
            >
              ×
            </button>
          </div>

          {/* Chat Box */}
          <div
            style={{
              flex: 1,
              padding: '10px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            {messages.map((m, i) => (
              <div
                key={i}
                style={{
                  padding: '10px',
                  maxWidth: '80%',
                  borderRadius: '10px',
                  fontSize: '14px',
                  alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start',
                  background: m.sender === 'user' ? '#DCF8C6' : '#EEE',
                }}
              >
                {m.text}
              </div>
            ))}
            {loading && <div style={{ fontStyle: 'italic', color: '#555' }}>Typing...</div>}
          </div>

          {/* Input Row */}
          <div
            style={{
              padding: '10px',
              borderTop: '1px solid #ccc',
              display: 'flex',
              gap: '10px',
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask about places, routes, treks..."
              style={{
                flex: 1,
                padding: '10px',
                borderRadius: '10px',
                border: '1px solid #ccc',
              }}
            />
            <button
              onClick={handleSend}
              style={{
                padding: '10px 16px',
                borderRadius: '10px',
                border: 'none',
                background: '#2E8B57',
                color: 'white',
                cursor: 'pointer',
              }}
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}
