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

const TYPE_COLORS = {
  video: '#ef4444',
  article: '#3b82f6',
  course: '#8b5cf6',
  book: '#f59e0b',
  practice: '#10b981',
};

const DIFF_COLORS = {
  beginner: '#10b981',
  intermediate: '#f59e0b',
  advanced: '#ef4444',
};

const s = {
  page: { padding: '32px 20px', maxWidth: 1100, margin: '0 auto' },
  title: { fontSize: 26, fontWeight: 700, color: '#1e293b', marginBottom: 6 },
  subtitle: { fontSize: 14, color: '#6b7280', marginBottom: 24 },
  filterBar: {
    background: '#fff', borderRadius: 12, padding: '16px 20px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.07)', marginBottom: 20,
    display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center',
  },
  input: {
    flex: 1, minWidth: 160, padding: '8px 14px', border: '1.5px solid #e5e7eb',
    borderRadius: 8, fontSize: 13, color: '#1f2937', background: '#f9fafb',
  },
  select: {
    padding: '8px 14px', border: '1.5px solid #e5e7eb', borderRadius: 8,
    fontSize: 13, color: '#1f2937', background: '#f9fafb', minWidth: 140,
  },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 },
  card: {
    background: '#fff', borderRadius: 12, padding: 20,
    boxShadow: '0 4px 6px rgba(0,0,0,0.07)', border: '1px solid #f1f5f9',
    display: 'flex', flexDirection: 'column',
  },
  cardTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 },
  cardTitle: { fontSize: 14, fontWeight: 700, color: '#1e293b', marginBottom: 4, flex: 1, marginRight: 8 },
  platform: { fontSize: 11, color: '#6b7280', marginBottom: 8 },
  desc: { fontSize: 12, color: '#374151', marginBottom: 12, flex: 1, lineHeight: 1.5 },
  badge: (color) => ({
    display: 'inline-block', background: `${color}18`, color,
    padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600, marginRight: 6,
  }),
  btn: {
    marginTop: 12, padding: '8px 16px',
    background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`,
    color: '#fff', border: 'none', borderRadius: 8, fontSize: 12,
    fontWeight: 600, cursor: 'pointer', textAlign: 'center',
  },
  empty: { textAlign: 'center', color: '#94a3b8', fontSize: 14, padding: 40 },
  spinner: {
    display: 'inline-block', width: 24, height: 24,
    border: '2px solid #e5e7eb', borderTop: `2px solid ${colors.primary}`,
    borderRadius: '50%', animation: 'spin 0.8s linear infinite', verticalAlign: 'middle',
  },
};

export default function Resources() {
  const [resources, setResources] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [diffFilter, setDiffFilter] = useState('');
  const [skillFilter, setSkillFilter] = useState('');
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    api.get('/resources')
      .then((res) => {
        const data = res.data?.resources || res.data || [];
        setResources(data);
        setFiltered(data);
        const allSkills = [...new Set(data.flatMap((r) => r.skills || [r.skill]).filter(Boolean))];
        setSkills(allSkills);
      })
      .catch(() => setResources([]))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let result = resources;
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (r) =>
          r.title?.toLowerCase().includes(q) ||
          r.description?.toLowerCase().includes(q) ||
          (r.skills || []).some((s) => s.toLowerCase().includes(q)) ||
          r.skill?.toLowerCase().includes(q)
      );
    }
    if (typeFilter) result = result.filter((r) => r.type === typeFilter);
    if (diffFilter) result = result.filter((r) => r.difficulty === diffFilter);
    if (skillFilter) result = result.filter((r) =>
      (r.skills || [r.skill] || []).includes(skillFilter)
    );
    setFiltered(result);
  }, [search, typeFilter, diffFilter, skillFilter, resources]);

  return (
    <div style={s.page}>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <h1 style={s.title}>📚 Learning Resources</h1>
      <p style={s.subtitle}>Curated videos, articles, courses and books for placement preparation</p>

      {/* Filters */}
      <div style={s.filterBar}>
        <input
          style={s.input}
          placeholder="🔍 Search by skill, title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select style={s.select} value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
          <option value="">All Types</option>
          <option value="video">📹 Video</option>
          <option value="article">📄 Article</option>
          <option value="course">🎓 Course</option>
          <option value="book">📖 Book</option>
          <option value="practice">💻 Practice</option>
        </select>
        <select style={s.select} value={diffFilter} onChange={(e) => setDiffFilter(e.target.value)}>
          <option value="">All Levels</option>
          <option value="beginner">🟢 Beginner</option>
          <option value="intermediate">🟡 Intermediate</option>
          <option value="advanced">🔴 Advanced</option>
        </select>
        {skills.length > 0 && (
          <select style={s.select} value={skillFilter} onChange={(e) => setSkillFilter(e.target.value)}>
            <option value="">All Skills</option>
            {skills.map((sk) => <option key={sk} value={sk}>{sk}</option>)}
          </select>
        )}
        {(search || typeFilter || diffFilter || skillFilter) && (
          <button
            style={{ ...s.btn, marginTop: 0, fontSize: 12, padding: '8px 14px', background: '#6b7280' }}
            onClick={() => { setSearch(''); setTypeFilter(''); setDiffFilter(''); setSkillFilter(''); }}
          >
            ✕ Clear
          </button>
        )}
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 60 }}>
          <span style={s.spinner} />
          <p style={{ marginTop: 12, color: '#6b7280' }}>Loading resources...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div style={s.empty}>
          {resources.length === 0
            ? '📭 No resources available yet.'
            : '🔍 No resources match your filters.'}
        </div>
      ) : (
        <>
          <p style={{ fontSize: 12, color: '#6b7280', marginBottom: 12 }}>
            Showing {filtered.length} resource{filtered.length !== 1 ? 's' : ''}
          </p>
          <div style={s.grid}>
            {filtered.map((res, i) => (
              <div key={i} style={s.card}>
                <div style={s.cardTop}>
                  <div>
                    <div style={s.cardTitle}>{res.title}</div>
                    {res.platform && (
                      <div style={s.platform}>🌐 {res.platform}</div>
                    )}
                  </div>
                </div>
                <div style={{ marginBottom: 8 }}>
                  {res.type && (
                    <span style={s.badge(TYPE_COLORS[res.type] || colors.primary)}>
                      {res.type === 'video' ? '📹' : res.type === 'article' ? '📄' : res.type === 'course' ? '🎓' : res.type === 'book' ? '📖' : '💻'} {res.type}
                    </span>
                  )}
                  {res.difficulty && (
                    <span style={s.badge(DIFF_COLORS[res.difficulty] || colors.info)}>
                      {res.difficulty}
                    </span>
                  )}
                </div>
                {res.description && (
                  <div style={s.desc}>{res.description}</div>
                )}
                {(res.skills || (res.skill ? [res.skill] : [])).length > 0 && (
                  <div style={{ marginBottom: 8 }}>
                    {(res.skills || [res.skill]).map((sk, j) => (
                      <span key={j} style={{ ...s.badge(colors.secondary), fontSize: 10 }}>{sk}</span>
                    ))}
                  </div>
                )}
                {res.url ? (
                  <a href={res.url} target="_blank" rel="noopener noreferrer" style={{ ...s.btn, textDecoration: 'none', display: 'block' }}>
                    View Resource →
                  </a>
                ) : (
                  <button style={s.btn}>View Resource →</button>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
