import Header from '../../components/Header';
import Scorecard from '../../components/practice/Scorecard';

export default function InterviewCompletion({ result, onRestart }) {
  const { transcript, config } = result || {};

  const handleDownload = () => {
    const w = window.open('', '_blank');
    const html = `<!DOCTYPE html><html><head><title>Interview Report - ${config.role}</title>
    <style>body{font-family:Inter,-apple-system,sans-serif;padding:40px;max-width:800px;margin:0 auto;color:#222}
    h1{font-size:24px;margin-bottom:4px}h3{color:#555;font-weight:500}
    .q{background:#f0f4ff;padding:12px 16px;border-radius:8px;margin:8px 0;border-left:3px solid #3b82f6}
    .a{background:#f0fdf4;padding:12px 16px;border-radius:8px;margin:8px 0 16px;border-left:3px solid #10b981}</style></head>
    <body><h1>Interview Report</h1><h3>${config.role} | ${config.type} | ${config.level}</h3>
    <h3>Tech: ${(config.techStack || []).join(', ') || 'General'}</h3><hr/>
    <h2>Transcript</h2>${(transcript || []).map(t =>
      t.speaker === 'AI' ? `<div class="q"><strong>Interviewer:</strong> ${t.text}</div>`
        : `<div class="a"><strong>You:</strong> ${t.text}</div>`
    ).join('')}</body></html>`;
    w.document.write(html);
    w.document.close();
    w.print();
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-primary)' }}>
      <Header />
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '48px 24px' }} className="animate-slide-up">
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <div style={{ display: 'inline-block', padding: '4px 14px', backgroundColor: 'var(--success-soft)', borderRadius: 20, fontSize: 12, fontWeight: 600, color: 'var(--success)', marginBottom: 16, border: '1px solid rgba(16,185,129,0.2)' }}>
            Interview Complete
          </div>
          <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8, letterSpacing: '-0.02em' }}>
            Your Performance Report
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 15, margin: 0 }}>
            Here is a detailed analysis of your interview session.
          </p>
        </div>

        <Scorecard transcript={transcript} config={config} />

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 28 }}>
          <button
            onClick={onRestart}
            style={{
              padding: '12px 24px', borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-color)', background: 'var(--bg-card)',
              color: 'var(--text-primary)', cursor: 'pointer', fontWeight: 600, fontSize: 14,
            }}
          >Retry Interview</button>
          <button
            onClick={handleDownload}
            style={{
              padding: '12px 24px', borderRadius: 'var(--radius-sm)',
              border: 'none', background: 'var(--accent)', color: '#fff',
              cursor: 'pointer', fontWeight: 600, fontSize: 14,
            }}
          >Download Report (PDF)</button>
        </div>
      </div>
    </div>
  );
}
