import { askGemini, askGeminiJSON, createChat } from '../services/gemini';

export function nowTimestamp() {
  const d = new Date();
  return d.toLocaleTimeString();
}

/**
 * Create an AI interviewer chat session. Returns an object with a
 * method to send messages and get follow-up questions.
 */
export function createInterviewSession(config) {
  const systemPrompt = `You are a realistic, professional interviewer conducting a ${config.type} interview for a ${config.role} position.
The candidate's experience level is: ${config.level}.
Tech stack to focus on: ${config.techStack.join(', ') || 'General'}.
${config.jobDesc ? `Job description context: ${config.jobDesc}` : ''}

IMPORTANT RULES:
- Ask one question at a time. Be conversational but professional.
- Start with an introductory question, then progress to technical depth.
- Ask follow-up questions based on the candidate's previous answers.
- For technical interviews, include coding/design questions relevant to the tech stack.
- For behavioral interviews, use STAR method probing.
- For mixed interviews, alternate between technical and behavioral.
- Keep questions concise (1-3 sentences max).
- Act like a real human interviewer, not a chatbot.
- Do NOT number your questions or list multiple questions at once.
- Just respond with the question text directly, no prefix like "Question:" or "Interviewer:".`;

  const chat = createChat(systemPrompt);

  return {
    /**
     * Get the first question to start the interview.
     */
    async getFirstQuestion() {
      const result = await chat.sendMessage(
        'Start the interview now. Ask your first question to the candidate.'
      );
      return result.response.text().trim();
    },

    /**
     * Send the candidate's answer and get the next question.
     * @param {string} answer - The candidate's answer
     * @param {number} step - Current question number (0-based)
     * @param {boolean} skipped - Whether the candidate skipped
     */
    async getNextQuestion(answer, step, skipped = false) {
      const msg = skipped
        ? 'The candidate chose to skip this question. Ask the next question, moving on naturally.'
        : `Candidate's answer: "${answer}"\n\nBased on this answer, ask your next interview question. You may ask a follow-up to dig deeper, or move to a new topic.`;

      const result = await chat.sendMessage(msg);
      return result.response.text().trim();
    },
  };
}

/**
 * Generate AI-powered scoring and feedback for a completed interview.
 */
export async function generateInterviewScore(transcript, config) {
  const conversationText = transcript
    .map((t) => `${t.speaker}: ${t.text}`)
    .join('\n');

  const prompt = `You are an expert interview evaluator. Analyze this interview transcript and provide detailed scoring and feedback.

INTERVIEW CONTEXT:
- Role: ${config.role}
- Level: ${config.level}
- Type: ${config.type}
- Tech Stack: ${config.techStack.join(', ') || 'General'}

TRANSCRIPT:
${conversationText}

Respond ONLY with valid JSON (no markdown, no extra text) in this exact structure:
{
  "overall": <number 0-100>,
  "communication": <number 0-100>,
  "technical": <number 0-100>,
  "problemSolving": <number 0-100>,
  "confidence": <number 0-100>,
  "strengths": ["string array - 2-4 specific strengths observed"],
  "improvements": ["string array - 2-4 specific areas for improvement"],
  "feedback": "string - 2-3 sentences of overall interviewer feedback with actionable advice",
  "communicationTip": "string - one sentence specific tip for communication",
  "technicalTip": "string - one sentence specific tip for technical knowledge",
  "problemSolvingTip": "string - one sentence specific tip for problem solving",
  "confidenceTip": "string - one sentence specific tip for confidence"
}

Be fair but honest. Base scores on actual content, not just length. If the candidate skipped questions or gave very short answers, reflect that.`;

  return await askGeminiJSON(prompt);
}

/**
 * Fallback heuristic question generator (used if Gemini fails).
 */
export function generateQuestionFallback(step, config) {
  if (step === 0) return `Hi, thanks for joining. Tell me about yourself and why you're interested in the ${config.role} role.`;
  if (step === 1) return `Walk me through one project or achievement that is most relevant to ${config.role}. What was your role?`;

  const tech = (config.techStack && config.techStack[(step - 2) % Math.max(1, config.techStack.length)]) || 'programming';
  if (step <= 4) return `Can you explain how you used ${tech} in a past project? Describe the problem and your approach.`;
  if (step <= 6) return `Let's dive deeper: give a specific technical challenge you faced with ${tech} and how you resolved it.`;

  if (step === 7) return `How do you prioritize tasks when you have conflicting deadlines?`;
  if (step === 8) return `Tell me about a time you received critical feedback. How did you handle it?`;

  return `Final question: If we offered you this ${config.role} role, what would you do in your first 30 days?`;
}
