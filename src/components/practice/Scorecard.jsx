import { useState, useEffect } from 'react';
import { generateInterviewScore } from '../../utils/practiceUtils';

function heuristicScore(transcript, config) {
  const base = 60;
  const qCount = transcript.filter((t) => t.speaker === 'You').length;
  const lenScore = Math.min(20, qCount * 2);
  const techMatches = transcript.reduce((acc, t) => {
    if (t.speaker === 'You') {
      const text = t.text.toLowerCase();
      (config.techStack || []).forEach((ts) => {
        if (text.includes(ts.toLowerCase())) acc += 1;
      });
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
    strengths: [],
    improvements: [],
    feedback: 'You have good fundamentals. Work on structuring answers more tightly using the STAR method and include more concrete technical details when possible.',
    communicationTip: 'Keep answers structured; use concrete examples.',
    technicalTip: 'Mention tools, tradeoffs, and complexity.',
    problemSolvingTip: 'Break down problems and test edge cases.',
    confidenceTip: 'Practice voice tone and pace.',
  };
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
        if (!cancelled) {
          setScores(heuristicScore(transcript, config));
          setError('AI scoring unavailable, showing estimated scores.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    if (transcript.length > 0) {
      fetchScore();
    } else {
      setScores(heuristicScore(transcript, config));
      setLoading(false);
    }
    return () => { cancelled = true; };
  }, []);

  if (loading) {
    return (
      <div style={{ background: 'white', padding: 40, borderRadius: 10, border: '1px solid #eee', textAlign: 'center' }}>
        <div style={{ fontSize: 22, color: '#667eea', marginBottom: 12 }}>Analyzing your interview...</div>
        <p style={{ color: '#666' }}>Our AI is evaluating your responses across communication, technical, problem-solving, and confidence dimensions.</p>
      </div>
    );
  }

  if (!scores) return null;

  const strengths = scores.strengths || [];
  const improvements = scores.improvements || [];

  return (
    <div style={{ background: 'white', padding: 20, borderRadius: 10, border: '1px solid #eee' }}>
      {error && (
        <div style={{ marginBottom: 14, padding: 10, backgroundColor: '#fffbeb', border: '1px solid #fde68a', borderRadius: 8, fontSize: 13, color: '#92400e' }}>
          {error}
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ margin: 0 }}>{scores.overall} / 100</h2>
          <div style={{ color: '#666' }}>
            Performance: {scores.overall < 60 ? 'Poor' : scores.overall < 75 ? 'Average' : scores.overall < 90 ? 'Good' : 'Excellent'}
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ color: '#666' }}>Role: <strong>{config.role}</strong></div>
          <div style={{ color: '#666' }}>Tech: <strong>{(config.techStack || []).join(', ') || 'N/A'}</strong></div>
        </div>
      </div>

      <hr style={{ margin: '18px 0' }} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12 }}>
        <div style={{ padding: 12, borderRadius: 8, border: '1px solid #f0f0f0' }}>
          <div style={{ color: '#999' }}>Communication</div>
          <div style={{ fontWeight: 700 }}>{scores.communication}</div>
          <div style={{ color: '#666', marginTop: 8 }}>{scores.communicationTip || 'Keep answers structured; use concrete examples.'}</div>
        </div>

        <div style={{ padding: 12, borderRadius: 8, border: '1px solid #f0f0f0' }}>
          <div style={{ color: '#999' }}>Technical Knowledge</div>
          <div style={{ fontWeight: 700 }}>{scores.technical}</div>
          <div style={{ color: '#666', marginTop: 8 }}>{scores.technicalTip || 'Mention tools, tradeoffs, and complexity.'}</div>
        </div>

        <div style={{ padding: 12, borderRadius: 8, border: '1px solid #f0f0f0' }}>
          <div style={{ color: '#999' }}>Problem Solving</div>
          <div style={{ fontWeight: 700 }}>{scores.problemSolving}</div>
          <div style={{ color: '#666', marginTop: 8 }}>{scores.problemSolvingTip || 'Break down problems and test edge cases.'}</div>
        </div>

        <div style={{ padding: 12, borderRadius: 8, border: '1px solid #f0f0f0' }}>
          <div style={{ color: '#999' }}>Confidence</div>
          <div style={{ fontWeight: 700 }}>{scores.confidence}</div>
          <div style={{ color: '#666', marginTop: 8 }}>{scores.confidenceTip || 'Practice voice tone and pace.'}</div>
        </div>
      </div>

      <hr style={{ margin: '18px 0' }} />

      <div style={{ display: 'flex', gap: 20 }}>
        <div style={{ flex: 1 }}>
          <h4 style={{ marginTop: 0 }}>Strengths</h4>
          <ul>
            {strengths.length === 0 && <li>None identified strongly -- keep practicing.</li>}
            {strengths.map((s, i) => <li key={i}>{s}</li>)}
          </ul>
        </div>

        <div style={{ flex: 1 }}>
          <h4 style={{ marginTop: 0 }}>Areas of Improvement</h4>
          <ul>
            {improvements.length === 0 && <li>Good job -- no major improvements flagged.</li>}
            {improvements.map((s, i) => <li key={i}>{s}</li>)}
          </ul>
        </div>
      </div>

      <div style={{ marginTop: 18 }}>
        <h4 style={{ marginTop: 0 }}>Interviewer Feedback</h4>
        <p style={{ color: '#555' }}>{scores.feedback || 'You have good fundamentals. Work on structuring answers more tightly using the STAR method and include more concrete technical details when possible.'}</p>
      </div>
    </div>
  );
}
