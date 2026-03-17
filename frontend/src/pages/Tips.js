import React, { useState, useEffect } from 'react';
import api from '../utils/api';

const colors = {
  primary: '#6366f1',
  secondary: '#8b5cf6',
  success: '#10b981',
  danger: '#ef4444',
  warning: '#f59e0b',
  info: '#3b82f6',
};

const CATEGORIES = ['All', 'Coding', 'Aptitude', 'Interview', 'Resume', 'Communication', 'Problem-Solving'];

const CAT_COLORS = {
  Coding: colors.primary,
  Aptitude: colors.warning,
  Interview: colors.success,
  Resume: colors.info,
  Communication: '#ec4899',
  'Problem-Solving': colors.danger,
  All: '#6b7280',
};

const DIFF_COLORS = {
  beginner: colors.success,
  intermediate: colors.warning,
  advanced: colors.danger,
};

const s = {
  page: { padding: '32px 20px', maxWidth: 1000, margin: '0 auto' },
  title: { fontSize: 26, fontWeight: 700, color: '#1e293b', marginBottom: 6 },
  subtitle: { fontSize: 14, color: '#6b7280', marginBottom: 24 },
  tabs: { display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 24 },
  tab: (active, color) => ({
    padding: '8px 16px',
    borderRadius: 20,
    fontSize: 13,
    fontWeight: active ? 600 : 400,
    background: active ? color : '#fff',
    color: active ? '#fff' : '#374151',
    border: `1.5px solid ${active ? color : '#e5e7eb'}`,
    cursor: 'pointer',
    transition: 'all 0.2s',
  }),
  card: {
    background: '#fff', borderRadius: 12, padding: '0',
    boxShadow: '0 4px 6px rgba(0,0,0,0.07)', border: '1px solid #f1f5f9',
    marginBottom: 12, overflow: 'hidden',
  },
  cardHeader: (color) => ({
    padding: '14px 20px',
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    cursor: 'pointer', borderLeft: `4px solid ${color}`,
  }),
  cardTitle: { fontSize: 14, fontWeight: 600, color: '#1e293b', flex: 1, marginRight: 12 },
  badges: { display: 'flex', gap: 6, alignItems: 'center' },
  badge: (color) => ({
    display: 'inline-block', background: `${color}18`, color,
    padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600,
  }),
  cardBody: { padding: '16px 20px', borderTop: '1px solid #f1f5f9', background: '#fafafa' },
  content: { fontSize: 13, color: '#374151', lineHeight: 1.7 },
  chevron: (open) => ({
    fontSize: 12, color: '#94a3b8', transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
    transition: 'transform 0.2s',
  }),
  spinner: {
    display: 'inline-block', width: 24, height: 24,
    border: '2px solid #e5e7eb', borderTop: `2px solid ${colors.primary}`,
    borderRadius: '50%', animation: 'spin 0.8s linear infinite', verticalAlign: 'middle',
  },
  empty: { textAlign: 'center', color: '#94a3b8', fontSize: 14, padding: 40 },
};

function TipCard({ tip }) {
  const [open, setOpen] = useState(false);
  const catColor = CAT_COLORS[tip.category] || colors.primary;
  const diffColor = DIFF_COLORS[tip.difficulty] || colors.info;

  return (
    <div style={s.card}>
      <div style={s.cardHeader(catColor)} onClick={() => setOpen((o) => !o)}>
        <div style={s.cardTitle}>{tip.title}</div>
        <div style={s.badges}>
          <span style={s.badge(catColor)}>{tip.category}</span>
          {tip.difficulty && (
            <span style={s.badge(diffColor)}>{tip.difficulty}</span>
          )}
          <span style={s.chevron(open)}>▼</span>
        </div>
      </div>
      {open && (
        <div style={s.cardBody}>
          <div style={s.content}>{tip.content}</div>
        </div>
      )}
    </div>
  );
}

