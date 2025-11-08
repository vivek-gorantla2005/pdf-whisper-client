"use client";
import React from "react";
import { ChatCard } from "./ChatCard";

export interface ChatType {
  _id: string;
  name: string;
  description: string;
  updatedAt: string | Date;
}

interface MyChatsProps {
  chats: ChatType[];
}

// 💬 MyChats Component
const MyChats: React.FC<MyChatsProps> = ({ chats }) => {
  return (
    <div className="px-10 py-10">
      <h1 className="text-4xl font-extrabold mb-6 text-[#f0efbd]">My Chats</h1>

      {chats.length === 0 ? (
        <p className="text-gray-400 text-lg">No chats yet. Start a new one!</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {chats.map((chat) => (
            <ChatCard
              key={chat._id}
              name={chat.name}
              description={chat.description}
              updatedAt={new Date(chat.updatedAt)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default MyChats;
