import { TeachingMode } from "./intent";

export interface InterviewQuestion {
  id: number;

  company: string;

  difficulty: "Easy" | "Medium" | "Hard";

  category: "Technical" | "HR" | "System Design" | "Behavioral";

  question: string;

  followUp: string;

  evaluation: string[];
}

const DEFAULT_EVALUATION = [
  "Correctness",
  "Communication",
  "Problem Solving",
  "Confidence",
  "Optimization",
];

export function generateInterviewQuestions(
  mode: TeachingMode,
): InterviewQuestion[] {
  switch (mode) {
    case TeachingMode.PROGRAMMING:
      return [
        {
          id: 1,
          company: "Google",
          difficulty: "Medium",
          category: "Technical",
          question:
            "Explain your solution and analyze its time and space complexity.",
          followUp:
            "Can you optimize it further?",
          evaluation: DEFAULT_EVALUATION,
        },
        {
          id: 2,
          company: "Amazon",
          difficulty: "Hard",
          category: "Technical",
          question:
            "How would your solution behave with one billion inputs?",
          followUp:
            "How would you scale this in production?",
          evaluation: DEFAULT_EVALUATION,
        },
        {
          id: 3,
          company: "Microsoft",
          difficulty: "Medium",
          category: "Technical",
          question:
            "Explain all edge cases for your algorithm.",
          followUp:
            "How would you test your implementation?",
          evaluation: DEFAULT_EVALUATION,
        },
        {
          id: 4,
          company: "NVIDIA",
          difficulty: "Hard",
          category: "System Design",
          question:
            "How can this algorithm be parallelized?",
          followUp:
            "Would GPU acceleration improve performance?",
          evaluation: DEFAULT_EVALUATION,
        },
      ];

    case TeachingMode.AI:
      return [
        {
          id: 1,
          company: "OpenAI",
          difficulty: "Medium",
          category: "Technical",
          question:
            "Explain the Transformer architecture.",
          followUp:
            "Why is self-attention important?",
          evaluation: DEFAULT_EVALUATION,
        },
        {
          id: 2,
          company: "Google DeepMind",
          difficulty: "Hard",
          category: "Technical",
          question:
            "How would you reduce overfitting in deep learning?",
          followUp:
            "Compare dropout and weight decay.",
          evaluation: DEFAULT_EVALUATION,
        },
        {
          id: 3,
          company: "Meta",
          difficulty: "Medium",
          category: "System Design",
          question:
            "How would you deploy an LLM for millions of users?",
          followUp:
            "Discuss latency and scalability.",
          evaluation: DEFAULT_EVALUATION,
        },
      ];

    case TeachingMode.ECE:
      return [
        {
          id: 1,
          company: "Qualcomm",
          difficulty: "Medium",
          category: "Technical",
          question:
            "Explain OTFS and compare it with OFDM.",
          followUp:
            "Why is OTFS suitable for high mobility?",
          evaluation: DEFAULT_EVALUATION,
        },
        {
          id: 2,
          company: "Texas Instruments",
          difficulty: "Hard",
          category: "Technical",
          question:
            "Design a communication system for noisy environments.",
          followUp:
            "Which modulation technique would you choose?",
          evaluation: DEFAULT_EVALUATION,
        },
      ];

    default:
      return [
        {
          id: 1,
          company: "General",
          difficulty: "Easy",
          category: "HR",
          question:
            "Explain this topic in simple terms.",
          followUp:
            "Can you provide a real-world example?",
          evaluation: [
            "Clarity",
            "Confidence",
            "Understanding",
          ],
        },
      ];
  }
}