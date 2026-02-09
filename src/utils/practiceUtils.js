export function nowTimestamp() {
  const d = new Date();
  return d.toLocaleTimeString();
}

export function generateQuestion(step, config) {
  // Simple heuristic question generator based on step and tech stack
  if (step === 0) return `Hi, thanks for joining. Tell me about yourself and why you're interested in the ${config.role} role.`;
  if (step === 1) return `Walk me through one project or achievement that is most relevant to ${config.role}. What was your role?`;

  // For technical follow ups
  const tech = (config.techStack && config.techStack[ (step - 2) % Math.max(1, config.techStack.length) ]) || 'programming';
  if (step <= 4) return `Can you explain how you used ${tech} in a past project? Describe the problem and your approach.`;
  if (step <= 6) return `Let's dive deeper: give a specific technical challenge you faced with ${tech} and how you resolved it.`;

  // behavioral or problem solving
  if (step === 7) return `How do you prioritize tasks when you have conflicting deadlines?`;
  if (step === 8) return `Tell me about a time you received critical feedback. How did you handle it?`;

  return `Final question: If we offered you this ${config.role} role, what would you do in your first 30 days?`;
}
