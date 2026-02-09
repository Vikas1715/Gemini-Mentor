import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';

const features = [
  {
    title: 'Practice Interview',
    desc: 'Face a realistic interviewer that adapts to your answers, probes deeper on weak spots, and scores your performance across communication, technical depth, and confidence.',
    path: '/practice',
    accent: '#3b82f6',
    tag: 'Interviewer',
    bullets: ['Adaptive follow-up questions', 'Role-specific technical depth', 'Detailed scorecard with tips'],
  },
  {
    title: 'Project Generator',
    desc: 'Convert your syllabus, notes, or any topic into a structured, resume-ready project complete with architecture, tech stack, and demo plan.',
    path: '/study',
    accent: '#10b981',
    tag: 'Instructor',
    bullets: ['Upload syllabus or paste notes', 'Domain and stack selection', 'Resume bullet points included'],
  },
  {
    title: 'Thinking Debugger',
    desc: 'Submit buggy code, math problems, or logic puzzles and get step-by-step reasoning, root cause analysis, and optimized solutions.',
    path: '/debugger',
    accent: '#f59e0b',
    tag: 'Support',
    bullets: ['Code, math, and logic modes', 'Step-by-step explanations', 'Interview-framed insights'],
  },
];

const stats = [
  { value: '4', label: 'Modes' },
  { value: 'Real-time', label: 'Feedback' },
  { value: 'Adaptive', label: 'Questioning' },
  { value: 'PDF', label: 'Reports' },
];

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-primary)' }}>
      <Header />

      {/* Hero */}
      <section style={{
        padding: '80px 32px 60px',
        textAlign: 'center',
        maxWidth: 820,
        margin: '0 auto',
      }} className="animate-slide-up">
        <div style={{
          display: 'inline-block',
          padding: '6px 16px',
          backgroundColor: 'var(--accent-soft)',
          borderRadius: 20,
          fontSize: 13,
          fontWeight: 600,
          color: 'var(--accent)',
          marginBottom: 24,
          border: '1px solid rgba(59, 130, 246, 0.2)',
        }}>
          AI-Powered Career Preparation
        </div>
        <h1 style={{
          fontSize: 'clamp(36px, 5vw, 56px)',
          fontWeight: 800,
          lineHeight: 1.1,
          marginBottom: 20,
          letterSpacing: '-0.03em',
          color: 'var(--text-primary)',
        }}>
          Your personal career mentor,<br />
          <span style={{ color: 'var(--accent)' }}>powered by intelligence</span>
        </h1>
        <p style={{
          fontSize: 'clamp(16px, 2vw, 19px)',
          color: 'var(--text-secondary)',
          maxWidth: 600,
          margin: '0 auto 36px',
          lineHeight: 1.6,
        }}>
          Practice interviews with an adaptive interviewer, generate resume-ready projects from your study material, and debug your thinking process step by step.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={() => navigate('/practice')}
            style={{
              padding: '14px 32px',
              backgroundColor: 'var(--accent)',
              color: '#fff',
              border: 'none',
              borderRadius: 'var(--radius-sm)',
              fontSize: 15,
              fontWeight: 600,
              cursor: 'pointer',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--accent-hover)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'var(--accent)'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            Start Interview Practice
          </button>
          <button
            onClick={() => navigate('/study')}
            style={{
              padding: '14px 32px',
              backgroundColor: 'transparent',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-sm)',
              fontSize: 15,
              fontWeight: 600,
              cursor: 'pointer',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--text-muted)'; e.currentTarget.style.backgroundColor = 'var(--bg-card)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border-color)'; e.currentTarget.style.backgroundColor = 'transparent'; }}
          >
            Generate a Project
          </button>
        </div>
      </section>

      {/* Stats Bar */}
      <section style={{
        display: 'flex',
        justifyContent: 'center',
        gap: 48,
        padding: '32px',
        borderTop: '1px solid var(--border-color)',
        borderBottom: '1px solid var(--border-color)',
        flexWrap: 'wrap',
      }}>
        {stats.map((s, i) => (
          <div key={i} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 24, fontWeight: 700, color: 'var(--text-primary)' }}>{s.value}</div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </section>

      {/* Feature Cards */}
      <section style={{
        padding: '80px 32px',
        maxWidth: 1200,
        margin: '0 auto',
      }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 800, marginBottom: 14, letterSpacing: '-0.02em' }}>
            Three tools. One platform.
          </h2>
          <p style={{ fontSize: 17, color: 'var(--text-secondary)', maxWidth: 540, margin: '0 auto' }}>
            Each module is independently powerful, yet designed to work together for complete career preparation.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 24,
        }}>
          {features.map((f, i) => (
            <div
              key={i}
              onClick={() => navigate(f.path)}
              style={{
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-lg)',
                padding: '32px',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
                display: 'flex',
                flexDirection: 'column',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = f.accent;
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = `0 8px 32px ${f.accent}15`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-color)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div style={{
                display: 'inline-flex',
                padding: '5px 12px',
                backgroundColor: `${f.accent}18`,
                borderRadius: 6,
                fontSize: 12,
                fontWeight: 600,
                color: f.accent,
                marginBottom: 18,
                width: 'fit-content',
                border: `1px solid ${f.accent}30`,
              }}>
                {f.tag}
              </div>
              <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 10, color: 'var(--text-primary)' }}>
                {f.title}
              </h3>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 20, flex: 1 }}>
                {f.desc}
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 20px 0', display: 'flex', flexDirection: 'column', gap: 8 }}>
                {f.bullets.map((b, j) => (
                  <li key={j} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--text-secondary)' }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={f.accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                    {b}
                  </li>
                ))}
              </ul>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 14,
                fontWeight: 600,
                color: f.accent,
              }}>
                Get started
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How it Works */}
      <section style={{
        padding: '80px 32px',
        backgroundColor: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-color)',
        borderBottom: '1px solid var(--border-color)',
      }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 36px)', fontWeight: 800, marginBottom: 14 }}>How it works</h2>
            <p style={{ fontSize: 16, color: 'var(--text-secondary)', maxWidth: 500, margin: '0 auto' }}>
              No sign-up required. Pick a tool, provide your inputs, and get actionable results in seconds.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 24 }}>
            {[
              { step: '01', title: 'Choose your module', desc: 'Interview practice, project generation, or debugging.' },
              { step: '02', title: 'Provide context', desc: 'Your role, resume, code, notes, or problem statement.' },
              { step: '03', title: 'Get intelligent results', desc: 'Adaptive questions, structured projects, or step-by-step analysis.' },
              { step: '04', title: 'Review and improve', desc: 'Detailed scorecards, feedback, and downloadable reports.' },
            ].map((item, i) => (
              <div key={i} style={{
                padding: 28,
                backgroundColor: 'var(--bg-card)',
                borderRadius: 'var(--radius)',
                border: '1px solid var(--border-color)',
              }}>
                <div style={{
                  fontSize: 28,
                  fontWeight: 800,
                  color: 'var(--accent)',
                  marginBottom: 12,
                  opacity: 0.6,
                }}>{item.step}</div>
                <h4 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8, color: 'var(--text-primary)' }}>{item.title}</h4>
                <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.5, margin: 0 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{
        padding: '80px 32px',
        textAlign: 'center',
      }}>
        <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 800, marginBottom: 16 }}>
          Ready to level up?
        </h2>
        <p style={{ fontSize: 17, color: 'var(--text-secondary)', marginBottom: 32, maxWidth: 480, margin: '0 auto 32px' }}>
          Start your first mock interview or generate a project idea right now. No account needed.
        </p>
        <button
          onClick={() => navigate('/practice')}
          style={{
            padding: '16px 40px',
            backgroundColor: 'var(--accent)',
            color: '#fff',
            border: 'none',
            borderRadius: 'var(--radius-sm)',
            fontSize: 16,
            fontWeight: 700,
            cursor: 'pointer',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--accent-hover)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'var(--accent)'; }}
        >
          Get Started Free
        </button>
      </section>

      {/* Footer */}
      <footer style={{
        padding: '24px 32px',
        borderTop: '1px solid var(--border-color)',
        textAlign: 'center',
      }}>
        <p style={{ margin: 0, fontSize: 13, color: 'var(--text-muted)' }}>
          Career Companion -- AI-powered interview prep, project generation, and debugging.
        </p>
      </footer>
    </div>
  );
}
