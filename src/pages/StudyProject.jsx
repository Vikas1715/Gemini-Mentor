import { useState } from 'react';
import StudyInput from '../components/study/FileUploader';
import ProjectOutput from '../components/study/ProjectOutput';

export default function StudyProject() {
  const [inputData, setInputData] = useState({
    fileName: null,
    pastedText: '',
    subject: '',
    level: 'Intermediate',
    target: 'College project',
    domain: 'Web',
    techStack: [],
    complexity: 'Medium'
  });

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(false);

  return (
    <div style={{ padding: '24px', maxWidth: 1100, margin: '0 auto' }}>
      <h2 style={{ marginBottom: 8 }}>📚 Study → Project Generator</h2>
      <p style={{ marginTop: 0, color: '#666' }}>Convert your study material into resume-ready, demoable project ideas.</p>

      <StudyInput
        inputData={inputData}
        setInputData={setInputData}
        onGenerate={(p) => setProject(p)}
        setLoading={setLoading}
      />

      <div style={{ marginTop: 20 }}>
        <ProjectOutput project={project} loading={loading} onRegenerate={(p)=>setProject(p)} />
      </div>
    </div>
  );
}
