import { TeachingMode } from "./intent";

export interface PracticeQuestion {
  id: number;

  difficulty: "Beginner" | "Intermediate" | "Advanced";

  question: string;

  hint: string;

  answer?: string;
}

function genericQuestions(): PracticeQuestion[] {
  return [
    {
      id: 1,
      difficulty: "Beginner",
      question: "Explain the topic in your own words.",
      hint: "Focus on the core concept.",
    },
    {
      id: 2,
      difficulty: "Intermediate",
      question: "Give one real-world application.",
      hint: "Think of industry use cases.",
    },
    {
      id: 3,
      difficulty: "Advanced",
      question: "Compare this topic with an alternative approach.",
      hint: "Discuss advantages and disadvantages.",
    },
  ];
}

export function generatePracticeQuestions(
  mode: TeachingMode,
): PracticeQuestion[] {
  switch (mode) {
    case TeachingMode.PROGRAMMING:
      return [
        {
          id: 1,
          difficulty: "Beginner",
          question:
            "Implement the algorithm from scratch.",
          hint: "Use clean variable names.",
        },
        {
          id: 2,
          difficulty: "Intermediate",
          question:
            "Optimize the solution for time complexity.",
          hint: "Think about better data structures.",
        },
        {
          id: 3,
          difficulty: "Advanced",
          question:
            "Handle all edge cases and explain why.",
          hint: "Consider empty inputs and constraints.",
        },
      ];

    case TeachingMode.MATHEMATICS:
      return [
        {
          id: 1,
          difficulty: "Beginner",
          question:
            "Solve a similar numerical problem.",
          hint: "Follow the same steps.",
        },
        {
          id: 2,
          difficulty: "Intermediate",
          question:
            "Derive the formula used.",
          hint: "Start from first principles.",
        },
        {
          id: 3,
          difficulty: "Advanced",
          question:
            "Solve using an alternative method.",
          hint: "Look for mathematical shortcuts.",
        },
      ];

    case TeachingMode.AI:
      return [
        {
          id: 1,
          difficulty: "Beginner",
          question:
            "Explain the architecture in simple terms.",
          hint: "Imagine teaching a beginner.",
        },
        {
          id: 2,
          difficulty: "Intermediate",
          question:
            "Describe the training process.",
          hint: "Think about datasets and optimization.",
        },
        {
          id: 3,
          difficulty: "Advanced",
          question:
            "Suggest improvements to the model.",
          hint: "Focus on performance and scalability.",
        },
      ];

    case TeachingMode.ECE:
      return [
        {
          id: 1,
          difficulty: "Beginner",
          question:
            "Draw the block diagram.",
          hint: "Label every component.",
        },
        {
          id: 2,
          difficulty: "Intermediate",
          question:
            "Explain the signal flow.",
          hint: "Describe each stage clearly.",
        },
        {
          id: 3,
          difficulty: "Advanced",
          question:
            "Calculate the required parameters.",
          hint: "Use the standard equations.",
        },
      ];

    case TeachingMode.INTERVIEW:
      return [
        {
          id: 1,
          difficulty: "Beginner",
          question:
            "Answer a basic interview question.",
          hint: "Keep your explanation concise.",
        },
        {
          id: 2,
          difficulty: "Intermediate",
          question:
            "Explain your approach with examples.",
          hint: "Think aloud as you solve.",
        },
        {
          id: 3,
          difficulty: "Advanced",
          question:
            "Solve under interview constraints.",
          hint: "Optimize for clarity and efficiency.",
        },
      ];

    default:
      return genericQuestions();
  }
}