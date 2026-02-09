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

  return (
    <div style={{ display: 'flex', gap: 10 }}>
      <button onClick={downloadJSON} style={{ padding: '10px 12px', borderRadius: 8, background: 'linear-gradient(135deg,#667eea,#764ba2)', color: 'white', border: 'none', cursor: 'pointer' }}>📥 Download JSON</button>
      <button onClick={copyToClipboard} style={{ padding: '10px 12px', borderRadius: 8, background: '#fff', border: '1px solid #ddd', cursor: 'pointer' }}>📋 Copy</button>
      <button onClick={() => window.print()} style={{ padding: '10px 12px', borderRadius: 8, background: '#fff', border: '1px solid #ddd', cursor: 'pointer' }}>🖨️ Print / PDF</button>
    </div>
  );
}

export default function ProjectOutput({ project, loading, onRegenerate }) {
  const [expanded, setExpanded] = useState(true);

  useEffect(()=>{
    if (project) setExpanded(true);
  }, [project]);

  if (loading) return (
    <div style={{ padding: 20, textAlign: 'center', background: 'white', borderRadius: 12 }}>
      <div style={{ fontSize: 22 }}>Generating project with AI...</div>
      <div style={{ color: '#666' }}>Gemini is analyzing your study material and creating a detailed project plan.</div>
    </div>
  );

  if (!project) return (
    <div style={{ padding: 20, background: '#fff', borderRadius: 12, border: '1px solid #eee' }}>
      <h3 style={{ marginTop: 0 }}>Your project will appear here</h3>
      <p style={{ color: '#666' }}>Paste study material and click <strong>Generate Project</strong>.</p>
    </div>
  );

  return (
    <div style={{ background: 'white', padding: 18, borderRadius: 12, border: '1px solid #eee' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <div>
          <h2 style={{ margin: 0 }}>{project.title}</h2>
          <div style={{ color: '#666' }}>{project.problemStatement}</div>
        </div>
        <DownloadButton project={project} />
      </div>

      <hr style={{ margin: '14px 0' }} />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 12 }}>
        <section>
          <h4 style={{ margin: '8px 0' }}>Project Objectives</h4>
          <ul>{project.objectives.map((o,i)=>(<li key={i}>{o}</li>))}</ul>
        </section>

        <section>
          <h4 style={{ margin: '8px 0' }}>Features & Modules</h4>
          {project.features.map((f,i)=> (
            <div key={i} style={{ padding: 10, borderRadius: 8, border: '1px solid #f0f0f0', marginBottom: 8 }}>
              <strong>{f.name}</strong>
              <div style={{ color: '#555' }}>{f.desc}</div>
            </div>
          ))}
        </section>

        <section>
          <h4 style={{ margin: '8px 0' }}>System Architecture</h4>
          <div style={{ color: '#555', whiteSpace: 'pre-wrap' }}>{project.architecture}</div>
        </section>

        <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div>
            <h4 style={{ margin: '8px 0' }}>Tech Stack</h4>
            <ul>
              {Object.entries(project.techStack).map(([k,v]) => (
                <li key={k}><strong>{k}:</strong> {v.join(', ')}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ margin: '8px 0' }}>Data Flow</h4>
            <div style={{ color: '#555', whiteSpace: 'pre-wrap' }}>{project.dataFlow}</div>
          </div>
        </section>

        <section>
          <h4 style={{ margin: '8px 0' }}>Demo / Presentation Plan</h4>
          <ol>{project.demoPlan.map((p,i)=>(<li key={i}>{p}</li>))}</ol>
        </section>

        <section>
          <h4 style={{ margin: '8px 0' }}>Resume-Ready Description</h4>
          <ul>{project.resumePoints.map((r,i)=>(<li key={i}>{r}</li>))}</ul>
        </section>
      </div>

      <div style={{ marginTop: 14, display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
        <button onClick={()=>onRegenerate(project)} style={{ padding: '10px 12px', borderRadius: 8, background: '#fff', border: '1px solid #ddd', cursor: 'pointer' }}>Regenerate</button>
        <button onClick={()=>{ navigator.clipboard.writeText(JSON.stringify(project, null, 2)); alert('Copied full project to clipboard'); }} style={{ padding: '10px 12px', borderRadius: 8, background: '#fff', border: '1px solid #ddd', cursor: 'pointer' }}>Copy Full JSON</button>
      </div>
    </div>
  );
}
