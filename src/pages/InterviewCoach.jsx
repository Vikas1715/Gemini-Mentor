import { useNavigate } from 'react-router-dom';

export default function InterviewCoach() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: '40px', maxWidth: 900, margin: '0 auto' }}>
      <h2>🎤 AI Interview Coach</h2>
      <p style={{ color: '#666' }}>The interview coach feature has been consolidated under Practice Interviews for a unified experience.</p>
      <div style={{ marginTop: 20 }}>
        <button onClick={() => navigate('/practice')} style={{ padding: '12px 18px', background: 'linear-gradient(135deg,#667eea,#764ba2)', color: 'white', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 700 }}>Go to Practice Interview</button>
      </div>
    </div>
  );
}
