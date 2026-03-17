import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

const colors = {
  primary: '#6366f1',
  secondary: '#8b5cf6',
  success: '#10b981',
  warning: '#f59e0b',
  danger: '#ef4444',
  info: '#3b82f6',
};

const s = {
  page: { padding: '32px 20px', maxWidth: 1200, margin: '0 auto' },
  welcome: {
    background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
    borderRadius: 16,
    padding: '28px 32px',
    color: '#fff',
    marginBottom: 28,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 16,
  },
  welcomeTitle: { fontSize: 26, fontWeight: 700, marginBottom: 4 },
  welcomeSub: { fontSize: 14, opacity: 0.85 },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 28 },
  statCard: (color) => ({
    background: '#fff',
    borderRadius: 12,
    padding: '20px 24px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.07)',
    borderLeft: `4px solid ${color}`,
  }),
  statValue: { fontSize: 32, fontWeight: 700, marginBottom: 4 },
  statLabel: { fontSize: 13, color: '#6b7280' },
  section: { marginBottom: 28 },
  sectionTitle: { fontSize: 18, fontWeight: 700, color: '#1e293b', marginBottom: 16 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 },
  card: {
    background: '#fff',
    borderRadius: 12,
    padding: '20px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.07)',
    border: '1px solid #f1f5f9',
  },
  actionCard: (color) => ({
    background: '#fff',
    borderRadius: 12,
    padding: '20px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.07)',
    border: '1px solid #f1f5f9',
    textDecoration: 'none',
    display: 'block',
    transition: 'transform 0.2s, box-shadow 0.2s',
    borderTop: `3px solid ${color}`,
  }),
  actionIcon: { fontSize: 28, marginBottom: 8 },
  actionTitle: { fontSize: 15, fontWeight: 600, color: '#1e293b', marginBottom: 4 },
  actionDesc: { fontSize: 12, color: '#6b7280' },
  badge: (color) => ({
    display: 'inline-block',
    background: `${color}18`,
    color: color,
    padding: '3px 10px',
    borderRadius: 20,
    fontSize: 12,
    fontWeight: 500,
    margin: '2px',
  }),
  spinner: {
    display: 'inline-block',
    width: 20,
    height: 20,
    border: '2px solid #e5e7eb',
    borderTop: '2px solid #6366f1',
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
  },
  empty: { textAlign: 'center', color: '#94a3b8', fontSize: 14, padding: 24 },
};

const quickActions = [
  { path: '/job-analysis', icon: '🔍', title: 'Job Analysis', desc: 'Analyze job descriptions and identify required skills', color: colors.primary },
  { path: '/skill-gap', icon: '📊', title: 'Skill Gap', desc: 'Discover which skills you need to develop', color: colors.secondary },
  { path: '/roadmap', icon: '🗺️', title: 'Learning Roadmap', desc: 'Get a personalized step-by-step learning plan', color: colors.success },
  { path: '/resources', icon: '📚', title: 'Resources', desc: 'Curated videos, articles, courses and books', color: colors.warning },
  { path: '/tips', icon: '💡', title: 'Interview Tips', desc: 'Coding, aptitude, resume and interview guidance', color: colors.info },
  { path: '/career-assistant', icon: '🤖', title: 'Career Assistant', desc: 'Chat with your AI-powered career advisor', color: colors.danger },
  { path: '/placement', icon: '📅', title: 'Placement Drives', desc: 'Track upcoming campus placement opportunities', color: '#06b6d4' },
];

