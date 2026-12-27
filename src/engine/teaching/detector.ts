import {
  IntentResult,
  TeachingMode,
} from "./intent";

const KEYWORDS: Record<
  TeachingMode,
  string[]
> = {
  [TeachingMode.PROGRAMMING]: [
    "code",
    "coding",
    "program",
    "python",
    "java",
    "javascript",
    "typescript",
    "react",
    "node",
    "c++",
    "cpp",
    "c",
    "rust",
    "go",
    "sql",
    "algorithm",
    "binary search",
    "linked list",
    "tree",
    "graph",
    "dynamic programming",
    "leetcode",
    "dsa",
    "debug",
    "bug",
    "api",
  ],

  [TeachingMode.MATHEMATICS]: [
    "math",
    "mathematics",
    "equation",
    "solve",
    "integral",
    "derivative",
    "limit",
    "matrix",
    "vector",
    "probability",
    "statistics",
    "algebra",
    "calculus",
    "trigonometry",
    "geometry",
  ],

  [TeachingMode.AI]: [
    "ai",
    "artificial intelligence",
    "machine learning",
    "deep learning",
    "cnn",
    "rnn",
    "transformer",
    "bert",
    "gpt",
    "llm",
    "rag",
    "agent",
    "embedding",
    "neural network",
    "ollama",
    "langchain",
  ],

  [TeachingMode.ECE]: [
    "ece",
    "electronics",
    "communication",
    "signal",
    "otfs",
    "ofdm",
    "antenna",
    "modulation",
    "demodulation",
    "vlsi",
    "fpga",
    "embedded",
    "microcontroller",
    "arduino",
    "esp32",
    "8051",
    "control system",
    "digital communication",
  ],

  [TeachingMode.BUSINESS]: [
    "business",
    "finance",
    "bank",
    "marketing",
    "sales",
    "economics",
    "gdp",
    "investment",
    "startup",
    "management",
    "analytics",
    "power bi",
    "excel",
  ],

  [TeachingMode.RESEARCH]: [
    "research",
    "paper",
    "ieee",
    "survey",
    "journal",
    "citation",
    "review",
    "methodology",
    "experiment",
    "analysis",
  ],

  [TeachingMode.INTERVIEW]: [
    "interview",
    "placement",
    "resume",
    "hr",
    "behavioral",
    "technical interview",
    "system design",
    "oa",
  ],

  [TeachingMode.CAREER]: [
    "career",
    "job",
    "roadmap",
    "salary",
    "internship",
    "developer",
    "engineer",
    "analyst",
  ],

  [TeachingMode.WRITING]: [
    "email",
    "letter",
    "essay",
    "blog",
    "report",
    "proposal",
    "documentation",
    "write",
  ],

  [TeachingMode.GENERAL]: [],
};

function title(mode: TeachingMode) {
  switch (mode) {
    case TeachingMode.PROGRAMMING:
      return "Programming Lesson";

    case TeachingMode.MATHEMATICS:
      return "Mathematics";

    case TeachingMode.AI:
      return "Artificial Intelligence";

    case TeachingMode.ECE:
      return "Electronics & Communication";

    case TeachingMode.BUSINESS:
      return "Business";

    case TeachingMode.RESEARCH:
      return "Research";

    case TeachingMode.INTERVIEW:
      return "Interview Preparation";

    case TeachingMode.CAREER:
      return "Career Guidance";

    case TeachingMode.WRITING:
      return "Writing Assistant";

    default:
      return "General Assistant";
  }
}

function emoji(mode: TeachingMode) {
  switch (mode) {
    case TeachingMode.PROGRAMMING:
      return "💻";

    case TeachingMode.MATHEMATICS:
      return "📐";

    case TeachingMode.AI:
      return "🤖";

    case TeachingMode.ECE:
      return "📡";

    case TeachingMode.BUSINESS:
      return "📊";

    case TeachingMode.RESEARCH:
      return "🔬";

    case TeachingMode.INTERVIEW:
      return "🎯";

    case TeachingMode.CAREER:
      return "🚀";

    case TeachingMode.WRITING:
      return "✍️";

    default:
      return "🧠";
  }
}

export function detectIntent(
  prompt: string,
): IntentResult {
  const text = prompt.toLowerCase();

  let bestMode = TeachingMode.GENERAL;
  let score = 0;

  for (const [mode, words] of Object.entries(
    KEYWORDS,
  )) {
    let current = 0;

    for (const word of words) {
      if (text.includes(word)) {
        current++;
      }
    }

    if (current > score) {
      score = current;
      bestMode = mode as TeachingMode;
    }
  }

  return {
    mode: bestMode,
    confidence:
      score === 0
        ? 0.5
        : Math.min(1, score / 5),

    reason:
      score === 0
        ? "No specific domain detected."
        : `${score} keyword(s) matched.`,

    title: title(bestMode),

    emoji: emoji(bestMode),
  };
}