// Fallback tips if API has no data
const FALLBACK_TIPS = [
  { title: 'Master DSA Fundamentals', category: 'Coding', difficulty: 'beginner', content: 'Start with arrays, strings, linked lists, stacks, and queues. Practice 2-3 problems per topic daily on LeetCode or HackerRank. Focus on understanding patterns, not memorizing solutions.' },
  { title: 'Time Complexity Analysis', category: 'Coding', difficulty: 'intermediate', content: 'Learn Big O notation thoroughly. For every solution, analyze time and space complexity. Interviewers almost always ask you to optimize. Aim for O(n) or O(n log n) solutions.' },
  { title: 'Solve Aptitude with Shortcuts', category: 'Aptitude', difficulty: 'beginner', content: 'Learn Vedic math shortcuts for arithmetic. Focus on profit/loss, time-speed-distance, permutations, and data interpretation. Solve at least 20 questions daily from RS Aggarwal.' },
  { title: 'STAR Method for Interviews', category: 'Interview', difficulty: 'beginner', content: 'Use Situation, Task, Action, Result format for behavioral questions. Prepare 5-6 stories from your projects and internships. Practice answering: "Tell me about yourself", "Greatest challenge", "Team conflict".' },
  { title: 'ATS-Friendly Resume', category: 'Resume', difficulty: 'beginner', content: 'Use simple formatting — no tables or graphics. Include keywords from the job description. Quantify achievements: "Improved API response time by 40%". Keep it one page for < 5 years experience.' },
  { title: 'Active Listening in Interviews', category: 'Communication', difficulty: 'beginner', content: 'Pause before answering. Clarify questions by rephrasing: "So you want me to...?". Maintain eye contact. Speak slowly and clearly. It\'s okay to say "Let me think for a moment."' },
  { title: 'Break Down Complex Problems', category: 'Problem-Solving', difficulty: 'intermediate', content: 'Use the UMPIRE method: Understand, Match, Plan, Implement, Review, Evaluate. Always clarify edge cases upfront. Start with brute force, then optimize. Think out loud — interviewers value your thought process.' },
  { title: 'Dynamic Programming Patterns', category: 'Coding', difficulty: 'advanced', content: 'Identify overlapping subproblems and optimal substructure. Common patterns: 1D/2D DP, knapsack, LCS, LIS, matrix chain. Practice top-down (memoization) then convert to bottom-up (tabulation).' },
  { title: 'GitHub Portfolio Tips', category: 'Resume', difficulty: 'intermediate', content: 'Pin your 4-6 best projects. Write clear README files with problem statement, tech stack, demo link, and screenshots. Aim for daily green contributions. Contribute to open source projects.' },
  { title: 'Negotiating Your Offer', category: 'Interview', difficulty: 'advanced', content: 'Research market rates on Glassdoor and LinkedIn. Never accept on the spot — ask for time to consider. Counter with data: "Based on my research and skills, I was expecting X." Consider total comp, not just base.' },
];

export default function Tips() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [tips, setTips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/tips')
      .then((res) => {
        const data = res.data?.tips || res.data || [];
        setTips(data.length > 0 ? data : FALLBACK_TIPS);
      })
      .catch(() => setTips(FALLBACK_TIPS))
      .finally(() => setLoading(false));
  }, []);

  const filtered = activeCategory === 'All'
    ? tips
    : tips.filter((t) => t.category === activeCategory);

  return (
    <div style={s.page}>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <h1 style={s.title}>💡 Interview & Placement Tips</h1>
      <p style={s.subtitle}>Expert tips for coding, aptitude, interviews, resume and more. Click a tip to expand.</p>

      {/* Category Tabs */}
      <div style={s.tabs}>
        {CATEGORIES.map((cat) => {
          const color = CAT_COLORS[cat] || colors.primary;
          return (
            <button
              key={cat}
              style={s.tab(activeCategory === cat, color)}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 60 }}>
          <span style={s.spinner} />
          <p style={{ marginTop: 12, color: '#6b7280' }}>Loading tips...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div style={s.empty}>No tips in this category yet.</div>
      ) : (
        <>
          <p style={{ fontSize: 12, color: '#6b7280', marginBottom: 14 }}>
            {filtered.length} tip{filtered.length !== 1 ? 's' : ''} in {activeCategory}
          </p>
          {filtered.map((tip, i) => (
            <TipCard key={i} tip={tip} />
          ))}
        </>
      )}
    </div>
  );
}
