import React from "react";
import Sidebar from "../components/sidebar/Sidebar";
import ChatArea from "../components/chat/ChatArea";

const MainLayout = () => {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 border-l border-gray-200 dark:border-gray-700">
        <ChatArea />
      </div>
    </div>
  );
};

export default MainLayout;