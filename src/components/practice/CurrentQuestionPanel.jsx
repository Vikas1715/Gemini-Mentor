export default function CurrentQuestionPanel({ question, answer, setAnswer, onSubmit, timeLeft }) {
  return (
    <div style={{ height: '70vh', display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ background: '#fff', padding: 18, borderRadius: 10, border: '1px solid #eee', flex: '0 0 auto' }}>
        <div style={{ fontSize: 12, color: '#999', marginBottom: 6 }}>Interviewer Question</div>
        <div style={{ fontSize: 18, fontWeight: 700, color: '#333' }}>{question || 'Waiting for the next question...'}</div>
      </div>

      <div style={{ flex: 1, background: '#fff', padding: 14, borderRadius: 10, border: '1px solid #eee', display: 'flex', flexDirection: 'column' }}>
        <label style={{ fontWeight: 700, marginBottom: 8 }}>Your Answer</label>
        <textarea placeholder="Type your answer here..." value={answer} onChange={(e)=>setAnswer(e.target.value)} style={{ flex: 1, resize: 'none', padding: 12, borderRadius: 8, border: '1px solid #ddd' }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
          <div style={{ color: '#666' }}>Time left: <strong>{timeLeft}</strong></div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={()=>onSubmit('skip')} style={{ padding: '10px 14px', borderRadius: 8, border: '1px solid #ddd', background: '#fff', cursor: 'pointer' }}>Skip</button>
            <button onClick={()=>onSubmit('submit')} style={{ padding: '10px 14px', borderRadius: 8, border: 'none', background: 'linear-gradient(135deg,#667eea,#764ba2)', color: 'white', cursor: 'pointer', fontWeight: 700 }}>Submit & Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
