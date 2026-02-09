import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/Header';

export default function PreInterviewSetup({ onStart }) {
  const navigate = useNavigate();
  const [jobDesc, setJobDesc] = useState('');
  const [role, setRole] = useState('Software Engineer');
  const [techStack, setTechStack] = useState([]);
  const [level, setLevel] = useState('0-2 Years');
  const [type, setType] = useState('Mixed');
  const [duration, setDuration] = useState(30);

  const techOptions = ['Java', 'Python', 'C++', 'React', 'Node.js', 'SQL', 'MongoDB', 'DSA', 'System Design', 'Machine Learning'];
  const roles = ['Software Engineer', 'Backend Developer', 'Data Analyst', 'ML Engineer', 'Android Developer', 'Frontend Engineer'];
  const levels = ['Fresher', 'Internship', '0-2 Years', '2-5 Years', 'Senior'];
  const types = ['Technical', 'HR', 'Behavioral', 'Mixed'];
  const durations = [15, 30, 45];

  const toggleTech = (t) => {
    setTechStack((prev) => prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]);
  };

  const lbl = { display: 'block', fontWeight: 600, marginBottom: 8, fontSize: 14, color: 'var(--text-primary)' };
  const fieldWrap = { marginBottom: 0 };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-primary)' }}>
      <Header />
      <div style={{ maxWidth: 780, margin: '0 auto', padding: '48px 24px' }} className="animate-slide-up">
        <button
          onClick={() => navigate('/')}
          style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: 13, fontWeight: 500, marginBottom: 24, display: 'flex', alignItems: 'center', gap: 6 }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19-7-7 7-7" /><path d="M19 12H5" /></svg>
          Back to Home
        </button>

        <div style={{ marginBottom: 36 }}>
          <div style={{ display: 'inline-block', padding: '4px 12px', backgroundColor: 'var(--accent-soft)', borderRadius: 6, fontSize: 12, fontWeight: 600, color: 'var(--accent)', marginBottom: 14, border: '1px solid rgba(59,130,246,0.2)' }}>Interviewer</div>
          <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8, letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>Configure Your Interview</h1>
          <p style={{ fontSize: 15, color: 'var(--text-secondary)', margin: 0, lineHeight: 1.6 }}>
            Provide context so the interviewer can ask relevant, role-specific questions and challenge you like a real interviewer would.
          </p>
        </div>

        <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: 32, display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={fieldWrap}>
            <label style={lbl}>Job Description or Role Requirements</label>
            <textarea
              value={jobDesc}
              onChange={(e) => setJobDesc(e.target.value)}
              placeholder="Paste the job description here so the interviewer can tailor questions to the actual requirements..."
              style={{ width: '100%', minHeight: 120, resize: 'vertical' }}
            />
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6 }}>
              The more context you provide, the more realistic and targeted the interview will be.
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            <div style={fieldWrap}>
              <label style={lbl}>Target Role</label>
              <select value={role} onChange={(e) => setRole(e.target.value)} style={{ width: '100%' }}>
                {roles.map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            <div style={fieldWrap}>
              <label style={lbl}>Experience Level</label>
              <select value={level} onChange={(e) => setLevel(e.target.value)} style={{ width: '100%' }}>
                {levels.map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
          </div>

          <div style={fieldWrap}>
            <label style={lbl}>Tech Stack</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {techOptions.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => toggleTech(t)}
                  style={{
                    padding: '7px 14px',
                    borderRadius: 20,
                    border: techStack.includes(t) ? '1px solid var(--accent)' : '1px solid var(--border-color)',
                    background: techStack.includes(t) ? 'var(--accent-soft)' : 'var(--bg-secondary)',
                    color: techStack.includes(t) ? 'var(--accent)' : 'var(--text-secondary)',
                    cursor: 'pointer',
                    fontSize: 13,
                    fontWeight: 500,
                    transition: 'all 0.2s',
                  }}
                >{t}</button>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            <div style={fieldWrap}>
              <label style={lbl}>Interview Type</label>
              <select value={type} onChange={(e) => setType(e.target.value)} style={{ width: '100%' }}>
                {types.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div style={fieldWrap}>
              <label style={lbl}>Duration</label>
              <select value={duration} onChange={(e) => setDuration(Number(e.target.value))} style={{ width: '100%' }}>
                {durations.map((d) => <option key={d} value={d}>{d} minutes</option>)}
              </select>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 28 }}>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', margin: 0, maxWidth: 400 }}>
            The interviewer will adapt questions in real-time based on your responses and probe deeper on areas that need attention.
          </p>
          <button
            onClick={() => onStart({ jobDesc, role, techStack, level, type, duration })}
            style={{
              padding: '14px 32px',
              background: 'var(--accent)',
              color: '#fff',
              border: 'none',
              borderRadius: 'var(--radius-sm)',
              cursor: 'pointer',
              fontWeight: 700,
              fontSize: 15,
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--accent-hover)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'var(--accent)'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            Begin Interview
          </button>
        </div>
      </div>
    </div>
  );
}
