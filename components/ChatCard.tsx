"use client";
import React from "react";
import { Edit3, Trash2, MessageCircle } from "lucide-react";

type ChatCardProps = {
  name: string;
  description: string;
  updatedAt: string | Date;
};

function timeAgo(date: string | Date) {
  const d = new Date(date);
  const diff = Math.floor((Date.now() - d.getTime()) / 1000);
  const units: [number, Intl.RelativeTimeFormatUnit][] = [
    [60, "second"],
    [60, "minute"],
    [24, "hour"],
    [7, "day"],
    [4.345, "week"],
    [12, "month"],
    [Number.POSITIVE_INFINITY, "year"],
  ];

  let val = diff;
  let unit: Intl.RelativeTimeFormatUnit = "second";
  for (const [step, u] of units) {
    if (val < step) { unit = u; break; }
    val = Math.floor(val / step);
  }
  const rtf = new Intl.RelativeTimeFormat(undefined, { numeric: "auto" });
  return rtf.format(-val, unit);
}

export function ChatCard({ name, description, updatedAt }: ChatCardProps) {
  return (
    <div
      className="
        relative bg-gradient-to-br from-[#0f0f0f] to-[#1a1a1a]
        border border-white/10 rounded-2xl p-5 
        shadow-lg hover:shadow-xl transition-all duration-300 
        hover:border-white/20 hover:scale-[1.02]
        w-[20rem] h-[12rem] flex flex-col justify-between
      "
    >
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-xl bg-white/10">
            <MessageCircle className="w-5 h-5 text-[#a6301b]" />
          </div>
          <h3 className="text-lg font-bold text-white tracking-tight line-clamp-1">
            {name}
          </h3>
        </div>
        <p className="text-sm text-gray-400 leading-snug line-clamp-3">
          {description}
        </p>
      </div>

      <div className="flex justify-between items-center mt-4">
        <span className="text-xs text-gray-500">
          Last opened • {timeAgo(updatedAt)}
        </span>
        <div className="flex gap-3">
          <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition" aria-label="Edit chat">
            <Edit3 className="w-4 h-4" />
          </button>
          <button className="p-2 rounded-lg bg-white/5 hover:bg-red-500/20 transition" aria-label="Delete chat">
            <Trash2 className="w-4 h-4 text-red-400" />
          </button>
        </div>
      </div>
    </div>
  );
}
