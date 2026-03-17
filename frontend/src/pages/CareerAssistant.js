import React, { useState, useEffect, useRef, useCallback } from 'react';
import api from '../utils/api';

const colors = {
  primary: '#6366f1',
  secondary: '#8b5cf6',
};

const SESSION_ID = Math.random().toString(36).substring(2, 11);

const QUICK_QUESTIONS = [
  'How to prepare for DSA interviews?',
  'Give me resume writing tips',
  'How to crack system design rounds?',
  'What skills are in demand for SDE roles?',
  'Tips for group discussion rounds',
];

const s = {
  page: { padding: '32px 20px', maxWidth: 900, margin: '0 auto' },
  title: { fontSize: 26, fontWeight: 700, color: '#1e293b', marginBottom: 6 },
  subtitle: { fontSize: 14, color: '#6b7280', marginBottom: 24 },
  chatContainer: {
    background: '#fff', borderRadius: 16,
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)', overflow: 'hidden',
    display: 'flex', flexDirection: 'column', height: '70vh',
  },
  chatHeader: {
    background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`,
    padding: '16px 24px',
    display: 'flex', alignItems: 'center', gap: 12,
  },
  avatarBot: {
    width: 40, height: 40, borderRadius: '50%',
    background: 'rgba(255,255,255,0.2)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 20,
  },
  chatHeaderText: { color: '#fff' },
  chatHeaderName: { fontWeight: 700, fontSize: 15, marginBottom: 2 },
  chatHeaderStatus: { fontSize: 11, opacity: 0.8 },
  messages: {
    flex: 1, overflowY: 'auto', padding: '20px',
    display: 'flex', flexDirection: 'column', gap: 12,
  },
  msgRow: (isUser) => ({
    display: 'flex', justifyContent: isUser ? 'flex-end' : 'flex-start',
    alignItems: 'flex-end', gap: 8,
  }),
  bubble: (isUser) => ({
    maxWidth: '72%',
    padding: '10px 14px',
    borderRadius: isUser ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
    background: isUser
      ? `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`
      : '#f1f5f9',
    color: isUser ? '#fff' : '#1e293b',
    fontSize: 14,
    lineHeight: 1.6,
    boxShadow: '0 2px 4px rgba(0,0,0,0.06)',
    whiteSpace: 'pre-wrap',
    wordBreak: 'break-word',
  }),
  avatar: (isUser) => ({
    width: 30, height: 30, borderRadius: '50%',
    background: isUser ? colors.primary : '#e2e8f0',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 14, flexShrink: 0,
  }),
  typingDot: {
    display: 'inline-block', width: 8, height: 8,
    borderRadius: '50%', background: '#94a3b8', margin: '0 2px',
  },
  inputArea: { padding: '12px 16px', borderTop: '1px solid #f1f5f9', background: '#fafafa' },
  inputRow: { display: 'flex', gap: 10, alignItems: 'flex-end' },
  input: {
    flex: 1, padding: '10px 16px',
    border: '1.5px solid #e5e7eb', borderRadius: 24,
    fontSize: 14, color: '#1f2937', background: '#fff',
    resize: 'none', fontFamily: 'inherit', maxHeight: 100, overflowY: 'auto',
  },
  sendBtn: (disabled) => ({
    width: 44, height: 44, borderRadius: '50%',
    background: disabled ? '#e5e7eb' : `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`,
    color: disabled ? '#94a3b8' : '#fff',
    border: 'none', cursor: disabled ? 'not-allowed' : 'pointer',
    fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center',
    flexShrink: 0, transition: 'all 0.2s',
  }),
  quickBtns: { display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 },
  quickBtn: {
    padding: '5px 12px', borderRadius: 16, fontSize: 12,
    background: '#f1f5f9', color: '#374151', border: '1px solid #e2e8f0',
    cursor: 'pointer', transition: 'all 0.15s', fontWeight: 500,
  },
};

function TypingIndicator() {
  return (
    <div style={s.msgRow(false)}>
      <div style={s.avatar(false)}>🤖</div>
      <div style={{ ...s.bubble(false), padding: '12px 18px' }}>
        <style>{`
          @keyframes bounce {
            0%, 60%, 100% { transform: translateY(0); }
            30% { transform: translateY(-6px); }
          }
        `}</style>
        {[0, 1, 2].map((i) => (
          <span key={i} style={{
            ...s.typingDot,
            animation: `bounce 1s infinite ${i * 0.15}s`,
            display: 'inline-block',
          }} />
        ))}
      </div>
    </div>
  );
}

export default function CareerAssistant() {
  const [messages, setMessages] = useState([
    {
      id: 0,
      role: 'assistant',
      content: "Hello! I'm your AI Career Assistant 🤖\n\nI can help you with:\n• Interview preparation strategies\n• Resume and portfolio tips\n• Career roadmap guidance\n• Skill gap analysis insights\n• Placement drive preparation\n\nWhat would you like to know today?",
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading, scrollToBottom]);

  const sendMessage = useCallback(async (text) => {
    const msg = text?.trim() || input.trim();
    if (!msg || loading) return;

    const userMsg = { id: Date.now(), role: 'user', content: msg };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await api.post('/chat/send', { message: msg, sessionId: SESSION_ID });
      const reply = res.data?.reply || res.data?.message || res.data?.response || 'Sorry, I could not process that.';
      setMessages((prev) => [...prev, { id: Date.now() + 1, role: 'assistant', content: reply }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: 'assistant',
          content: '⚠️ I encountered an error. Please try again.',
        },
      ]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }, [input, loading]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div style={s.page}>
      <h1 style={s.title}>🤖 Career Assistant</h1>
      <p style={s.subtitle}>Your AI-powered career advisor for placement preparation</p>

      {/* Quick Questions */}
      <div style={s.quickBtns}>
        {QUICK_QUESTIONS.map((q, i) => (
          <button
            key={i}
            style={s.quickBtn}
            onClick={() => sendMessage(q)}
            disabled={loading}
          >
            {q}
          </button>
        ))}
      </div>

      <div style={s.chatContainer}>
        {/* Header */}
        <div style={s.chatHeader}>
          <div style={s.avatarBot}>🤖</div>
          <div style={s.chatHeaderText}>
            <div style={s.chatHeaderName}>Grow AI Assistant</div>
            <div style={s.chatHeaderStatus}>● Online · Ready to help</div>
          </div>
        </div>

        {/* Messages */}
        <div style={s.messages}>
          {messages.map((msg) => (
            <div key={msg.id} style={s.msgRow(msg.role === 'user')}>
              {msg.role === 'assistant' && <div style={s.avatar(false)}>🤖</div>}
              <div style={s.bubble(msg.role === 'user')}>{msg.content}</div>
              {msg.role === 'user' && <div style={s.avatar(true)}>👤</div>}
            </div>
          ))}
          {loading && <TypingIndicator />}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div style={s.inputArea}>
          <div style={s.inputRow}>
            <textarea
              ref={inputRef}
              style={s.input}
              placeholder="Ask me anything about placements, interviews, or career tips..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={1}
              disabled={loading}
            />
            <button
              style={s.sendBtn(!input.trim() || loading)}
              onClick={() => sendMessage()}
              disabled={!input.trim() || loading}
            >
              ➤
            </button>
          </div>
          <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 6, textAlign: 'center' }}>
            Press Enter to send · Shift+Enter for new line
          </div>
        </div>
      </div>
    </div>
  );
}
