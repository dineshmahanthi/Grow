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

const phaseColors = ['#6366f1', '#8b5cf6', '#10b981', '#f59e0b', '#3b82f6', '#ef4444'];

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
  btn: (color) => ({
    padding: '10px 22px',
    background: `linear-gradient(135deg, ${color || colors.primary} 0%, ${colors.secondary} 100%)`,
    color: '#fff', border: 'none', borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: 'pointer',
  }),
  statusSelect: {
    padding: '4px 10px', border: '1px solid #e5e7eb', borderRadius: 6, fontSize: 12,
    background: '#f9fafb', cursor: 'pointer',
  },
  badge: (color) => ({
    display: 'inline-block', background: `${color}18`, color,
    padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 500, margin: '2px',
  }),
  phaseCard: (color) => ({
    background: '#fff', borderRadius: 12, padding: 20,
    boxShadow: '0 4px 6px rgba(0,0,0,0.07)',
    borderLeft: `4px solid ${color}`,
    marginBottom: 16,
    position: 'relative',
  }),
  phaseNum: (color) => ({
    width: 32, height: 32, borderRadius: '50%',
    background: `linear-gradient(135deg, ${color}, ${colors.secondary})`,
    color: '#fff', fontWeight: 700, fontSize: 14,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    marginRight: 12,
  }),
  spinner: {
    display: 'inline-block', width: 20, height: 20,
    border: '2px solid #e5e7eb', borderTop: `2px solid ${colors.primary}`,
    borderRadius: '50%', animation: 'spin 0.8s linear infinite', verticalAlign: 'middle', marginRight: 8,
  },
  roadmapCard: {
    background: '#f8fafc', borderRadius: 10, padding: 16, border: '1px solid #e5e7eb', marginBottom: 10,
  },
};

const STATUS_COLORS = { active: colors.success, paused: colors.warning, completed: colors.info };

