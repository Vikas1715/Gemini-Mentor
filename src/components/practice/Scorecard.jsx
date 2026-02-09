import { useState, useEffect } from 'react';
import { generateInterviewScore } from '../../utils/practiceUtils';

function heuristicScore(transcript, config) {
  const base = 60;
  const qCount = transcript.filter((t) => t.speaker === 'You').length;
  const lenScore = Math.min(20, qCount * 2);
  const techMatches = transcript.reduce((acc, t) => {
    if (t.speaker === 'You') {
      const text = t.text.toLowerCase();
      (config.techStack || []).forEach((ts) => { if (text.includes(ts.toLowerCase())) acc += 1; });
    }
    return acc;
  }, 0);
  const techScore = Math.min(20, techMatches * 3);
  const total = Math.min(100, base + lenScore + techScore);
  return {
    overall: total,
    communication: Math.min(100, 50 + Math.floor(lenScore / 2)),
    technical: Math.min(100, 40 + techScore),
    problemSolving: Math.min(100, 40 + Math.floor(techScore / 2)),
    confidence: Math.min(100, 45 + Math.floor(lenScore / 2)),
    strengths: [], improvements: [],
    feedback: 'You have good fundamentals. Work on structuring answers using the STAR method and include more concrete technical details.',
    communicationTip: 'Keep answers structured with concrete examples.',
    technicalTip: 'Mention tools, tradeoffs, and complexity.',
    problemSolvingTip: 'Break down problems and test edge cases.',
    confidenceTip: 'Practice voice tone and pacing.',
  };
}

function ScoreBar({ label, value, tip }) {
  const color = value >= 80 ? 'var(--success)' : value >= 60 ? 'var(--accent)' : value >= 40 ? 'var(--warning)' : 'var(--danger)';
  return (
    <div style={{ padding: 16, backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>{label}</span>
        <span style={{ fontSize: 14, fontWeight: 700, color }}>{value}</span>
      </div>
      <div style={{ width: '100%', height: 4, backgroundColor: 'var(--bg-card)', borderRadius: 2, overflow: 'hidden' }}>
        <div style={{ width: `${value}%`, height: '100%', backgroundColor: color, borderRadius: 2, transition: 'width 1s ease' }} />
      </div>
      {tip && <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 8, lineHeight: 1.4 }}>{tip}</div>}
    </div>
  );
}

export default function Scorecard({ transcript = [], config = { techStack: [] } }) {
  const [scores, setScores] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    async function fetchScore() {
      setLoading(true);
      try {
        const result = await generateInterviewScore(transcript, config);
        if (!cancelled) setScores(result);
      } catch (err) {
        console.error('AI scoring failed, using fallback:', err);
        if (!cancelled) { setScores(heuristicScore(transcript, config)); setError('Estimated scores shown (AI evaluation unavailable).'); }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    if (transcript.length > 0) fetchScore();
    else { setScores(heuristicScore(transcript, config)); setLoading(false); }
    return () => { cancelled = true; };
  }, []);

  if (loading) {
    return (
      <div style={{ backgroundColor: 'var(--bg-card)', padding: 48, borderRadius: 'var(--radius)', border: '1px solid var(--border-color)', textAlign: 'center' }}>
        <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--accent)', marginBottom: 12 }}>Evaluating your performance...</div>
        <p style={{ color: 'var(--text-muted)', fontSize: 14, margin: 0 }}>
          Analyzing responses across communication, technical depth, problem-solving, and confidence.
        </p>
      </div>
    );
  }

  if (!scores) return null;

  const overall = scores.overall || 0;
  const grade = overall >= 90 ? 'Excellent' : overall >= 75 ? 'Good' : overall >= 60 ? 'Average' : 'Needs Work';
  const gradeColor = overall >= 90 ? 'var(--success)' : overall >= 75 ? 'var(--accent)' : overall >= 60 ? 'var(--warning)' : 'var(--danger)';

  return (
    <div style={{ backgroundColor: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', overflow: 'hidden' }}>
      {error && (
        <div style={{ padding: '10px 20px', backgroundColor: 'var(--warning-soft)', borderBottom: '1px solid rgba(245,158,11,0.2)', fontSize: 13, color: 'var(--warning)' }}>{error}</div>
      )}

      {/* Overall Score Header */}
      <div style={{ padding: '32px', textAlign: 'center', borderBottom: '1px solid var(--border-color)' }}>
        <div style={{ fontSize: 48, fontWeight: 800, color: gradeColor, lineHeight: 1 }}>{overall}</div>
        <div style={{ fontSize: 14, color: 'var(--text-muted)', marginTop: 4 }}>out of 100</div>
        <div style={{ display: 'inline-block', marginTop: 12, padding: '4px 14px', backgroundColor: `${gradeColor}18`, border: `1px solid ${gradeColor}30`, borderRadius: 20, fontSize: 13, fontWeight: 600, color: gradeColor }}>{grade}</div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginTop: 16, fontSize: 13, color: 'var(--text-muted)' }}>
          <span>Role: <strong style={{ color: 'var(--text-primary)' }}>{config.role}</strong></span>
          <span>Stack: <strong style={{ color: 'var(--text-primary)' }}>{(config.techStack || []).join(', ') || 'General'}</strong></span>
        </div>
      </div>

      {/* Score Bars */}
      <div style={{ padding: 24, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <ScoreBar label="Communication" value={scores.communication} tip={scores.communicationTip} />
        <ScoreBar label="Technical Knowledge" value={scores.technical} tip={scores.technicalTip} />
        <ScoreBar label="Problem Solving" value={scores.problemSolving} tip={scores.problemSolvingTip} />
        <ScoreBar label="Confidence" value={scores.confidence} tip={scores.confidenceTip} />
      </div>

      {/* Strengths & Improvements */}
      <div style={{ padding: '0 24px 24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div style={{ padding: 16, backgroundColor: 'var(--success-soft)', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(16,185,129,0.2)' }}>
          <h4 style={{ margin: '0 0 10px', fontSize: 14, color: 'var(--success)' }}>Strengths</h4>
          {(scores.strengths || []).length === 0 ? (
            <p style={{ fontSize: 13, color: 'var(--text-muted)', margin: 0 }}>Keep practicing to identify strengths.</p>
          ) : (
            <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6 }}>
              {scores.strengths.map((s, i) => <li key={i} style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.4 }}>{s}</li>)}
            </ul>
          )}
        </div>
        <div style={{ padding: 16, backgroundColor: 'var(--warning-soft)', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(245,158,11,0.2)' }}>
          <h4 style={{ margin: '0 0 10px', fontSize: 14, color: 'var(--warning)' }}>Areas to Improve</h4>
          {(scores.improvements || []).length === 0 ? (
            <p style={{ fontSize: 13, color: 'var(--text-muted)', margin: 0 }}>No major areas flagged.</p>
          ) : (
            <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6 }}>
              {scores.improvements.map((s, i) => <li key={i} style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.4 }}>{s}</li>)}
            </ul>
          )}
        </div>
      </div>

      {/* Feedback */}
      <div style={{ padding: '0 24px 28px' }}>
        <div style={{ padding: 18, backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', borderLeft: '3px solid var(--accent)' }}>
          <h4 style={{ margin: '0 0 8px', fontSize: 14, color: 'var(--accent)' }}>Interviewer Feedback</h4>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', margin: 0, lineHeight: 1.6 }}>{scores.feedback}</p>
        </div>
      </div>
    </div>
  );
}
