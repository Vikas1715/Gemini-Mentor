import { useRef, useState } from 'react';
import { generateProjectFromContent } from '../../utils/studyUtils';

export default function FileUploader({ inputData, setInputData, onGenerate, setLoading }) {
  const fileRef = useRef();
  const [localPreview, setLocalPreview] = useState('');

  const techOptions = ['React', 'Vue', 'Flutter', 'Node.js', 'FastAPI', 'Python', 'Java', 'C++', 'MySQL', 'MongoDB', 'TensorFlow', 'PyTorch'];
  const domains = ['Web', 'Mobile', 'AI/ML', 'Systems', 'Data'];

  const handleFile = async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setInputData((prev) => ({ ...prev, fileName: f.name }));
    if (f.type === 'text/plain' || f.name.endsWith('.md')) {
      const txt = await f.text();
      setInputData((prev) => ({ ...prev, pastedText: txt }));
      setLocalPreview(txt.slice(0, 500));
    } else {
      setLocalPreview(`Uploaded: ${f.name}`);
    }
  };

  const toggleTech = (t) => {
    setInputData((prev) => ({ ...prev, techStack: prev.techStack.includes(t) ? prev.techStack.filter((x) => x !== t) : [...prev.techStack, t] }));
  };

  const handleGenerate = async (mode = 'default') => {
    setLoading(true);
    try {
      const p = await generateProjectFromContent({ content: inputData.pastedText, subject: inputData.subject }, { ...inputData, mode });
      onGenerate(p);
    } catch (err) {
      console.error('Project generation failed:', err);
    } finally {
      setLoading(false);
    }
  };

  const lbl = { display: 'block', fontWeight: 600, marginBottom: 8, fontSize: 14, color: 'var(--text-primary)' };

  return (
    <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: 28, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div>
        <label style={lbl}>Upload File or Paste Content</label>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'start' }}>
          <button
            onClick={() => fileRef.current?.click()}
            style={{
              padding: '10px 20px', backgroundColor: 'var(--bg-secondary)', border: '1px dashed var(--border-hover)',
              borderRadius: 'var(--radius-sm)', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: 13, fontWeight: 500,
            }}
          >
            Choose File (.pdf, .txt, .md)
          </button>
          <input ref={fileRef} type="file" accept=".pdf,.txt,.docx,.md" onChange={handleFile} style={{ display: 'none' }} />
          {inputData.fileName && <span style={{ fontSize: 13, color: 'var(--text-muted)', alignSelf: 'center' }}>{inputData.fileName}</span>}
        </div>
        <textarea
          value={inputData.pastedText}
          onChange={(e) => setInputData((prev) => ({ ...prev, pastedText: e.target.value }))}
          placeholder="Or paste your syllabus, notes, or study material here..."
          style={{ width: '100%', minHeight: 120, marginTop: 12, resize: 'vertical' }}
        />
        {localPreview && <div style={{ marginTop: 6, color: 'var(--text-muted)', fontSize: 12, fontStyle: 'italic' }}>{localPreview}</div>}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div>
          <label style={lbl}>Subject / Topic</label>
          <input value={inputData.subject} onChange={(e) => setInputData((prev) => ({ ...prev, subject: e.target.value }))} placeholder="e.g., Operating Systems" style={{ width: '100%' }} />
        </div>
        <div>
          <label style={lbl}>Academic Level</label>
          <select value={inputData.level} onChange={(e) => setInputData((prev) => ({ ...prev, level: e.target.value }))} style={{ width: '100%' }}>
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div>
          <label style={lbl}>Target Outcome</label>
          <select value={inputData.target} onChange={(e) => setInputData((prev) => ({ ...prev, target: e.target.value }))} style={{ width: '100%' }}>
            <option>College project</option>
            <option>Resume project</option>
            <option>Hackathon project</option>
            <option>Startup idea</option>
          </select>
        </div>
        <div>
          <label style={lbl}>Domain</label>
          <select value={inputData.domain} onChange={(e) => setInputData((prev) => ({ ...prev, domain: e.target.value }))} style={{ width: '100%' }}>
            {domains.map((d) => <option key={d}>{d}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label style={lbl}>Preferred Tech Stack</label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {techOptions.map((t) => (
            <button key={t} type="button" onClick={() => toggleTech(t)} style={{
              padding: '7px 14px', borderRadius: 20,
              border: inputData.techStack.includes(t) ? '1px solid var(--accent)' : '1px solid var(--border-color)',
              background: inputData.techStack.includes(t) ? 'var(--accent-soft)' : 'var(--bg-secondary)',
              color: inputData.techStack.includes(t) ? 'var(--accent)' : 'var(--text-secondary)',
              cursor: 'pointer', fontSize: 13, fontWeight: 500,
            }}>{t}</button>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', gap: 10, alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={() => handleGenerate('default')} style={{ padding: '12px 24px', borderRadius: 'var(--radius-sm)', background: 'var(--accent)', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 14 }}>
            Generate Project
          </button>
          <button onClick={() => handleGenerate('advanced')} style={{ padding: '12px 18px', borderRadius: 'var(--radius-sm)', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: 13, fontWeight: 500 }}>
            Advanced
          </button>
          <button onClick={() => handleGenerate('simplify')} style={{ padding: '12px 18px', borderRadius: 'var(--radius-sm)', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: 13, fontWeight: 500 }}>
            Simplify
          </button>
        </div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Complexity: <strong style={{ color: 'var(--text-secondary)' }}>{inputData.complexity}</strong></div>
      </div>
    </div>
  );
}
