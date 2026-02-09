export default function InterviewChat({ transcript }) {
  return (
    <div style={{ height: '70vh', overflowY: 'auto', padding: 16, background: '#fff', borderRadius: 10, border: '1px solid #eee' }}>
      {transcript.length === 0 && <div style={{ color: '#777' }}>The interview transcript will appear here.</div>}
      {transcript.map((item, idx) => (
        <div key={idx} style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 12, color: '#999' }}>{item.time}</div>
          <div style={{ marginTop: 6, display: 'flex', gap: 12 }}>
            <div style={{ width: 10, height: 10, borderRadius: 5, background: item.speaker === 'AI' ? '#667eea' : '#e2e8f0', marginTop: 6 }} />
            <div>
              <div style={{ fontWeight: 700, color: item.speaker === 'AI' ? '#333' : '#444' }}>{item.speaker}</div>
              <div style={{ color: '#333', marginTop: 6, whiteSpace: 'pre-wrap' }}>{item.text}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
