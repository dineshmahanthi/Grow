import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';

const colors = {
  primary: '#6366f1',
  secondary: '#8b5cf6',
  success: '#10b981',
  danger: '#ef4444',
  warning: '#f59e0b',
};

const s = {
  page: { padding: '32px 20px', maxWidth: 1000, margin: '0 auto' },
  title: { fontSize: 26, fontWeight: 700, color: '#1e293b', marginBottom: 6 },
  subtitle: { fontSize: 14, color: '#6b7280', marginBottom: 28 },
  card: {
    background: '#fff', borderRadius: 12, padding: '24px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.07)', border: '1px solid #f1f5f9', marginBottom: 20,
  },
  cardTitle: { fontSize: 16, fontWeight: 700, color: '#1e293b', marginBottom: 16 },
  select: {
    width: '100%', padding: '10px 14px', border: '1.5px solid #e5e7eb',
    borderRadius: 8, fontSize: 14, color: '#1f2937', background: '#f9fafb', marginBottom: 16,
  },
  badge: (color) => ({
    display: 'inline-block', background: `${color}18`, color,
    padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 500, margin: '3px',
  }),
  circle: (pct, color) => ({
    width: 120, height: 120, borderRadius: '50%', margin: '0 auto',
    background: `conic-gradient(${color} ${pct * 3.6}deg, #e5e7eb ${pct * 3.6}deg)`,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  }),
  circleInner: {
    width: 88, height: 88, borderRadius: '50%', background: '#fff',
    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
  },
  grid2: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 },
  recCard: {
    background: 'linear-gradient(135deg, #f0f9ff, #e0f2fe)',
    border: '1px solid #bae6fd', borderRadius: 10, padding: 16, marginBottom: 10,
  },
  btn: {
    display: 'inline-block', padding: '10px 22px',
    background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.secondary} 100%)`,
    color: '#fff', border: 'none', borderRadius: 8, fontSize: 14, fontWeight: 600,
    cursor: 'pointer', textDecoration: 'none',
  },
  spinner: {
    display: 'inline-block', width: 20, height: 20,
    border: '2px solid #e5e7eb', borderTop: `2px solid ${colors.primary}`,
    borderRadius: '50%', animation: 'spin 0.8s linear infinite', verticalAlign: 'middle', marginRight: 8,
  },
};

export default function SkillGap() {
  const [analyses, setAnalyses] = useState([]);
  const [selected, setSelected] = useState('');
  const [current, setCurrent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/jobs/analyses')
      .then((res) => {
        const data = res.data?.analyses || [];
        setAnalyses(data);
        if (data.length > 0) {
          setSelected(data[0]._id || '0');
          setCurrent(data[0]);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleSelect = (e) => {
    const id = e.target.value;
    setSelected(id);
    const found = analyses.find((a) => (a._id || String(analyses.indexOf(a))) === id);
    setCurrent(found || null);
  };

  const pct = current?.matchPercentage || 0;
  const matchColor = pct >= 70 ? colors.success : pct >= 40 ? colors.warning : colors.danger;

  const recommendations = (current?.missingSkills || []).map((skill) => ({
    skill,
    tip: `Learn ${skill} through online courses, tutorials, and practice projects.`,
  }));

  return (
    <div style={s.page}>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <h1 style={s.title}>📊 Skill Gap Analysis</h1>
      <p style={s.subtitle}>Visualize which skills you have and what you need to develop</p>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 60 }}>
          <span style={s.spinner} /> Loading analyses...
        </div>
      ) : analyses.length === 0 ? (
        <div style={s.card}>
          <div style={{ textAlign: 'center', padding: 40 }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
            <p style={{ color: '#6b7280', marginBottom: 16 }}>
              No job analyses yet. Analyze a job first to see your skill gap.
            </p>
            <Link to="/job-analysis" style={s.btn}>Go to Job Analysis →</Link>
          </div>
        </div>
      ) : (
        <>
          {/* Selector */}
          <div style={s.card}>
            <h2 style={s.cardTitle}>Select Job Analysis</h2>
            <select style={s.select} value={selected} onChange={handleSelect}>
              {analyses.map((a, i) => (
                <option key={i} value={a._id || String(i)}>
                  {a.jobTitle} {a.company ? `@ ${a.company}` : ''}
                </option>
              ))}
            </select>
          </div>

          {current && (
            <>
              {/* Match Visualization */}
              <div style={s.card}>
                <h2 style={s.cardTitle}>Match Overview: {current.jobTitle}</h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap' }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={s.circle(pct, matchColor)}>
                      <div style={s.circleInner}>
                        <span style={{ fontSize: 22, fontWeight: 700, color: matchColor }}>{pct}%</span>
                        <span style={{ fontSize: 10, color: '#6b7280' }}>Match</span>
                      </div>
                    </div>
                    <div style={{ marginTop: 10, fontSize: 13, fontWeight: 600, color: matchColor }}>
                      {pct >= 70 ? '🟢 Strong Match' : pct >= 40 ? '🟡 Partial Match' : '🔴 Needs Work'}
                    </div>
                  </div>

                  <div style={{ flex: 1, minWidth: 240 }}>
                    <div style={{ marginBottom: 16 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                        <span style={{ fontSize: 13, fontWeight: 600, color: colors.success }}>
                          ✅ Matching ({current.matchingSkills?.length || 0})
                        </span>
                        <span style={{ fontSize: 12, color: colors.success }}>
                          {Math.round(((current.matchingSkills?.length || 0) / (current.requiredSkills?.length || 1)) * 100)}%
                        </span>
                      </div>
                      <div style={{ height: 8, background: '#e5e7eb', borderRadius: 4, overflow: 'hidden' }}>
                        <div style={{
                          width: `${Math.round(((current.matchingSkills?.length || 0) / (current.requiredSkills?.length || 1)) * 100)}%`,
                          height: '100%', background: colors.success, borderRadius: 4,
                        }} />
                      </div>
                    </div>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                        <span style={{ fontSize: 13, fontWeight: 600, color: colors.danger }}>
                          ❌ Missing ({current.missingSkills?.length || 0})
                        </span>
                        <span style={{ fontSize: 12, color: colors.danger }}>
                          {Math.round(((current.missingSkills?.length || 0) / (current.requiredSkills?.length || 1)) * 100)}%
                        </span>
                      </div>
                      <div style={{ height: 8, background: '#e5e7eb', borderRadius: 4, overflow: 'hidden' }}>
                        <div style={{
                          width: `${Math.round(((current.missingSkills?.length || 0) / (current.requiredSkills?.length || 1)) * 100)}%`,
                          height: '100%', background: colors.danger, borderRadius: 4,
                        }} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Skills Detail */}
              <div style={{ ...s.card, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                <div>
                  <h3 style={{ fontSize: 14, fontWeight: 700, color: colors.success, marginBottom: 12 }}>
                    ✅ Skills You Have
                  </h3>
                  {(current.matchingSkills || []).length > 0 ? (
                    (current.matchingSkills || []).map((sk, i) => (
                      <span key={i} style={s.badge(colors.success)}>{sk}</span>
                    ))
                  ) : (
                    <span style={{ color: '#94a3b8', fontSize: 13 }}>None matched</span>
                  )}
                </div>
                <div>
                  <h3 style={{ fontSize: 14, fontWeight: 700, color: colors.danger, marginBottom: 12 }}>
                    ❌ Skills to Learn
                  </h3>
                  {(current.missingSkills || []).length > 0 ? (
                    (current.missingSkills || []).map((sk, i) => (
                      <span key={i} style={s.badge(colors.danger)}>{sk}</span>
                    ))
                  ) : (
                    <span style={{ color: '#94a3b8', fontSize: 13 }}>None missing! 🎉</span>
                  )}
                </div>
              </div>

              {/* Recommendations */}
              {recommendations.length > 0 && (
                <div style={s.card}>
                  <h2 style={s.cardTitle}>📌 Learning Recommendations</h2>
                  {recommendations.map((r, i) => (
                    <div key={i} style={s.recCard}>
                      <div style={{ fontWeight: 600, color: '#0369a1', marginBottom: 4 }}>🎯 {r.skill}</div>
                      <div style={{ fontSize: 13, color: '#374151' }}>{r.tip}</div>
                    </div>
                  ))}
                  <div style={{ marginTop: 16 }}>
                    <Link to="/roadmap" style={s.btn}>🗺️ Generate Learning Roadmap →</Link>
                  </div>
                </div>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}
