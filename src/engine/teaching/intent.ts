/**
 * AEGIS Teaching Engine
 * Intent Definitions
 */

export enum TeachingMode {
  GENERAL = "general",

  PROGRAMMING = "programming",

  MATHEMATICS = "mathematics",

  AI = "ai",

  ECE = "ece",

  BUSINESS = "business",

  RESEARCH = "research",

  INTERVIEW = "interview",

  CAREER = "career",

  WRITING = "writing",
}

export interface IntentResult {
  mode: TeachingMode;

  confidence: number;

  reason: string;

  title: string;

  emoji: string;
}

export interface LessonTemplate {
  title: string;

  sections: string[];
}

export interface PromptContext {
  userPrompt: string;

  mode: TeachingMode;

  template: LessonTemplate;
}