export default function Dashboard() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [analyses, setAnalyses] = useState([]);
  const [drives, setDrives] = useState([]);
  const [roadmaps, setRoadmaps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileRes, analysesRes, drivesRes, roadmapsRes] = await Promise.allSettled([
          api.get('/auth/profile'),
          api.get('/jobs/analyses'),
          api.get('/placement/drives'),
          api.get('/roadmap/list'),
        ]);
        if (profileRes.status === 'fulfilled') setProfile(profileRes.value.data);
        if (analysesRes.status === 'fulfilled') setAnalyses(analysesRes.value.data?.analyses || []);
        if (drivesRes.status === 'fulfilled') {
          const all = drivesRes.value.data?.drives || [];
          setDrives(all.filter((d) => d.status === 'upcoming'));
        }
        if (roadmapsRes.status === 'fulfilled') setRoadmaps(roadmapsRes.value.data?.roadmaps || []);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const skills = profile?.skills || user?.skills || [];
  const matchRate = analyses.length > 0
    ? Math.round(analyses.reduce((a, b) => a + (b.matchPercentage || 0), 0) / analyses.length)
    : 0;

  return (
    <div style={s.page}>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>

      {/* Welcome Banner */}
      <div style={s.welcome}>
        <div>
          <h1 style={s.welcomeTitle}>
            Welcome back, {(profile?.name || user?.name || 'Learner').split(' ')[0]}! 👋
          </h1>
          <p style={s.welcomeSub}>
            Target Role: <strong>{profile?.targetRole || user?.targetRole || 'Not set'}</strong>
          </p>
        </div>
        <Link
          to="/career-assistant"
          style={{
            background: 'rgba(255,255,255,0.2)',
            color: '#fff',
            padding: '10px 20px',
            borderRadius: 8,
            fontSize: 14,
            fontWeight: 600,
            border: '1px solid rgba(255,255,255,0.3)',
          }}
        >
          🤖 Ask Career Assistant
        </Link>
      </div>

      {/* Stats */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: 40 }}>
          <div style={s.spinner} />
          <p style={{ marginTop: 12, color: '#6b7280' }}>Loading your dashboard...</p>
        </div>
      ) : (
        <>
          <div style={s.statsGrid}>
            <div style={s.statCard(colors.primary)}>
              <div style={{ ...s.statValue, color: colors.primary }}>{skills.length}</div>
              <div style={s.statLabel}>Skills You Have</div>
            </div>
            <div style={s.statCard(colors.success)}>
              <div style={{ ...s.statValue, color: colors.success }}>{matchRate}%</div>
              <div style={s.statLabel}>Avg. Skill Match Rate</div>
            </div>
            <div style={s.statCard(colors.secondary)}>
              <div style={{ ...s.statValue, color: colors.secondary }}>{roadmaps.length}</div>
              <div style={s.statLabel}>Active Roadmaps</div>
            </div>
            <div style={s.statCard(colors.warning)}>
              <div style={{ ...s.statValue, color: colors.warning }}>{drives.length}</div>
              <div style={s.statLabel}>Upcoming Drives</div>
            </div>
          </div>

          {/* Skills */}
          <div style={s.section}>
            <h2 style={s.sectionTitle}>Your Skills</h2>
            <div style={s.card}>
              {skills.length > 0 ? (
                <div>
                  {skills.map((sk, i) => (
                    <span key={i} style={s.badge(colors.primary)}>{sk}</span>
                  ))}
                </div>
              ) : (
                <div style={s.empty}>No skills added yet. Update your profile or complete a job analysis.</div>
              )}
            </div>
          </div>

          {/* Recent Analyses */}
          <div style={s.section}>
            <h2 style={s.sectionTitle}>Recent Job Analyses</h2>
            {analyses.length > 0 ? (
              <div style={s.grid}>
                {analyses.slice(0, 3).map((a, i) => (
                  <div key={i} style={s.card}>
                    <div style={{ fontWeight: 600, marginBottom: 4, color: '#1e293b' }}>
                      {a.jobTitle}
                    </div>
                    <div style={{ fontSize: 12, color: '#6b7280', marginBottom: 10 }}>
                      {a.company || 'Unknown Company'}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{
                        flex: 1, height: 6, background: '#e5e7eb', borderRadius: 3, overflow: 'hidden',
                      }}>
                        <div style={{
                          width: `${a.matchPercentage || 0}%`,
                          height: '100%',
                          background: `linear-gradient(90deg, ${colors.primary}, ${colors.secondary})`,
                          borderRadius: 3,
                        }} />
                      </div>
                      <span style={{ fontSize: 12, fontWeight: 600, color: colors.primary }}>
                        {a.matchPercentage || 0}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ ...s.card, ...s.empty }}>
                No job analyses yet.{' '}
                <Link to="/job-analysis" style={{ color: colors.primary, fontWeight: 600 }}>
                  Analyze a job now →
                </Link>
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div style={s.section}>
            <h2 style={s.sectionTitle}>Quick Actions</h2>
            <div style={s.grid}>
              {quickActions.map(({ path, icon, title, desc, color }) => (
                <Link key={path} to={path} style={s.actionCard(color)}>
                  <div style={s.actionIcon}>{icon}</div>
                  <div style={s.actionTitle}>{title}</div>
                  <div style={s.actionDesc}>{desc}</div>
                </Link>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
