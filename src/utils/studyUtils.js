import { askGeminiJSON } from '../services/gemini';

export async function generateProjectFromContent(contentObj, config) {
  const content = (contentObj.content || contentObj.pastedText || '').trim();
  const subject = contentObj.subject || config.subject || (content.split('\n')[0] || 'Study Material');

  const modeInstruction = config.mode === 'advanced'
    ? 'Make the project more complex with advanced features, multiple microservices, and production-grade architecture.'
    : config.mode === 'simplify'
    ? 'Keep the project simple and beginner-friendly. Minimize complexity. Use basic tools and straightforward logic.'
    : 'Create a well-balanced project suitable for the specified level.';

  const prompt = `You are an expert project mentor. Based on the study material/topic provided, generate a detailed, practical, resume-ready project idea.

STUDY CONTENT:
${content ? content.slice(0, 3000) : '(No content provided, use the subject/topic only)'}

CONFIGURATION:
- Subject/Topic: ${subject}
- Academic Level: ${config.level || 'Intermediate'}
- Target Outcome: ${config.target || 'College project'}
- Domain: ${config.domain || 'Web'}
- Preferred Tech Stack: ${(config.techStack || []).join(', ') || 'Any appropriate stack'}
- Complexity: ${config.complexity || 'Medium'}

SPECIAL INSTRUCTION: ${modeInstruction}

Respond ONLY with valid JSON (no markdown, no extra text) in this exact structure:
{
  "title": "string - A catchy, specific project title",
  "problemStatement": "string - 2-3 sentences describing what the project does and the problem it solves",
  "objectives": ["string array - 4-5 specific project objectives"],
  "features": [
    {"name": "string - module/feature name", "desc": "string - 1-2 sentence description of this feature"}
  ],
  "architecture": "string - Multi-line description of system architecture with components and data flow",
  "techStack": {
    "Frontend": ["array of frontend technologies"],
    "Backend": ["array of backend technologies"],
    "Database": ["array of database technologies"],
    "AI": ["array of AI/ML tools if applicable, otherwise 'N/A'"]
  },
  "dataFlow": "string - Step-by-step data flow description",
  "demoPlan": ["string array - 4-5 steps for demo presentation"],
  "resumePoints": ["string array - 3-4 resume bullet points for this project"]
}

Generate 3-5 features. Make sure the project is practical, demoable, and relevant to the subject matter. The resume points should be written in past tense with quantifiable achievements where possible.`;

  try {
    const result = await askGeminiJSON(prompt);
    return result;
  } catch (err) {
    console.error('Gemini project generation failed, using fallback:', err);
    return fallbackProject(content, subject, config);
  }
}

function fallbackProject(content, subject, config) {
  const keywords = extractKeywords(content);
  const techStack = {
    Frontend: (config.techStack || []).slice(0, 2).length ? config.techStack.slice(0, 2) : ['React'],
    Backend: (config.techStack || []).slice(2, 4).length ? config.techStack.slice(2, 4) : ['Node.js/Express'],
    Database: ['Postgres or MongoDB'],
    AI: config.domain === 'AI/ML' ? ['Lightweight LLM / TF models'] : ['N/A'],
  };

  return {
    title: `${subject} -- ${config.target} (${config.domain})`,
    problemStatement: `Build a ${(config.domain || 'web').toLowerCase()} project that applies concepts from ${subject} to solve a practical problem for learners or small teams.`,
    objectives: [
      `Demonstrate key concepts from ${subject}`,
      'Produce a working demo with end-to-end flow',
      'Be explainable in an interview and resume-friendly',
      'Use the selected tech stack and deployment plan',
    ],
    features: [
      { name: 'User Module', desc: `User sign-in, profile, and project dashboard. Uses ${(config.techStack || []).join(', ') || 'standard web stack'}.` },
      { name: 'Admin / Instructor Module', desc: 'Manage content, review submissions, and view analytics.' },
      { name: 'Core System Logic', desc: `Implements the core algorithms or pipelines related to ${keywords.slice(0, 3).join(', ') || subject}.` },
    ],
    architecture: `Client (${techStack.Frontend.join(', ')}) -> API (${techStack.Backend.join(', ')}) -> DB (MongoDB/MySQL)\nUse microservice components for heavy processing if needed.`,
    techStack,
    dataFlow: '1) User inputs or selects dataset / topic\n2) Client sends request to API\n3) Server runs processing pipeline using extracted concepts\n4) Results returned and displayed in UI',
    demoPlan: [
      'Show the landing screen and project idea',
      'Demonstrate core user flow (create/run a demo)',
      'Open the key code modules and explain the algorithm',
      'Show sample input and output, and discuss scaling',
    ],
    resumePoints: [
      `Developed a ${subject}-focused ${(config.domain || 'web').toLowerCase()} project using ${techStack.Frontend.join(', ')} and ${techStack.Backend.join(', ')}`,
      `Implemented core logic to address ${keywords.slice(0, 3).join(', ') || 'domain-specific challenges'}`,
      'Built end-to-end demo and documentation for interview presentation',
    ],
  };
}

function extractKeywords(text) {
  if (!text) return ['concept'];
  const words = text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter((w) => w.length > 4);
  const freq = {};
  words.forEach((w) => (freq[w] = (freq[w] || 0) + 1));
  const sorted = Object.keys(freq).sort((a, b) => freq[b] - freq[a]);
  return sorted.slice(0, 10);
}
