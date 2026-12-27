import {
  LessonTemplate,
  TeachingMode,
} from "./intent";

export const LESSON_TEMPLATES: Record<
  TeachingMode,
  LessonTemplate
> = {
  [TeachingMode.GENERAL]: {
    title: "General Learning",
    sections: [
      "Overview",
      "Explanation",
      "Examples",
      "Summary",
    ],
  },

  [TeachingMode.PROGRAMMING]: {
    title: "Programming Lesson",
    sections: [
      "Definition",
      "Problem Statement",
      "Concept",
      "Algorithm",
      "Step-by-Step Explanation",
      "Dry Run",
      "Time Complexity",
      "Space Complexity",
      "Python Implementation",
      "C++ Implementation",
      "Java Implementation",
      "Edge Cases",
      "Common Mistakes",
      "Interview Questions",
      "Practice Problems",
      "Key Takeaways",
    ],
  },

  [TeachingMode.MATHEMATICS]: {
    title: "Mathematics Lesson",
    sections: [
      "Definition",
      "Theory",
      "Formula",
      "Derivation",
      "Step-by-Step Solution",
      "Alternative Method",
      "Shortcut",
      "Graph Explanation",
      "Practice Questions",
      "Answers",
      "Key Takeaways",
    ],
  },

  [TeachingMode.AI]: {
    title: "Artificial Intelligence Lesson",
    sections: [
      "Definition",
      "Architecture",
      "Working Principle",
      "Training",
      "Inference",
      "Advantages",
      "Disadvantages",
      "Applications",
      "Example",
      "Latest Research",
      "Interview Questions",
      "Key Takeaways",
    ],
  },

  [TeachingMode.ECE]: {
    title: "ECE Lesson",
    sections: [
      "Definition",
      "Theory",
      "Block Diagram",
      "Working Principle",
      "Mathematical Analysis",
      "Waveforms",
      "Applications",
      "Advantages",
      "Disadvantages",
      "Numericals",
      "Interview Questions",
      "Key Takeaways",
    ],
  },

  [TeachingMode.BUSINESS]: {
    title: "Business Analytics Lesson",
    sections: [
      "Overview",
      "Business Problem",
      "Concept",
      "Real-world Example",
      "Case Study",
      "Advantages",
      "Limitations",
      "Business Impact",
      "Interview Questions",
      "Key Takeaways",
    ],
  },

  [TeachingMode.RESEARCH]: {
    title: "Research Guide",
    sections: [
      "Introduction",
      "Background",
      "Methodology",
      "Experimental Setup",
      "Results",
      "Analysis",
      "Limitations",
      "Future Work",
      "References",
      "Key Takeaways",
    ],
  },

  [TeachingMode.INTERVIEW]: {
    title: "Interview Preparation",
    sections: [
      "Core Concepts",
      "Frequently Asked Questions",
      "Easy Questions",
      "Medium Questions",
      "Hard Questions",
      "Coding Round",
      "HR Round",
      "Company Tips",
      "Revision Notes",
      "Key Takeaways",
    ],
  },

  [TeachingMode.CAREER]: {
    title: "Career Guidance",
    sections: [
      "Current Situation",
      "Career Options",
      "Skills Required",
      "Learning Roadmap",
      "Projects",
      "Certifications",
      "Job Opportunities",
      "Salary Insights",
      "Action Plan",
      "Key Takeaways",
    ],
  },

  [TeachingMode.WRITING]: {
    title: "Writing Assistant",
    sections: [
      "Purpose",
      "Structure",
      "Draft",
      "Improved Version",
      "Professional Tips",
      "Grammar Review",
      "Final Version",
    ],
  },
};

export function getTemplate(
  mode: TeachingMode,
): LessonTemplate {
  return (
    LESSON_TEMPLATES[mode] ??
    LESSON_TEMPLATES[TeachingMode.GENERAL]
  );
}