import { useRef, useState } from 'react';
import { generateProjectFromContent } from '../../utils/studyUtils';

export default function FileUploader({ inputData, setInputData, onGenerate, setLoading }) {
  const fileRef = useRef();
  const [localPreview, setLocalPreview] = useState('');

  const techOptions = ['React','Vue','Flutter','Node.js','FastAPI','Python','Java','C++','MySQL','MongoDB','TensorFlow','PyTorch'];
  const domains = ['Web','Mobile','AI/ML','Systems','Data'];

  const handleFile = async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setInputData(prev => ({ ...prev, fileName: f.name }));
    // Try to read plain text files for quick preview
    if (f.type === 'text/plain' || f.name.endsWith('.md')) {
      const txt = await f.text();
      setInputData(prev => ({ ...prev, pastedText: txt }));
      setLocalPreview(txt.slice(0, 1000));
    } else {
      setLocalPreview(`Uploaded: ${f.name}`);
    }
  };

  const toggleTech = (t) => {
    setInputData(prev => ({ ...prev, techStack: prev.techStack.includes(t) ? prev.techStack.filter(x=>x!==t) : [...prev.techStack, t] }));
  };

  const handleGenerate = async (mode='default') => {
    setLoading(true);
    try {
      const p = await generateProjectFromContent({ content: inputData.pastedText, subject: inputData.subject }, { ...inputData, mode });
      onGenerate(p);
    } catch (err) {
      console.error('Project generation failed:', err);
      alert('Failed to generate project. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ background: 'white', padding: 18, borderRadius: 12, boxShadow: '0 6px 20px rgba(102,126,234,0.06)' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 14 }}>
        <div>
          <label style={{ fontWeight: 700 }}>Upload PDF / Paste Text</label>
          <div style={{ display: 'flex', gap: 12, marginTop: 8, flexWrap: 'wrap' }}>
            <input ref={fileRef} type="file" accept=".pdf,.txt,.docx,.md" onChange={handleFile} />
            <textarea value={inputData.pastedText} onChange={(e)=>setInputData(prev=>({...prev, pastedText: e.target.value}))} placeholder="Or paste syllabus / notes here..." style={{ width: '100%', minHeight: 120, padding: 10, borderRadius: 8, border: '1px solid #eee' }} />
          </div>
          {localPreview && <div style={{ marginTop: 8, color: '#666', fontSize: 13 }}>{localPreview}</div>}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div>
            <label style={{ fontWeight: 700 }}>Subject / Topic (optional)</label>
            <input value={inputData.subject} onChange={(e)=>setInputData(prev=>({...prev, subject: e.target.value}))} placeholder="e.g., Operating Systems" style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #eee' }} />
          </div>
          <div>
            <label style={{ fontWeight: 700 }}>Academic Level</label>
            <select value={inputData.level} onChange={(e)=>setInputData(prev=>({...prev, level: e.target.value}))} style={{ width: '100%', padding: 10, borderRadius: 8 }}>
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div>
            <label style={{ fontWeight: 700 }}>Target Outcome</label>
            <select value={inputData.target} onChange={(e)=>setInputData(prev=>({...prev, target: e.target.value}))} style={{ width: '100%', padding: 10, borderRadius: 8 }}>
              <option>College project</option>
              <option>Resume project</option>
              <option>Hackathon project</option>
              <option>Startup idea</option>
            </select>
          </div>

          <div>
            <label style={{ fontWeight: 700 }}>Domain</label>
            <select value={inputData.domain} onChange={(e)=>setInputData(prev=>({...prev, domain: e.target.value}))} style={{ width: '100%', padding: 10, borderRadius: 8 }}>
              {domains.map(d=> <option key={d}>{d}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label style={{ fontWeight: 700 }}>Preferred Tech Stack (multi-select)</label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
            {techOptions.map(t=> (
              <button key={t} type="button" onClick={()=>toggleTech(t)} style={{ padding: '8px 12px', borderRadius: 20, border: inputData.techStack.includes(t)?'none':'1px solid #ddd', background: inputData.techStack.includes(t)?'#667eea':'white', color: inputData.techStack.includes(t)?'white':'#333', cursor: 'pointer' }}>{t}</button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10, alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={()=>handleGenerate('default')} style={{ padding: '10px 14px', borderRadius: 8, background: 'linear-gradient(135deg,#667eea,#764ba2)', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 700 }}>Generate Project</button>
            <button onClick={()=>handleGenerate('advanced')} style={{ padding: '10px 14px', borderRadius: 8, background: '#fff', border: '1px solid #ddd', cursor: 'pointer' }}>Regenerate (Advanced)</button>
            <button onClick={()=>handleGenerate('simplify')} style={{ padding: '10px 14px', borderRadius: 8, background: '#fff', border: '1px solid #ddd', cursor: 'pointer' }}>Simplify</button>
          </div>

          <div style={{ color: '#666', fontSize: 13 }}>Project Complexity: <strong>{inputData.complexity}</strong></div>
        </div>
      </div>
    </div>
  );
}
