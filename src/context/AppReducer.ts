import { AppAction, AppState } from "../types/session";

export function appReducer(
  state: AppState,
  action: AppAction
): AppState {
  switch (action.type) {
    case "CREATE_SESSION":
      return {
        ...state,
        sessions: [action.payload, ...state.sessions],
        activeSessionId: action.payload.id,
      };

    case "SWITCH_SESSION":
      return {
        ...state,
        activeSessionId: action.payload,
      };

    case "ADD_MESSAGE":
      return {
        ...state,
        sessions: state.sessions.map((session) =>
          session.id === action.payload.sessionId
            ? {
                ...session,
                updatedAt: Date.now(),
                messages: [
                  ...session.messages,
                  action.payload.message,
                ],
              }
            : session
        ),
      };

    case "UPDATE_MESSAGE":
      return {
        ...state,
        sessions: state.sessions.map((session) =>
          session.id === action.payload.sessionId
            ? {
                ...session,
                updatedAt: Date.now(),
                messages: session.messages.map((message) =>
                  message.id === action.payload.messageId
                    ? {
                        ...message,
                        content: action.payload.content,
                        generating: state.generating,
                      }
                    : message
                ),
              }
            : session
        ),
      };

    case "SET_LOADING":
      return {
        ...state,
        loading: action.payload,
      };

    case "SET_GENERATING":
      return {
        ...state,
        generating: action.payload,
      };

    default:
      return state;
  }
}