export default function Roadmap() {
  const [analyses, setAnalyses] = useState([]);
  const [roadmaps, setRoadmaps] = useState([]);
  const [selected, setSelected] = useState('');
  const [currentRoadmap, setCurrentRoadmap] = useState(null);
  const [generating, setGenerating] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.allSettled([
      api.get('/jobs/analyses'),
      api.get('/roadmap/list'),
    ]).then(([aRes, rRes]) => {
      if (aRes.status === 'fulfilled') {
        const data = aRes.value.data?.analyses || [];
        setAnalyses(data);
        if (data.length > 0) setSelected(data[0]._id || '0');
      }
      if (rRes.status === 'fulfilled') {
        const rData = rRes.value.data?.roadmaps || [];
        setRoadmaps(rData);
        if (rData.length > 0) setCurrentRoadmap(rData[0]);
      }
    }).finally(() => setLoading(false));
  }, []);

  const handleGenerate = async () => {
    if (!selected) return;
    setError('');
    setGenerating(true);
    try {
      const analysis = analyses.find((a, i) => (a._id || String(i)) === selected);
      const res = await api.post('/roadmap/generate', {
        jobAnalysisId: selected,
        targetRole: analysis?.jobTitle,
        missingSkills: analysis?.missingSkills || [],
      });
      const newRoadmap = res.data?.roadmap || res.data;
      setCurrentRoadmap(newRoadmap);
      setRoadmaps((prev) => [newRoadmap, ...prev]);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to generate roadmap.');
    } finally {
      setGenerating(false);
    }
  };

  const handleStatusChange = async (roadmapId, status) => {
    try {
      await api.patch(`/roadmap/${roadmapId}/status`, { status });
      setRoadmaps((prev) =>
        prev.map((r) => (r._id === roadmapId ? { ...r, status } : r))
      );
      if (currentRoadmap?._id === roadmapId) {
        setCurrentRoadmap((r) => ({ ...r, status }));
      }
    } catch {}
  };

  return (
    <div style={s.page}>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <h1 style={s.title}>🗺️ Learning Roadmap</h1>
      <p style={s.subtitle}>Get a personalized, AI-generated learning plan based on your skill gaps</p>

      {/* Generate Form */}
      <div style={s.card}>
        <h2 style={s.cardTitle}>Generate a Roadmap</h2>
        {error && (
          <div style={{ background: '#fef2f2', border: '1px solid #fecaca', color: '#b91c1c', padding: '10px 14px', borderRadius: 8, fontSize: 13, marginBottom: 16 }}>
            ⚠️ {error}
          </div>
        )}
        {analyses.length === 0 ? (
          <p style={{ color: '#6b7280', fontSize: 14 }}>
            No job analyses found. <a href="/job-analysis" style={{ color: colors.primary, fontWeight: 600 }}>Analyze a job first →</a>
          </p>
        ) : (
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'flex-end' }}>
            <div style={{ flex: 1, minWidth: 200 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>
                Based on Job Analysis
              </label>
              <select style={s.select} value={selected} onChange={(e) => setSelected(e.target.value)}>
                {analyses.map((a, i) => (
                  <option key={i} value={a._id || String(i)}>
                    {a.jobTitle} {a.company ? `@ ${a.company}` : ''}
                  </option>
                ))}
              </select>
            </div>
            <button
              style={{ ...s.btn(), marginBottom: 16, opacity: generating ? 0.7 : 1 }}
              onClick={handleGenerate}
              disabled={generating || !selected}
            >
              {generating ? <><span style={s.spinner} />Generating...</> : '✨ Generate Roadmap'}
            </button>
          </div>
        )}
      </div>

      {/* Current Roadmap */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: 40 }}>
          <span style={s.spinner} /> Loading roadmaps...
        </div>
      ) : currentRoadmap ? (
        <div style={s.card}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20, flexWrap: 'wrap', gap: 10 }}>
            <div>
              <h2 style={{ ...s.cardTitle, marginBottom: 4 }}>
                {currentRoadmap.title || `Roadmap for ${currentRoadmap.targetRole || 'Your Role'}`}
              </h2>
              <span style={s.badge(STATUS_COLORS[currentRoadmap.status] || colors.info)}>
                {currentRoadmap.status || 'active'}
              </span>
            </div>
            <select
              style={s.statusSelect}
              value={currentRoadmap.status || 'active'}
              onChange={(e) => handleStatusChange(currentRoadmap._id, e.target.value)}
            >
              <option value="active">Active</option>
              <option value="paused">Paused</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          {/* Phases Timeline */}
          {(currentRoadmap.phases || []).map((phase, i) => {
            const color = phaseColors[i % phaseColors.length];
            return (
              <div key={i} style={s.phaseCard(color)}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: 10 }}>
                  <div style={s.phaseNum(color)}>{i + 1}</div>
                  <div>
                    <div style={{ fontWeight: 700, color: '#1e293b', fontSize: 15 }}>
                      {phase.title || `Phase ${i + 1}`}
                    </div>
                    <div style={{ fontSize: 12, color: '#6b7280' }}>
                      ⏱️ {phase.duration || 'Varies'}
                    </div>
                  </div>
                </div>

                {phase.description && (
                  <p style={{ fontSize: 13, color: '#374151', marginBottom: 10 }}>{phase.description}</p>
                )}

                {(phase.topics || []).length > 0 && (
                  <div style={{ marginBottom: 10 }}>
                    <div style={{ fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 6 }}>Topics:</div>
                    {phase.topics.map((t, j) => (
                      <span key={j} style={s.badge(color)}>{t}</span>
                    ))}
                  </div>
                )}

                {(phase.resources || []).length > 0 && (
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 6 }}>Resources:</div>
                    {phase.resources.map((r, j) => (
                      <div key={j} style={{ fontSize: 12, color: '#3b82f6', marginBottom: 2 }}>
                        🔗 {typeof r === 'string' ? r : r.title || r.name || JSON.stringify(r)}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : null}

      {/* All Roadmaps */}
      {roadmaps.length > 1 && (
        <div style={s.card}>
          <h2 style={s.cardTitle}>All Roadmaps ({roadmaps.length})</h2>
          {roadmaps.map((r, i) => (
            <div
              key={i}
              style={{ ...s.roadmapCard, cursor: 'pointer', border: currentRoadmap?._id === r._id ? `2px solid ${colors.primary}` : '1px solid #e5e7eb' }}
              onClick={() => setCurrentRoadmap(r)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 600, color: '#1e293b', marginBottom: 2 }}>
                    {r.title || `Roadmap for ${r.targetRole || 'Role'}`}
                  </div>
                  <div style={{ fontSize: 12, color: '#6b7280' }}>
                    {(r.phases || []).length} phases
                  </div>
                </div>
                <span style={s.badge(STATUS_COLORS[r.status] || colors.info)}>
                  {r.status || 'active'}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
