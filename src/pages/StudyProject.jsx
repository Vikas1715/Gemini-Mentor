import { useState } from 'react';
import Header from '../components/Header';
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
    complexity: 'Medium',
  });

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(false);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-primary)' }}>
      <Header />
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '48px 24px' }} className="animate-slide-up">
        <div style={{ marginBottom: 36 }}>
          <div style={{ display: 'inline-block', padding: '4px 12px', backgroundColor: 'var(--success-soft)', borderRadius: 6, fontSize: 12, fontWeight: 600, color: 'var(--success)', marginBottom: 14, border: '1px solid rgba(16,185,129,0.2)' }}>
            Instructor
          </div>
          <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8, letterSpacing: '-0.02em' }}>
            Project Generator
          </h1>
          <p style={{ fontSize: 15, color: 'var(--text-secondary)', margin: 0, lineHeight: 1.6, maxWidth: 600 }}>
            Convert your study material, syllabus, or any topic into a structured, resume-ready project with architecture, tech stack, and demo plan.
          </p>
        </div>

        <StudyInput inputData={inputData} setInputData={setInputData} onGenerate={(p) => setProject(p)} setLoading={setLoading} />

        <div style={{ marginTop: 24 }}>
          <ProjectOutput project={project} loading={loading} onRegenerate={(p) => setProject(p)} />
        </div>
      </div>
    </div>
  );
}
