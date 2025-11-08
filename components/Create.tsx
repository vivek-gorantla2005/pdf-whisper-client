"use client";
import React, { useState } from "react";
import { PixelatedCanvas } from "@/components/ui/pixelated-canvas";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import { useRouter} from "next/navigation";
import { Button } from "@/components/ui/button";

export interface ChatType {
  _id: string;
  userId: string;
  projectId: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

interface CreateProps {
  onChatCreated?: (newChat: ChatType) => void;
}

const Create: React.FC<CreateProps> = ({ onChatCreated }) => {
  const [name, setName] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const router = useRouter();

  const handleCreateChat = async (): Promise<void> => {
    if (!name.trim()) {
      alert("Please enter a chat name.");
      return;
    }

    try {
      const res = await fetch("http://localhost:9000/newchat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, description }),
      });

      if (!res.ok) throw new Error("Failed to create chat");

      const data: ChatType = await res.json();
      console.log("Chat created:", data);

      if (onChatCreated) onChatCreated(data);

    router.push(`/chat/${data.projectId}`); 

      setName("");
      setDescription("");

      
    } catch (err) {
      console.error("Error creating chat:", err);
      alert("Error creating chat");
    }
  };

  return (
    <div className="m-10">
      <div className="flex items-center gap-5">
        <p className="font-extrabold text-3xl text-[#f0efbd]">Create new chat</p>
        <img src="pen3.png" alt="pen" width={40} height={30} />
      </div>

      <div className="mx-auto mt-3 flex w-full">
        <PixelatedCanvas
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSP4ZEeKdEN3sH-wBEiJVGmQxWwN1zknF2H2A&s"
          height={400}
          cellSize={4}
          dotScale={0.9}
          shape="square"
          backgroundColor="#000000"
          dropoutStrength={0.1}
          interactive
          distortionStrength={0.1}
          distortionRadius={200}
          distortionMode="repel"
          followSpeed={0.2}
          jitterStrength={4}
          jitterSpeed={1}
          sampleAverage
          className="rounded-xl shadow-lg"
        />

        <div className="flex flex-col">
          <div className="font-extrabold text-8xl ml-10 text-[#a6301b]">
            start a new Whisper with pdf
          </div>
          <p className="font-bold text-slate-300 ml-10 mt-4">
            From static documents to smart dialogue — whisper your way through PDFs ✨
          </p>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <button className="mt-5 text-white cursor-pointer font-bold w-28 h-10 rounded-full ml-10 bg-[#a6301b]">
                New Chat
              </button>
            </AlertDialogTrigger>

            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Create New Whisper</AlertDialogTitle>
                <AlertDialogDescription>
                  <Input
                    type="text"
                    placeholder="Enter Chat Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-2"
                  />
                  <Input
                    type="text"
                    placeholder="Enter description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="mt-2"
                  />
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction asChild>
                  <Button variant="outline" onClick={handleCreateChat}>
                    Create
                  </Button>
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </div>
  );
};

export default Create;
