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
  header: { marginBottom: 28 },
  title: { fontSize: 26, fontWeight: 700, color: '#1e293b', marginBottom: 6 },
  subtitle: { fontSize: 14, color: '#6b7280' },
  card: {
    background: '#fff',
    borderRadius: 12,
    padding: '24px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.07)',
    border: '1px solid #f1f5f9',
    marginBottom: 20,
  },
  cardTitle: { fontSize: 16, fontWeight: 700, color: '#1e293b', marginBottom: 16 },
  label: { display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 },
  input: {
    width: '100%',
    padding: '10px 14px',
    border: '1.5px solid #e5e7eb',
    borderRadius: 8,
    fontSize: 14,
    color: '#1f2937',
    background: '#f9fafb',
    marginBottom: 16,
  },
  textarea: {
    width: '100%',
    padding: '10px 14px',
    border: '1.5px solid #e5e7eb',
    borderRadius: 8,
    fontSize: 14,
    color: '#1f2937',
    background: '#f9fafb',
    marginBottom: 16,
    minHeight: 160,
    resize: 'vertical',
    fontFamily: 'inherit',
  },
  btn: {
    padding: '10px 24px',
    background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.secondary} 100%)`,
    color: '#fff',
    border: 'none',
    borderRadius: 8,
    fontSize: 14,
    fontWeight: 600,
    cursor: 'pointer',
  },
  badge: (color) => ({
    display: 'inline-block',
    background: `${color}18`,
    color,
    padding: '4px 12px',
    borderRadius: 20,
    fontSize: 12,
    fontWeight: 500,
    margin: '3px',
  }),
  progressBar: (pct, color) => ({
    height: 10,
    borderRadius: 5,
    background: '#e5e7eb',
    overflow: 'hidden',
    position: 'relative',
  }),
  progressFill: (pct, color) => ({
    width: `${pct}%`,
    height: '100%',
    background: `linear-gradient(90deg, ${color}, ${colors.secondary})`,
    borderRadius: 5,
    transition: 'width 0.6s ease',
  }),
  error: {
    background: '#fef2f2', border: '1px solid #fecaca', color: '#b91c1c',
    padding: '10px 14px', borderRadius: 8, fontSize: 13, marginBottom: 16,
  },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 },
  analysisCard: {
    background: '#f8fafc',
    borderRadius: 10,
    padding: 16,
    border: '1px solid #e5e7eb',
  },
  spinner: {
    display: 'inline-block', width: 20, height: 20,
    border: '2px solid #e5e7eb', borderTop: `2px solid ${colors.primary}`,
    borderRadius: '50%', animation: 'spin 0.8s linear infinite', verticalAlign: 'middle', marginRight: 8,
  },
};

export default function JobAnalysis() {
  const [form, setForm] = useState({ jobTitle: '', company: '', jobDescription: '' });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [analyses, setAnalyses] = useState([]);
  const [fetchingAnalyses, setFetchingAnalyses] = useState(true);

  useEffect(() => {
    api.get('/jobs/analyses')
      .then((res) => setAnalyses(res.data?.analyses || []))
      .catch(() => {})
      .finally(() => setFetchingAnalyses(false));
  }, []);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.jobTitle || !form.jobDescription) {
      setError('Job title and description are required.');
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const res = await api.post('/jobs/analyze', form);
      setResult(res.data);
      setAnalyses((prev) => [res.data, ...prev]);
    } catch (err) {
      setError(err.response?.data?.message || 'Analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const matchPct = result?.matchPercentage || 0;
  const matchColor = matchPct >= 70 ? colors.success : matchPct >= 40 ? colors.warning : colors.danger;

  return (
    <div style={s.page}>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <div style={s.header}>
        <h1 style={s.title}>🔍 Job Analysis</h1>
        <p style={s.subtitle}>Paste a job description to identify required skills and your skill gap</p>
      </div>

      {/* Form */}
      <div style={s.card}>
        <h2 style={s.cardTitle}>Analyze a Job Posting</h2>
        {error && <div style={s.error}>⚠️ {error}</div>}
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'flex', gap: 14 }}>
            <div style={{ flex: 1 }}>
              <label style={s.label}>Job Title *</label>
              <input style={s.input} name="jobTitle" value={form.jobTitle} onChange={handleChange} placeholder="e.g. Software Engineer" />
            </div>
            <div style={{ flex: 1 }}>
              <label style={s.label}>Company</label>
              <input style={s.input} name="company" value={form.company} onChange={handleChange} placeholder="e.g. Google" />
            </div>
          </div>
          <label style={s.label}>Job Description *</label>
          <textarea style={s.textarea} name="jobDescription" value={form.jobDescription} onChange={handleChange} placeholder="Paste the full job description here..." />
          <button style={{ ...s.btn, opacity: loading ? 0.7 : 1 }} type="submit" disabled={loading}>
            {loading ? <><span style={s.spinner} />Analyzing...</> : '🔍 Analyze Job'}
          </button>
        </form>
      </div>

      {/* Result */}
      {result && (
        <div style={s.card}>
          <h2 style={s.cardTitle}>Analysis Results: {result.jobTitle}</h2>

          <div style={{ marginBottom: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontSize: 14, fontWeight: 600, color: '#374151' }}>Skill Match Rate</span>
              <span style={{ fontSize: 14, fontWeight: 700, color: matchColor }}>{matchPct}%</span>
            </div>
            <div style={s.progressBar(matchPct, matchColor)}>
              <div style={s.progressFill(matchPct, matchColor)} />
            </div>
          </div>

          <div style={s.grid}>
            <div>
              <h3 style={{ fontSize: 14, fontWeight: 600, color: '#374151', marginBottom: 10 }}>
                ✅ Matching Skills ({result.matchingSkills?.length || 0})
              </h3>
              <div>
                {(result.matchingSkills || []).map((sk, i) => (
                  <span key={i} style={s.badge(colors.success)}>{sk}</span>
                ))}
                {(result.matchingSkills || []).length === 0 && (
                  <span style={{ color: '#94a3b8', fontSize: 13 }}>None matched</span>
                )}
              </div>
            </div>
            <div>
              <h3 style={{ fontSize: 14, fontWeight: 600, color: '#374151', marginBottom: 10 }}>
                ❌ Missing Skills ({result.missingSkills?.length || 0})
              </h3>
              <div>
                {(result.missingSkills || []).map((sk, i) => (
                  <span key={i} style={s.badge(colors.danger)}>{sk}</span>
                ))}
                {(result.missingSkills || []).length === 0 && (
                  <span style={{ color: '#94a3b8', fontSize: 13 }}>None missing! 🎉</span>
                )}
              </div>
            </div>
          </div>

          {(result.requiredSkills || []).length > 0 && (
            <div style={{ marginTop: 16 }}>
              <h3 style={{ fontSize: 14, fontWeight: 600, color: '#374151', marginBottom: 10 }}>
                🎯 All Required Skills
              </h3>
              {result.requiredSkills.map((sk, i) => (
                <span key={i} style={s.badge(colors.primary)}>{sk}</span>
              ))}
            </div>
          )}

          <div style={{ marginTop: 20, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Link to="/skill-gap" style={{
              ...s.btn, padding: '8px 18px', fontSize: 13, textDecoration: 'none', display: 'inline-block',
            }}>
              📊 View Skill Gap
            </Link>
            <Link to="/roadmap" style={{
              ...s.btn, padding: '8px 18px', fontSize: 13, background: `linear-gradient(135deg, ${colors.success}, #059669)`,
              textDecoration: 'none', display: 'inline-block',
            }}>
              🗺️ Generate Roadmap
            </Link>
          </div>
        </div>
      )}

      {/* History */}
      <div style={s.card}>
        <h2 style={s.cardTitle}>Previous Analyses ({analyses.length})</h2>
        {fetchingAnalyses ? (
          <div style={{ textAlign: 'center', padding: 20 }}>
            <span style={s.spinner} /> Loading...
          </div>
        ) : analyses.length === 0 ? (
          <div style={{ textAlign: 'center', color: '#94a3b8', fontSize: 14, padding: 20 }}>
            No analyses yet. Submit your first job description above!
          </div>
        ) : (
          <div style={s.grid}>
            {analyses.map((a, i) => {
              const pct = a.matchPercentage || 0;
              const c = pct >= 70 ? colors.success : pct >= 40 ? colors.warning : colors.danger;
              return (
                <div key={i} style={s.analysisCard}>
                  <div style={{ fontWeight: 600, color: '#1e293b', marginBottom: 2 }}>{a.jobTitle}</div>
                  <div style={{ fontSize: 12, color: '#6b7280', marginBottom: 8 }}>{a.company || 'Unknown'}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ ...s.progressBar(), flex: 1 }}>
                      <div style={s.progressFill(pct, c)} />
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 700, color: c }}>{pct}%</span>
                  </div>
                  <div style={{ marginTop: 8, fontSize: 11, color: '#6b7280' }}>
                    {(a.requiredSkills || []).length} required · {(a.missingSkills || []).length} missing
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
