import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';

const s = {
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    background: '#fff',
    borderRadius: 16,
    boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
    width: '100%',
    maxWidth: 480,
    overflow: 'hidden',
  },
  header: {
    background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
    padding: '28px 36px',
    textAlign: 'center',
  },
  headerTitle: { color: '#fff', fontSize: 24, fontWeight: 700, marginBottom: 4 },
  headerSub: { color: 'rgba(255,255,255,0.8)', fontSize: 13 },
  body: { padding: '28px 36px' },
  row: { display: 'flex', gap: 14 },
  col: { flex: 1 },
  label: { display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 5 },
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
  select: {
    width: '100%',
    padding: '10px 14px',
    border: '1.5px solid #e5e7eb',
    borderRadius: 8,
    fontSize: 14,
    color: '#1f2937',
    background: '#f9fafb',
    marginBottom: 16,
  },
  btn: {
    width: '100%',
    padding: '12px',
    background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
    color: '#fff',
    border: 'none',
    borderRadius: 8,
    fontSize: 15,
    fontWeight: 600,
    cursor: 'pointer',
    marginTop: 4,
  },
  error: {
    background: '#fef2f2',
    border: '1px solid #fecaca',
    color: '#b91c1c',
    padding: '10px 14px',
    borderRadius: 8,
    fontSize: 13,
    marginBottom: 16,
  },
  success: {
    background: '#f0fdf4',
    border: '1px solid #bbf7d0',
    color: '#166534',
    padding: '10px 14px',
    borderRadius: 8,
    fontSize: 13,
    marginBottom: 16,
  },
  footer: { textAlign: 'center', marginTop: 18, fontSize: 13, color: '#6b7280' },
  link: { color: '#6366f1', fontWeight: 600 },
  hint: { fontSize: 11, color: '#9ca3af', marginTop: -12, marginBottom: 14 },
};

const ROLES = [
  'Software Engineer', 'Data Scientist', 'Machine Learning Engineer',
  'Full Stack Developer', 'Frontend Developer', 'Backend Developer',
  'DevOps Engineer', 'Product Manager', 'Data Analyst', 'Other',
];

export default function Register() {
  const [form, setForm] = useState({
    name: '', email: '', password: '', targetRole: '', skills: '', experience: '0',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.name || !form.email || !form.password || !form.targetRole) {
      setError('Please fill in all required fields.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setLoading(true);
    try {
      const skillsArray = form.skills
        ? form.skills.split(',').map((s) => s.trim()).filter(Boolean)
        : [];
      await api.post('/auth/register', {
        name: form.name,
        email: form.email,
        password: form.password,
        targetRole: form.targetRole,
        skills: skillsArray,
        experience: parseInt(form.experience, 10),
      });
      setSuccess('Account created successfully! Redirecting to login...');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={s.page}>
      <div style={s.card}>
        <div style={s.header}>
          <div style={{ fontSize: 36, marginBottom: 6 }}>🚀</div>
          <h1 style={s.headerTitle}>Create Your Account</h1>
          <p style={s.headerSub}>Start your AI-powered placement journey</p>
        </div>
        <div style={s.body}>
          {error && <div style={s.error}>⚠️ {error}</div>}
          {success && <div style={s.success}>✅ {success}</div>}
          <form onSubmit={handleSubmit}>
            <div style={s.row}>
              <div style={s.col}>
                <label style={s.label}>Full Name *</label>
                <input style={s.input} name="name" value={form.name} onChange={handleChange} placeholder="John Doe" />
              </div>
              <div style={s.col}>
                <label style={s.label}>Experience (years)</label>
                <input style={s.input} name="experience" type="number" min="0" max="30" value={form.experience} onChange={handleChange} />
              </div>
            </div>

            <label style={s.label}>Email Address *</label>
            <input style={s.input} type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" />

            <label style={s.label}>Password *</label>
            <input style={s.input} type="password" name="password" value={form.password} onChange={handleChange} placeholder="Minimum 6 characters" />

            <label style={s.label}>Target Role *</label>
            <select style={s.select} name="targetRole" value={form.targetRole} onChange={handleChange}>
              <option value="">Select your target role...</option>
              {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>

            <label style={s.label}>Current Skills</label>
            <input
              style={s.input}
              name="skills"
              value={form.skills}
              onChange={handleChange}
              placeholder="e.g. Python, React, SQL, Docker"
            />
            <p style={s.hint}>Separate skills with commas</p>

            <button style={{ ...s.btn, opacity: loading ? 0.7 : 1 }} type="submit" disabled={loading}>
              {loading ? 'Creating Account...' : 'Create Account →'}
            </button>
          </form>
          <div style={s.footer}>
            Already have an account?{' '}
            <Link to="/login" style={s.link}>Sign In</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
