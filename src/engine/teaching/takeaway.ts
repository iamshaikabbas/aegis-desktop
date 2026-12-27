import { TeachingMode } from "./intent";

export interface KeyTakeaway {
  id: number;
  text: string;
}

export function generateKeyTakeaways(
  mode: TeachingMode,
): KeyTakeaway[] {
  switch (mode) {
    case TeachingMode.PROGRAMMING:
      return [
        {
          id: 1,
          text: "Understand the problem before writing code.",
        },
        {
          id: 2,
          text: "Choose the appropriate data structure.",
        },
        {
          id: 3,
          text: "Analyze time and space complexity.",
        },
        {
          id: 4,
          text: "Always consider edge cases.",
        },
        {
          id: 5,
          text: "Write clean, maintainable code.",
        },
      ];

    case TeachingMode.MATHEMATICS:
      return [
        {
          id: 1,
          text: "Understand the underlying concept before memorizing formulas.",
        },
        {
          id: 2,
          text: "Follow each derivation step carefully.",
        },
        {
          id: 3,
          text: "Practice different problem types.",
        },
        {
          id: 4,
          text: "Verify the final answer.",
        },
        {
          id: 5,
          text: "Look for simpler solution methods.",
        },
      ];

    case TeachingMode.AI:
      return [
        {
          id: 1,
          text: "AI models learn from data rather than explicit rules.",
        },
        {
          id: 2,
          text: "Model quality depends heavily on training data.",
        },
        {
          id: 3,
          text: "Evaluation metrics are essential.",
        },
        {
          id: 4,
          text: "Avoid overfitting through proper validation.",
        },
        {
          id: 5,
          text: "Deployment requires scalability and monitoring.",
        },
      ];

    case TeachingMode.ECE:
      return [
        {
          id: 1,
          text: "Understand signal flow before equations.",
        },
        {
          id: 2,
          text: "Learn block diagrams thoroughly.",
        },
        {
          id: 3,
          text: "Connect mathematical models with practical systems.",
        },
        {
          id: 4,
          text: "Know real-world applications.",
        },
        {
          id: 5,
          text: "Practice numerical problems regularly.",
        },
      ];

    case TeachingMode.BUSINESS:
      return [
        {
          id: 1,
          text: "Business decisions should be data-driven.",
        },
        {
          id: 2,
          text: "KPIs help measure success.",
        },
        {
          id: 3,
          text: "Understand customer needs.",
        },
        {
          id: 4,
          text: "Use analytics to support decisions.",
        },
        {
          id: 5,
          text: "Evaluate both risks and opportunities.",
        },
      ];

    case TeachingMode.RESEARCH:
      return [
        {
          id: 1,
          text: "Clearly define the research problem.",
        },
        {
          id: 2,
          text: "Use credible academic sources.",
        },
        {
          id: 3,
          text: "Explain methodology transparently.",
        },
        {
          id: 4,
          text: "Discuss limitations honestly.",
        },
        {
          id: 5,
          text: "Suggest future research directions.",
        },
      ];

    case TeachingMode.INTERVIEW:
      return [
        {
          id: 1,
          text: "Communicate your thought process clearly.",
        },
        {
          id: 2,
          text: "Start with a simple solution before optimizing.",
        },
        {
          id: 3,
          text: "Discuss edge cases proactively.",
        },
        {
          id: 4,
          text: "Analyze complexity before coding.",
        },
        {
          id: 5,
          text: "Practice explaining solutions aloud.",
        },
      ];

    case TeachingMode.CAREER:
      return [
        {
          id: 1,
          text: "Build practical projects.",
        },
        {
          id: 2,
          text: "Maintain a strong portfolio.",
        },
        {
          id: 3,
          text: "Learn continuously.",
        },
        {
          id: 4,
          text: "Prepare for interviews consistently.",
        },
        {
          id: 5,
          text: "Develop both technical and communication skills.",
        },
      ];

    case TeachingMode.WRITING:
      return [
        {
          id: 1,
          text: "Write with a clear objective.",
        },
        {
          id: 2,
          text: "Keep language concise and professional.",
        },
        {
          id: 3,
          text: "Organize ideas logically.",
        },
        {
          id: 4,
          text: "Review grammar and readability.",
        },
        {
          id: 5,
          text: "Revise before publishing or sending.",
        },
      ];

    default:
      return [
        {
          id: 1,
          text: "Understand the topic before memorizing details.",
        },
        {
          id: 2,
          text: "Use practical examples to reinforce learning.",
        },
        {
          id: 3,
          text: "Practice regularly.",
        },
        {
          id: 4,
          text: "Review key concepts periodically.",
        },
        {
          id: 5,
          text: "Apply knowledge to real-world problems.",
        },
      ];
  }
}