"use client";
import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Create from "@/components/Create";
import MyChats, { ChatType } from "@/components/MyChats"; // 👈 import type from MyChats

export default function Home() {
  const [chats, setChats] = useState<ChatType[]>([]);

  useEffect(() => {
    const fetchChats = async () => {
      try {
        const res = await fetch("http://localhost:9000/chats/123");
        if (!res.ok) throw new Error("Failed to fetch chats");

        const data: ChatType[] = await res.json();
        setChats(data);
      } catch (err) {
        console.error("Error fetching chats:", err);
      }
    };

    fetchChats();
  }, []);

  const handleChatCreated = (newChat: ChatType) => {
    setChats((prev) => [newChat, ...prev]);
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white">
      <Navbar />
      <Create onChatCreated={handleChatCreated} />
      <MyChats chats={chats} />
    </div>
  );
}
