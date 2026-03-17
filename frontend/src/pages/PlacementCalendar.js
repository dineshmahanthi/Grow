import React, { useState, useEffect } from 'react';
import api from '../utils/api';

const colors = {
  primary: '#6366f1',
  secondary: '#8b5cf6',
  success: '#10b981',
  danger: '#ef4444',
  warning: '#f59e0b',
  info: '#3b82f6',
  muted: '#94a3b8',
};

const STATUS_CONFIG = {
  upcoming: { color: colors.success, label: '🟢 Upcoming', bg: '#f0fdf4', border: '#bbf7d0' },
  ongoing: { color: colors.warning, label: '🟡 Ongoing', bg: '#fffbeb', border: '#fde68a' },
  completed: { color: colors.muted, label: '⚫ Completed', bg: '#f8fafc', border: '#e2e8f0' },
};

const s = {
  page: { padding: '32px 20px', maxWidth: 1100, margin: '0 auto' },
  title: { fontSize: 26, fontWeight: 700, color: '#1e293b', marginBottom: 6 },
  subtitle: { fontSize: 14, color: '#6b7280', marginBottom: 24 },
  filterBar: {
    display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 24,
  },
  filterBtn: (active, color) => ({
    padding: '8px 18px', borderRadius: 20, fontSize: 13,
    fontWeight: active ? 600 : 400,
    background: active ? color : '#fff',
    color: active ? '#fff' : '#374151',
    border: `1.5px solid ${active ? color : '#e5e7eb'}`,
    cursor: 'pointer', transition: 'all 0.2s',
  }),
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 16 },
  card: (status) => {
    const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.upcoming;
    return {
      background: cfg.bg, borderRadius: 14, border: `1px solid ${cfg.border}`,
      boxShadow: '0 4px 10px rgba(0,0,0,0.06)', overflow: 'hidden',
    };
  },
  cardHeader: (status) => {
    const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.upcoming;
    return {
      background: cfg.color, padding: '14px 18px',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    };
  },
  company: { color: '#fff', fontWeight: 700, fontSize: 16 },
  statusBadge: (status) => {
    const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.upcoming;
    return {
      background: 'rgba(255,255,255,0.25)', color: '#fff',
      padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600,
    };
  },
  cardBody: { padding: '16px 18px' },
  role: { fontWeight: 600, fontSize: 15, color: '#1e293b', marginBottom: 6 },
  meta: { fontSize: 12, color: '#6b7280', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 4 },
  badge: (color) => ({
    display: 'inline-block', background: `${color}18`, color,
    padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 500, margin: '2px',
  }),
  countdown: (urgent) => ({
    display: 'inline-block',
    background: urgent ? '#fef2f2' : '#f0fdf4',
    color: urgent ? colors.danger : colors.success,
    border: `1px solid ${urgent ? '#fecaca' : '#bbf7d0'}`,
    padding: '6px 14px', borderRadius: 8, fontSize: 12, fontWeight: 600,
    marginTop: 10, marginBottom: 10,
  }),
  applyBtn: (active) => ({
    display: 'block', textAlign: 'center', marginTop: 12, padding: '10px',
    background: active
      ? `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`
      : '#e5e7eb',
    color: active ? '#fff' : '#94a3b8',
    border: 'none', borderRadius: 8, fontSize: 13, fontWeight: 600,
    cursor: active ? 'pointer' : 'not-allowed', textDecoration: 'none',
    pointerEvents: active ? 'auto' : 'none',
  }),
  spinner: {
    display: 'inline-block', width: 24, height: 24,
    border: '2px solid #e5e7eb', borderTop: `2px solid ${colors.primary}`,
    borderRadius: '50%', animation: 'spin 0.8s linear infinite', verticalAlign: 'middle',
  },
  empty: { textAlign: 'center', color: '#94a3b8', fontSize: 14, padding: 60 },
  stats: { display: 'flex', gap: 16, marginBottom: 24, flexWrap: 'wrap' },
  statBox: (color) => ({
    flex: 1, minWidth: 120, background: '#fff', borderRadius: 10, padding: '14px 18px',
    boxShadow: '0 2px 6px rgba(0,0,0,0.06)', borderLeft: `3px solid ${color}`,
  }),
};

function getCountdown(dateStr) {
  if (!dateStr) return null;
  const diff = new Date(dateStr) - new Date();
  if (diff < 0) return null;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  if (days === 0) return { text: `${hours}h remaining`, urgent: true };
  if (days === 1) return { text: '1 day remaining', urgent: true };
  return { text: `${days} days remaining`, urgent: days <= 7 };
}

function formatDate(dateStr) {
  if (!dateStr) return 'TBD';
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric',
  });
}

