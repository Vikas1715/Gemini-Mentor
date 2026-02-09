import { useState } from 'react';

export default function PreInterviewSetup({ onStart }) {
  const [resumeFile, setResumeFile] = useState(null);
  const [jobDesc, setJobDesc] = useState('');
  const [role, setRole] = useState('Software Engineer');
  const [techStack, setTechStack] = useState([]);
  const [level, setLevel] = useState('0-2 Years');
  const [type, setType] = useState('Mixed');
  const [duration, setDuration] = useState(30);

  const techOptions = ['Java', 'Python', 'C++', 'React', 'Node.js', 'SQL', 'MongoDB', 'DSA', 'System Design', 'Machine Learning'];
  const roles = ['Software Engineer','Backend Developer','Data Analyst','ML Engineer','Android Developer','Frontend Engineer'];
  const levels = ['Fresher','Internship','0-2 Years','2-5 Years','Senior'];
  const types = ['Technical','HR','Behavioral','Mixed'];
  const durations = [15,30,45];

  const toggleTech = (t) => {
    setTechStack(prev => prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t]);
  };

  return (
    <div style={{ maxWidth: 1000, margin: '20px auto', padding: 20 }}>
      <header style={{ marginBottom: 20 }}>
        <h1 style={{ margin: 0, color: '#333' }}>Practice Interview</h1>
        <p style={{ marginTop: 6, color: '#666' }}>Practice like a real interview, not a Q&A bot.</p>
      </header>

      <section style={{ background: '#fff', padding: 20, borderRadius: 10, border: '1px solid #eee' }}>
        <label style={{ display: 'block', fontWeight: 700, marginBottom: 8 }}>Upload your resume (optional)</label>
        <input type="file" accept=".pdf,.doc,.docx" onChange={(e)=>setResumeFile(e.target.files?.[0]||null)} />
        {resumeFile && <div style={{ marginTop: 8, color: '#444' }}>{resumeFile.name}</div>}

        <div style={{ marginTop: 18 }}>
          <label style={{ display: 'block', fontWeight: 700, marginBottom: 8 }}>Paste job description or role requirements</label>
          <textarea value={jobDesc} onChange={(e)=>setJobDesc(e.target.value)} placeholder="Paste job description or role requirements..." style={{ width: '100%', minHeight: 120, padding: 10, borderRadius: 8, border: '1px solid #ddd' }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 18 }}>
          <div>
            <label style={{ display: 'block', fontWeight: 700, marginBottom: 8 }}>Role</label>
            <select value={role} onChange={(e)=>setRole(e.target.value)} style={{ width: '100%', padding: 10, borderRadius: 8 }}>
              {roles.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: 700, marginBottom: 8 }}>Interview Level</label>
            <select value={level} onChange={(e)=>setLevel(e.target.value)} style={{ width: '100%', padding: 10, borderRadius: 8 }}>
              {levels.map(l => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
        </div>

        <div style={{ marginTop: 18 }}>
          <label style={{ display: 'block', fontWeight: 700, marginBottom: 8 }}>Tech Stack (select multiple)</label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {techOptions.map(t => (
              <button key={t} type="button" onClick={()=>toggleTech(t)} style={{
                padding: '8px 12px', borderRadius: 20, border: techStack.includes(t)?'none':'1px solid #ddd', background: techStack.includes(t)?'#667eea':'white', color: techStack.includes(t)?'white':'#333', cursor: 'pointer'
              }}>{t}</button>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 18 }}>
          <div>
            <label style={{ display: 'block', fontWeight: 700, marginBottom: 8 }}>Interview Type</label>
            <select value={type} onChange={(e)=>setType(e.target.value)} style={{ width: '100%', padding: 10, borderRadius: 8 }}>
              {types.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: 700, marginBottom: 8 }}>Duration (minutes)</label>
            <select value={duration} onChange={(e)=>setDuration(Number(e.target.value))} style={{ width: '100%', padding: 10, borderRadius: 8 }}>
              {durations.map(d => <option key={d} value={d}>{d} min</option>)}
            </select>
          </div>
        </div>

        <div style={{ marginTop: 22, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ color: '#666' }}>When you're ready, start the interview. We will simulate a realistic human interviewer.</div>
          <button onClick={()=>onStart({ resumeFile, jobDesc, role, techStack, level, type, duration })} style={{ padding: '12px 20px', background: 'linear-gradient(135deg,#667eea,#764ba2)', color: 'white', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 700 }}>Start Interview</button>
        </div>
      </section>
    </div>
  );
}
