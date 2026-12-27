import { useState } from "react";
import { Session } from "../types/session";

export function useSessions() {
  const createDefaultSession = (): Session => ({
    id: crypto.randomUUID(),
    title: "New Chat",
    createdAt: Date.now(),
    updatedAt: Date.now(),
    messages: [],
  });

  const [sessions, setSessions] = useState<Session[]>([
    createDefaultSession(),
  ]);

  const [activeSessionId, setActiveSessionId] = useState(
    sessions[0].id
  );

  function createSession() {
    const session: Session = {
      id: crypto.randomUUID(),
      title: `New Chat ${sessions.length + 1}`,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      messages: [],
    };

    setSessions((prev) => [session, ...prev]);
    setActiveSessionId(session.id);
  }

  function deleteSession(id: string) {
    setSessions((prev) => prev.filter((s) => s.id !== id));
  }

  function renameSession(id: string, title: string) {
    setSessions((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, title } : s
      )
    );
  }

  const activeSession =
    sessions.find((s) => s.id === activeSessionId) ??
    sessions[0];

  return {
    sessions,
    activeSession,
    activeSessionId,
    createSession,
    deleteSession,
    renameSession,
    setActiveSessionId,
  };
}