"use client";

import React, { useState } from "react";
import { Badge } from "@/components/atoms/badge";
import { Button } from "@/components/atoms/button";
import { 
  RiArrowRightUpLine, 
  RiCodeBoxFill,
  RiCheckboxBlankCircleLine,
  RiCheckboxCircleFill
} from "@remixicon/react";

export interface QuestionCardProps {
  sno: number;
  title: string;
  topic: string;
  platform: string;
  isSolved?: boolean;
  onToggle?: (solved: boolean) => void;
}

export function QuestionCard({
  sno,
  title,
  topic,
  platform,
  isSolved: controlledIsSolved,
  onToggle,
}: QuestionCardProps) {
  const [internalIsSolved, setInternalIsSolved] = useState(false);
  
  const isSolved = controlledIsSolved !== undefined ? controlledIsSolved : internalIsSolved;
  
  const handleToggle = () => {
    const newState = !isSolved;
    if (controlledIsSolved === undefined) {
      setInternalIsSolved(newState);
    }
    onToggle?.(newState);
  };

  return (
    <div 
      className={`group flex items-center justify-between p-4 border rounded-xl transition-colors ${
        isSolved 
          ? "bg-zinc-50 dark:bg-zinc-800/30 border-zinc-200 dark:border-zinc-800" 
          : "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700"
      }`}
    >
      <div className="flex items-center gap-4 sm:gap-6">
        {/* Solved Toggle */}
        <button
          onClick={handleToggle}
          className="shrink-0 text-zinc-400 hover:text-green-500 dark:text-zinc-500 dark:hover:text-green-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full"
        >
          {isSolved ? (
            <RiCheckboxCircleFill className="w-6 h-6 text-green-500 dark:text-green-400" />
          ) : (
            <RiCheckboxBlankCircleLine className="w-6 h-6" />
          )}
        </button>

        {/* S.No */}
        <span className={`text-sm font-medium w-6 text-center ${isSolved ? "text-zinc-400 dark:text-zinc-600" : "text-zinc-400 dark:text-zinc-500"}`}>
          {sno}
        </span>

        {/* Title and Topic */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <h3 className={`text-base font-medium ${isSolved ? "text-zinc-500 dark:text-zinc-400 line-through" : "text-black dark:text-white"}`}>
            {title}
          </h3>
          <Badge variant={isSolved ? "secondary" : "outline"} className={`w-fit text-xs px-2 py-0 h-5 ${isSolved ? "opacity-60" : ""}`}>
            {topic}
          </Badge>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Platform */}
        <div className={`hidden sm:flex items-center gap-1.5 ${isSolved ? "text-zinc-400 dark:text-zinc-600" : "text-zinc-500 dark:text-zinc-400"}`}>
          <RiCodeBoxFill className="w-4 h-4" />
          <span className="text-xs font-medium">{platform}</span>
        </div>

        {/* Action Button */}
        <Button
          variant="ghost"
          size="icon-sm"
          className="rounded-full shrink-0 group-hover:bg-zinc-100 dark:group-hover:bg-zinc-800"
        >
          <RiArrowRightUpLine className={`w-4 h-4 ${isSolved ? "text-zinc-400 dark:text-zinc-600" : "text-zinc-500 dark:text-zinc-400"}`} />
        </Button>
      </div>
    </div>
  );
}
