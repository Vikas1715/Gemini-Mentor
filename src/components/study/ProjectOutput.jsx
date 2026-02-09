import { useEffect, useState } from 'react';

function DownloadButton({ project }) {
  const downloadJSON = () => {
    const blob = new Blob([JSON.stringify(project, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = (project.title || 'project') + '.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(JSON.stringify(project, null, 2));
    alert('Project JSON copied to clipboard');
  };

  const btnStyle = {
    padding: '8px 14px', borderRadius: 'var(--radius-sm)', background: 'var(--bg-secondary)',
    border: '1px solid var(--border-color)', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: 12, fontWeight: 500,
  };

  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <button onClick={downloadJSON} style={{ ...btnStyle, background: 'var(--accent)', color: '#fff', border: 'none', fontWeight: 600 }}>Download JSON</button>
      <button onClick={copyToClipboard} style={btnStyle}>Copy</button>
      <button onClick={() => window.print()} style={btnStyle}>Print</button>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <h4 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 10, paddingBottom: 8, borderBottom: '1px solid var(--border-color)' }}>{title}</h4>
      {children}
    </div>
  );
}

export default function ProjectOutput({ project, loading, onRegenerate }) {
  const [, setExpanded] = useState(true);

  useEffect(() => { if (project) setExpanded(true); }, [project]);

  if (loading) return (
    <div style={{ padding: 48, textAlign: 'center', backgroundColor: 'var(--bg-card)', borderRadius: 'var(--radius)', border: '1px solid var(--border-color)' }}>
      <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--accent)', marginBottom: 8 }}>Generating your project...</div>
      <div style={{ color: 'var(--text-muted)', fontSize: 14 }}>Analyzing your study material and building a detailed project plan.</div>
    </div>
  );

  if (!project) return (
    <div style={{ padding: 32, backgroundColor: 'var(--bg-card)', borderRadius: 'var(--radius)', border: '1px solid var(--border-color)', textAlign: 'center' }}>
      <h3 style={{ marginTop: 0, fontSize: 18, fontWeight: 700, color: 'var(--text-secondary)' }}>Your project will appear here</h3>
      <p style={{ color: 'var(--text-muted)', fontSize: 14, margin: 0 }}>Paste study material and click Generate Project to get started.</p>
    </div>
  );

  return (
    <div style={{ backgroundColor: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{ padding: 28, borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: 16, flexWrap: 'wrap' }}>
        <div style={{ flex: 1 }}>
          <h2 style={{ margin: '0 0 8px', fontSize: 22, fontWeight: 800, letterSpacing: '-0.02em' }}>{project.title}</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 14, margin: 0, lineHeight: 1.6 }}>{project.problemStatement}</p>
        </div>
        <DownloadButton project={project} />
      </div>

      {/* Content */}
      <div style={{ padding: 28, display: 'flex', flexDirection: 'column' }}>
        <Section title="Objectives">
          <ul style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 6 }}>
            {(project.objectives || []).map((o, i) => <li key={i} style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.5 }}>{o}</li>)}
          </ul>
        </Section>

        <Section title="Features & Modules">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {(project.features || []).map((f, i) => (
              <div key={i} style={{ padding: 14, borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
                <strong style={{ color: 'var(--text-primary)', fontSize: 14 }}>{f.name}</strong>
                <div style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 4, lineHeight: 1.4 }}>{f.desc}</div>
              </div>
            ))}
          </div>
        </Section>

        <Section title="System Architecture">
          <div style={{ color: 'var(--text-secondary)', fontSize: 14, whiteSpace: 'pre-wrap', lineHeight: 1.6, padding: 16, backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', fontFamily: 'monospace' }}>{project.architecture}</div>
        </Section>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <Section title="Tech Stack">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {Object.entries(project.techStack || {}).map(([k, v]) => (
                <div key={k} style={{ fontSize: 13 }}>
                  <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>{k}:</span>{' '}
                  <span style={{ color: 'var(--text-secondary)' }}>{(v || []).join(', ')}</span>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Data Flow">
            <div style={{ color: 'var(--text-secondary)', fontSize: 14, whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>{project.dataFlow}</div>
          </Section>
        </div>

        <Section title="Demo / Presentation Plan">
          <ol style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 6 }}>
            {(project.demoPlan || []).map((p, i) => <li key={i} style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.5 }}>{p}</li>)}
          </ol>
        </Section>

        <Section title="Resume-Ready Description">
          <ul style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 6 }}>
            {(project.resumePoints || []).map((r, i) => <li key={i} style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.5 }}>{r}</li>)}
          </ul>
        </Section>
      </div>

      {/* Footer Actions */}
      <div style={{ padding: '16px 28px', borderTop: '1px solid var(--border-color)', display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
        <button onClick={() => onRegenerate(project)} style={{ padding: '10px 18px', borderRadius: 'var(--radius-sm)', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: 13, fontWeight: 500 }}>Regenerate</button>
        <button onClick={() => { navigator.clipboard.writeText(JSON.stringify(project, null, 2)); alert('Copied!'); }} style={{ padding: '10px 18px', borderRadius: 'var(--radius-sm)', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: 13, fontWeight: 500 }}>Copy Full JSON</button>
      </div>
    </div>
  );
}
