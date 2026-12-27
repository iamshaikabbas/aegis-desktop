export type Role = "user" | "assistant";

export interface Message {
  id: string;

  role: Role;

  content: string;

  timestamp: number;

  prompt?: string;

  generating?: boolean;

  model?: string;

  tokens?: number;
}

export interface Session {
  id: string;

  title: string;

  createdAt: number;

  updatedAt: number;

  messages: Message[];
}

export interface AppState {
  sessions: Session[];

  activeSessionId: string;

  loading: boolean;

  generating: boolean;
}

export type AppAction =
  | {
      type: "CREATE_SESSION";
      payload: Session;
    }
  | {
      type: "SWITCH_SESSION";
      payload: string;
    }
  | {
      type: "ADD_MESSAGE";
      payload: {
        sessionId: string;
        message: Message;
      };
    }
  | {
      type: "UPDATE_MESSAGE";
      payload: {
        sessionId: string;
        messageId: string;
        content: string;
      };
    }
  | {
      type: "SET_LOADING";
      payload: boolean;
    }
  | {
      type: "SET_GENERATING";
      payload: boolean;
    };