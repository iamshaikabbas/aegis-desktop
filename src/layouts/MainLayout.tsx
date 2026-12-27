import Sidebar from "../components/layout/Sidebar";
import TopBar from "../components/layout/TopBar";

import ChatWindow from "../components/chat/ChatWindow";
import ChatInput from "../components/chat/ChatInput";

export default function MainLayout() {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#0B0B12] text-white">
      <Sidebar />

      <div className="flex flex-1 flex-col">
        <TopBar />

        <ChatWindow />

        <ChatInput />
      </div>
    </div>
  );
}