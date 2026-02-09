function scoreFromTranscript(transcript, config) {
  // Simple heuristic scoring: length and tech keywords
  const base = 60;
  const qCount = transcript.filter(t=>t.speaker==='You').length;
  const lenScore = Math.min(20, qCount * 2);
  const techMatches = transcript.reduce((acc, t)=>{
    if (t.speaker === 'You') {
      const text = t.text.toLowerCase();
      config.techStack.forEach(ts=>{ if (text.includes(ts.toLowerCase())) acc += 1; });
    }
    return acc;
  },0);
  const techScore = Math.min(20, techMatches * 3);
  const total = Math.min(100, base + lenScore + techScore);

  return {
    overall: total,
    communication: Math.min(100, 50 + Math.floor(lenScore/2)),
    technical: Math.min(100, 40 + techScore),
    problemSolving: Math.min(100, 40 + Math.floor(techScore/2)),
    confidence: Math.min(100, 45 + Math.floor(lenScore/2))
  };
}

export default function Scorecard({ transcript = [], config = { techStack: [] } }) {
  const scores = scoreFromTranscript(transcript, config);

  const strengths = [];
  const improvements = [];

  if (scores.technical > 70) strengths.push('Solid technical knowledge relevant to the role.');
  if (scores.communication > 70) strengths.push('Clear communication and structured answers.');
  if (scores.problemSolving > 70) strengths.push('Demonstrates effective problem solving.');

  if (scores.technical < 60) improvements.push('Provide more concrete examples and mention specific technologies.');
  if (scores.communication < 60) improvements.push('Structure answers using STAR and give concise examples.');
  if (scores.confidence < 60) improvements.push('Practice speaking with more assertiveness and fewer fillers.');

  return (
    <div style={{ background: 'white', padding: 20, borderRadius: 10, border: '1px solid #eee' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ margin: 0 }}>{scores.overall} / 100</h2>
          <div style={{ color: '#666' }}>Performance: {scores.overall < 60 ? 'Poor' : scores.overall < 75 ? 'Average' : scores.overall < 90 ? 'Good' : 'Excellent'}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ color: '#666' }}>Role: <strong>{config.role}</strong></div>
          <div style={{ color: '#666' }}>Tech: <strong>{config.techStack.join(', ') || 'N/A'}</strong></div>
        </div>
      </div>

      <hr style={{ margin: '18px 0' }} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12 }}>
        <div style={{ padding: 12, borderRadius: 8, border: '1px solid #f0f0f0' }}>
          <div style={{ color: '#999' }}>Communication</div>
          <div style={{ fontWeight: 700 }}>{scores.communication}</div>
          <div style={{ color: '#666', marginTop: 8 }}>Keep answers structured; use concrete examples.</div>
        </div>

        <div style={{ padding: 12, borderRadius: 8, border: '1px solid #f0f0f0' }}>
          <div style={{ color: '#999' }}>Technical Knowledge</div>
          <div style={{ fontWeight: 700 }}>{scores.technical}</div>
          <div style={{ color: '#666', marginTop: 8 }}>Mention tools, tradeoffs, and complexity.</div>
        </div>

        <div style={{ padding: 12, borderRadius: 8, border: '1px solid #f0f0f0' }}>
          <div style={{ color: '#999' }}>Problem Solving</div>
          <div style={{ fontWeight: 700 }}>{scores.problemSolving}</div>
          <div style={{ color: '#666', marginTop: 8 }}>Break down problems and test edge cases.</div>
        </div>

        <div style={{ padding: 12, borderRadius: 8, border: '1px solid #f0f0f0' }}>
          <div style={{ color: '#999' }}>Confidence</div>
          <div style={{ fontWeight: 700 }}>{scores.confidence}</div>
          <div style={{ color: '#666', marginTop: 8 }}>Practice voice tone and pace.</div>
        </div>
      </div>

      <hr style={{ margin: '18px 0' }} />

      <div style={{ display: 'flex', gap: 20 }}>
        <div style={{ flex: 1 }}>
          <h4 style={{ marginTop: 0 }}>Strengths</h4>
          <ul>
            {strengths.length === 0 && <li>None identified strongly — keep practicing.</li>}
            {strengths.map((s,i) => <li key={i}>{s}</li>)}
          </ul>
        </div>

        <div style={{ flex: 1 }}>
          <h4 style={{ marginTop: 0 }}>Areas of Improvement</h4>
          <ul>
            {improvements.length === 0 && <li>Good job — no major improvements flagged.</li>}
            {improvements.map((s,i) => <li key={i}>{s}</li>)}
          </ul>
        </div>
      </div>

      <div style={{ marginTop: 18 }}>
        <h4 style={{ marginTop: 0 }}>Interviewer Feedback</h4>
        <p style={{ color: '#555' }}>You have good fundamentals. Work on structuring answers more tightly using the STAR method and include more concrete technical details when possible.</p>
      </div>
    </div>
  );
}