export default function PlacementCalendar() {
  const [drives, setDrives] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    api.get('/placement/drives')
      .then((res) => setDrives(res.data?.drives || res.data || []))
      .catch(() => setDrives([]))
      .finally(() => setLoading(false));
  }, []);

  const filtered = filter === 'all'
    ? drives
    : drives.filter((d) => d.status === filter);

  const counts = {
    all: drives.length,
    upcoming: drives.filter((d) => d.status === 'upcoming').length,
    ongoing: drives.filter((d) => d.status === 'ongoing').length,
    completed: drives.filter((d) => d.status === 'completed').length,
  };

  return (
    <div style={s.page}>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <h1 style={s.title}>📅 Placement Drives</h1>
      <p style={s.subtitle}>Track upcoming campus placement and recruitment drives</p>

      {/* Stats */}
      <div style={s.stats}>
        <div style={s.statBox(colors.success)}>
          <div style={{ fontSize: 22, fontWeight: 700, color: colors.success }}>{counts.upcoming}</div>
          <div style={{ fontSize: 12, color: '#6b7280' }}>Upcoming</div>
        </div>
        <div style={s.statBox(colors.warning)}>
          <div style={{ fontSize: 22, fontWeight: 700, color: colors.warning }}>{counts.ongoing}</div>
          <div style={{ fontSize: 12, color: '#6b7280' }}>Ongoing</div>
        </div>
        <div style={s.statBox(colors.muted)}>
          <div style={{ fontSize: 22, fontWeight: 700, color: colors.muted }}>{counts.completed}</div>
          <div style={{ fontSize: 12, color: '#6b7280' }}>Completed</div>
        </div>
        <div style={s.statBox(colors.primary)}>
          <div style={{ fontSize: 22, fontWeight: 700, color: colors.primary }}>{counts.all}</div>
          <div style={{ fontSize: 12, color: '#6b7280' }}>Total</div>
        </div>
      </div>

      {/* Filters */}
      <div style={s.filterBar}>
        {['all', 'upcoming', 'ongoing', 'completed'].map((f) => {
          const colorMap = { all: colors.primary, upcoming: colors.success, ongoing: colors.warning, completed: colors.muted };
          return (
            <button
              key={f}
              style={s.filterBtn(filter === f, colorMap[f])}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)} ({counts[f]})
            </button>
          );
        })}
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 60 }}>
          <span style={s.spinner} />
          <p style={{ marginTop: 12, color: '#6b7280' }}>Loading placement drives...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div style={s.empty}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>📅</div>
          <p>No {filter === 'all' ? '' : filter} placement drives found.</p>
        </div>
      ) : (
        <div style={s.grid}>
          {filtered.map((drive, i) => {
            const countdown = getCountdown(drive.driveDate || drive.date);
            const isActive = drive.status !== 'completed';
            return (
              <div key={i} style={s.card(drive.status)}>
                <div style={s.cardHeader(drive.status)}>
                  <div style={s.company}>{drive.companyName || drive.company}</div>
                  <span style={s.statusBadge(drive.status)}>
                    {STATUS_CONFIG[drive.status]?.label || drive.status}
                  </span>
                </div>
                <div style={s.cardBody}>
                  <div style={s.role}>{drive.role || drive.jobTitle || 'Software Engineer'}</div>

                  <div style={s.meta}>📅 {formatDate(drive.driveDate || drive.date)}</div>
                  {drive.location && <div style={s.meta}>📍 {drive.location}</div>}
                  {(drive.package || drive.salary) && (
                    <div style={s.meta}>💰 {drive.package || drive.salary}</div>
                  )}
                  {drive.eligibility && (
                    <div style={s.meta}>🎓 {drive.eligibility}</div>
                  )}

                  {countdown && (
                    <div style={s.countdown(countdown.urgent)}>⏰ {countdown.text}</div>
                  )}

                  {(drive.skillsRequired || drive.skills || []).length > 0 && (
                    <div style={{ marginTop: 10 }}>
                      <div style={{ fontSize: 11, color: '#6b7280', marginBottom: 4 }}>Skills Required:</div>
                      {(drive.skillsRequired || drive.skills || []).map((sk, j) => (
                        <span key={j} style={s.badge(colors.primary)}>{sk}</span>
                      ))}
                    </div>
                  )}

                  {drive.applicationLink ? (
                    <a
                      href={drive.applicationLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={s.applyBtn(isActive)}
                    >
                      {drive.status === 'completed' ? '✓ Drive Closed' : '🚀 Apply Now'}
                    </a>
                  ) : (
                    <button style={s.applyBtn(isActive)}>
                      {drive.status === 'completed' ? '✓ Drive Closed' : '🚀 Apply Now'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
