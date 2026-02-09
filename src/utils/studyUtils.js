export async function generateProjectFromContent(contentObj, config) {
  // very small heuristic generator for frontend demo
  const content = (contentObj.content || contentObj.pastedText || '').trim();
  const subject = contentObj.subject || config.subject || (content.split('\n')[0] || 'Study Material');

  const title = `${subject} — ${config.target} (${config.domain})`;
  const problemStatement = `Build a ${config.domain.toLowerCase()} project that applies concepts from ${subject} to solve a practical problem for learners or small teams.`;

  const objectives = [
    `Demonstrate key concepts from ${subject}`,
    'Produce a working demo with end-to-end flow',
    'Be explainable in an interview and resume-friendly',
    'Use the selected tech stack and deployment plan'
  ];

  const keywords = extractKeywords(content);
  const features = [
    { name: 'User Module', desc: `User sign-in, profile, and project dashboard. Uses ${config.techStack.join(', ') || 'standard web stack'}.` },
    { name: 'Admin / Instructor Module', desc: 'Manage content, review submissions, and view analytics.' },
    { name: 'Core System Logic', desc: `Implements the core algorithms or pipelines related to ${keywords.slice(0,3).join(', ') || subject}.` }
  ];

  const architecture = `Client (${config.techStack.slice(0,2).join(', ')||'React'}) → API (${config.techStack.slice(2,4).join(', ')||'Node/FastAPI'}) → DB (MongoDB/MySQL)\nUse microservice components for heavy processing if needed.`;

  const techStack = {
    Frontend: config.techStack.slice(0,2).length? config.techStack.slice(0,2) : ['React'],
    Backend: config.techStack.slice(2,4).length? config.techStack.slice(2,4) : ['Node.js/Express'],
    Database: ['Postgres or MongoDB'],
    AI: config.domain === 'AI/ML' ? ['Lightweight LLM / TF models'] : ['Optional: ML components']
  };

  const dataFlow = `1) User inputs or selects dataset / topic\n2) Client sends request to API\n3) Server runs processing / simple ML pipeline using extracted concepts\n4) Results returned and displayed in UI`;

  const demoPlan = [
    'Show the landing screen and project idea',
    'Demonstrate core user flow (create/run a demo)',
    'Open the key code modules and explain the algorithm',
    'Show sample input and output, and discuss scaling'
  ];

  const resumePoints = [
    `Developed a ${subject}-focused ${config.domain.toLowerCase()} project using ${techStack.Frontend.join(', ')} and ${techStack.Backend.join(', ')}`,
    `Implemented core logic to address ${keywords.slice(0,3).join(', ') || 'domain-specific challenges'}`,
    `Built end-to-end demo and documentation for interview presentation`
  ];

  return {
    title: title,
    problemStatement,
    objectives,
    features,
    architecture,
    techStack,
    dataFlow,
    demoPlan,
    resumePoints
  };
}

function extractKeywords(text) {
  if (!text) return ['concept'];
  // tiny heuristic: take most frequent words longer than 4 chars
  const words = text.toLowerCase().replace(/[^a-z0-9\s]/g,' ').split(/\s+/).filter(w=>w.length>4);
  const freq = {};
  words.forEach(w=>freq[w]=(freq[w]||0)+1);
  const sorted = Object.keys(freq).sort((a,b)=>freq[b]-freq[a]);
  return sorted.slice(0,10);
}
