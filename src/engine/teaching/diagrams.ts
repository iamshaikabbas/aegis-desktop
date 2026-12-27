import { TeachingMode } from "./intent";

export interface DiagramNode {
  id: string;
  label: string;
}

export interface DiagramEdge {
  from: string;
  to: string;
}

export interface Diagram {
  title: string;
  type:
    | "flowchart"
    | "pipeline"
    | "block";

  nodes: DiagramNode[];

  edges: DiagramEdge[];
}

export function generateDiagram(
  mode: TeachingMode,
): Diagram {
  switch (mode) {
    case TeachingMode.PROGRAMMING:
      return {
        title: "Programming Workflow",
        type: "flowchart",

        nodes: [
          {
            id: "problem",
            label: "Problem",
          },
          {
            id: "analysis",
            label: "Analysis",
          },
          {
            id: "algorithm",
            label: "Algorithm",
          },
          {
            id: "code",
            label: "Code",
          },
          {
            id: "testing",
            label: "Testing",
          },
          {
            id: "optimization",
            label: "Optimization",
          },
        ],

        edges: [
          {
            from: "problem",
            to: "analysis",
          },
          {
            from: "analysis",
            to: "algorithm",
          },
          {
            from: "algorithm",
            to: "code",
          },
          {
            from: "code",
            to: "testing",
          },
          {
            from: "testing",
            to: "optimization",
          },
        ],
      };

    case TeachingMode.AI:
      return {
        title: "AI Pipeline",
        type: "pipeline",

        nodes: [
          {
            id: "data",
            label: "Dataset",
          },
          {
            id: "pre",
            label: "Preprocessing",
          },
          {
            id: "train",
            label: "Training",
          },
          {
            id: "eval",
            label: "Evaluation",
          },
          {
            id: "deploy",
            label: "Deployment",
          },
        ],

        edges: [
          {
            from: "data",
            to: "pre",
          },
          {
            from: "pre",
            to: "train",
          },
          {
            from: "train",
            to: "eval",
          },
          {
            from: "eval",
            to: "deploy",
          },
        ],
      };

    case TeachingMode.ECE:
      return {
        title: "Communication System",
        type: "block",

        nodes: [
          {
            id: "source",
            label: "Source",
          },
          {
            id: "tx",
            label: "Transmitter",
          },
          {
            id: "channel",
            label: "Channel",
          },
          {
            id: "rx",
            label: "Receiver",
          },
          {
            id: "dest",
            label: "Destination",
          },
        ],

        edges: [
          {
            from: "source",
            to: "tx",
          },
          {
            from: "tx",
            to: "channel",
          },
          {
            from: "channel",
            to: "rx",
          },
          {
            from: "rx",
            to: "dest",
          },
        ],
      };

    case TeachingMode.MATHEMATICS:
      return {
        title: "Problem Solving Flow",
        type: "flowchart",

        nodes: [
          {
            id: "given",
            label: "Given",
          },
          {
            id: "formula",
            label: "Formula",
          },
          {
            id: "solve",
            label: "Solve",
          },
          {
            id: "verify",
            label: "Verify",
          },
        ],

        edges: [
          {
            from: "given",
            to: "formula",
          },
          {
            from: "formula",
            to: "solve",
          },
          {
            from: "solve",
            to: "verify",
          },
        ],
      };

    default:
      return {
        title: "Learning Flow",
        type: "flowchart",

        nodes: [
          {
            id: "learn",
            label: "Learn",
          },
          {
            id: "practice",
            label: "Practice",
          },
          {
            id: "master",
            label: "Master",
          },
        ],

        edges: [
          {
            from: "learn",
            to: "practice",
          },
          {
            from: "practice",
            to: "master",
          },
        ],
      };
  }
}