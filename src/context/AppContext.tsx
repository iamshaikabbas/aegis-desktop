import {
  createContext,
  ReactNode,
  useContext,
  useMemo,
  useReducer,
} from "react";

import { appReducer } from "./AppReducer";

import {
  streamMessage,
  abortGeneration,
} from "../services/api";

import {
  AppState,
  Message,
  Session,
} from "../types/session";

interface ContextType {
  state: AppState;
  activeSession: Session;

  createSession(): void;
  switchSession(id: string): void;

  sendMessage(message: string): Promise<void>;
  stopGeneration(): void;
}

const AppContext = createContext<ContextType | null>(null);

function newSession(index: number): Session {
  return {
    id: crypto.randomUUID(),
    title: index === 1 ? "New Chat" : `New Chat ${index}`,
    createdAt: Date.now(),
    updatedAt: Date.now(),
    messages: [],
  };
}

const first = newSession(1);

const initialState: AppState = {
  sessions: [first],
  activeSessionId: first.id,
  loading: false,
  generating: false,
};

export function AppProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [state, dispatch] = useReducer(
    appReducer,
    initialState
  );

  function createSession() {
    dispatch({
      type: "CREATE_SESSION",
      payload: newSession(state.sessions.length + 1),
    });
  }

  function switchSession(id: string) {
    dispatch({
      type: "SWITCH_SESSION",
      payload: id,
    });
  }

  function stopGeneration() {
    abortGeneration();

    dispatch({
      type: "SET_GENERATING",
      payload: false,
    });

    dispatch({
      type: "SET_LOADING",
      payload: false,
    });
  }

  async function sendMessage(text: string) {
    if (!text.trim()) return;

    const sessionId = state.activeSessionId;

    dispatch({
      type: "SET_LOADING",
      payload: true,
    });

    dispatch({
      type: "SET_GENERATING",
      payload: true,
    });

    const user: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: text,
      timestamp: Date.now(),
    };

    dispatch({
      type: "ADD_MESSAGE",
      payload: {
        sessionId,
        message: user,
      },
    });

    const assistantId = crypto.randomUUID();

    dispatch({
      type: "ADD_MESSAGE",
      payload: {
        sessionId,
        message: {
          id: assistantId,
          role: "assistant",
          content: "",
          timestamp: Date.now(),
        },
      },
    });

    let fullResponse = "";

    try {
      await streamMessage(text, (chunk) => {
        fullResponse += chunk;

        dispatch({
          type: "UPDATE_MESSAGE",
          payload: {
            sessionId,
            messageId: assistantId,
            content: fullResponse + "▋",
          },
        });
      });

      dispatch({
        type: "UPDATE_MESSAGE",
        payload: {
          sessionId,
          messageId: assistantId,
          content: fullResponse,
        },
      });
    } catch (error) {
      if (
        error instanceof Error &&
        error.name !== "AbortError"
      ) {
        dispatch({
          type: "UPDATE_MESSAGE",
          payload: {
            sessionId,
            messageId: assistantId,
            content: error.message,
          },
        });
      }
    } finally {
      dispatch({
        type: "SET_LOADING",
        payload: false,
      });

      dispatch({
        type: "SET_GENERATING",
        payload: false,
      });
    }
  }

  const activeSession =
    state.sessions.find(
      (s) => s.id === state.activeSessionId
    ) ?? state.sessions[0];

  const value = useMemo(
    () => ({
      state,
      activeSession,
      createSession,
      switchSession,
      sendMessage,
      stopGeneration,
    }),
    [state, activeSession]
  );

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error(
      "useApp must be used inside AppProvider"
    );
  }

  return context;
}