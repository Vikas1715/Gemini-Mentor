import Scorecard from '../../components/practice/Scorecard';

export default function InterviewCompletion({ result, onRestart }) {
  // result: { transcript, config }
  const { transcript, config } = result || {};

  return (
    <div style={{ maxWidth: 1000, margin: '20px auto', padding: 20 }}>
      <div style={{ textAlign: 'center', marginBottom: 20 }}>
        <h1 style={{ margin: 0, color: '#333' }}>🎉 Interview Completed</h1>
        <p style={{ color: '#666' }}>Great effort! Here's how you performed.</p>
      </div>

      <Scorecard transcript={transcript} config={config} />

      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 18 }}>
        <button onClick={onRestart} style={{ padding: '12px 18px', borderRadius: 8, border: '1px solid #ddd', background: 'white', cursor: 'pointer' }}>Retry Interview</button>
        <button onClick={()=>{
          // open printable report
          const w = window.open('', '_blank');
          const html = `
            <html><head><title>Interview Report</title></head>
            <body>
              <h1>Interview Report</h1>
              <h3>Role: ${config.role}</h3>
              <h3>Tech Stack: ${config.techStack.join(', ')}</h3>
              <hr />
              <h2>Transcript</h2>
              ${transcript.map(t=>`<p><strong>${t.speaker}:</strong> ${t.text}</p>`).join('')}
            </body></html>
          `;
          w.document.write(html);
          w.document.close();
          w.print();
        }} style={{ padding: '12px 18px', borderRadius: 8, border: 'none', background: 'linear-gradient(135deg,#667eea,#764ba2)', color: 'white', cursor: 'pointer', fontWeight: 700 }}>📥 Download Interview Report (PDF)</button>
      </div>
    </div>
  );
}
