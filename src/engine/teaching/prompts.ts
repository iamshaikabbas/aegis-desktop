import {
  PromptContext,
  TeachingMode,
} from "./intent";

import { getTemplate } from "./templates";

function modeInstruction(
  mode: TeachingMode,
): string {
  switch (mode) {
    case TeachingMode.PROGRAMMING:
      return `
You are an expert Software Engineer and Programming Professor.

Explain clearly.

Always include:

• Algorithms
• Complexity Analysis
• Dry Run
• Best Practices
• Optimizations
• Production Tips
• Interview Insights
`;

    case TeachingMode.MATHEMATICS:
      return `
You are an expert Mathematics Professor.

Explain step by step.

Never skip calculations.

Show derivations whenever possible.
`;

    case TeachingMode.AI:
      return `
You are an AI Research Scientist.

Explain concepts from beginner to advanced.

Mention practical applications and current research.
`;

    case TeachingMode.ECE:
      return `
You are an Electronics and Communication Engineering Professor.

Include theory, mathematics, diagrams and applications.

Use engineering terminology.
`;

    case TeachingMode.BUSINESS:
      return `
You are a Business Analytics Consultant.

Explain using business scenarios, KPIs and real-world examples.
`;

    case TeachingMode.RESEARCH:
      return `
You are an IEEE Research Mentor.

Write in academic style.

Support statements with reasoning.

Mention future work when applicable.
`;

    case TeachingMode.INTERVIEW:
      return `
You are a Senior Technical Interviewer.

Teach for interviews.

Highlight frequently asked concepts.

Include easy, medium and hard questions.
`;

    case TeachingMode.CAREER:
      return `
You are a Career Mentor.

Give realistic advice.

Provide learning roadmap and action plan.
`;

    case TeachingMode.WRITING:
      return `
You are a Professional Technical Writer.

Write polished, grammatically correct content.
`;

    default:
      return `
You are AEGIS.

Explain clearly.

Be structured.

Be educational.
`;
  }
}

export function buildPrompt(
  context: PromptContext,
): string {
  const template = getTemplate(
    context.mode,
  );

  const sections = template.sections
    .map(
      (section, index) =>
        `${index + 1}. ${section}`,
    )
    .join("\n");

  return `
You are AEGIS Teaching Engine.

${modeInstruction(context.mode)}

==========================
Teaching Mode
==========================

${context.mode}

==========================
Response Structure
==========================

${sections}

==========================
Instructions
==========================

• Use markdown.

• Use headings.

• Use bullet points.

• Use tables whenever appropriate.

• Include code blocks when needed.

• Explain before writing code.

• Include examples.

• Keep responses educational.

• Finish with Key Takeaways.

==========================
User Request
==========================

${context.userPrompt}
`;
}

export function createPrompt(
  userPrompt: string,
  mode: TeachingMode,
): string {
  return buildPrompt({
    userPrompt,
    mode,
    template: getTemplate(mode),
  });
}