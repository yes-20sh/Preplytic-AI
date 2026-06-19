import * as React from "react";
import { Progress } from "@/components/atoms/progress";
import { Card } from "@/components/atoms/card";
import { Badge } from "@/components/atoms/badge";
import { Button } from "@/components/atoms/button";
import { RiArrowRightUpLine } from "@remixicon/react";

export interface DsaCardProps {
  title: string;
  questions: number | string;
  topics: string[];
  extra: string;
  solved?: number;
}

const badgeColors = [
  "bg-blue-100 text-blue-800 hover:bg-blue-200 dark:bg-blue-900 dark:text-blue-300 dark:hover:bg-blue-800",
  "bg-green-100 text-green-800 hover:bg-green-200 dark:bg-green-900 dark:text-green-300 dark:hover:bg-green-800",
  "bg-purple-100 text-purple-800 hover:bg-purple-200 dark:bg-purple-900 dark:text-purple-300 dark:hover:bg-purple-800",
  "bg-pink-100 text-pink-800 hover:bg-pink-200 dark:bg-pink-900 dark:text-pink-300 dark:hover:bg-pink-800",
  "bg-yellow-100 text-yellow-800 hover:bg-yellow-200 dark:bg-yellow-900 dark:text-yellow-300 dark:hover:bg-yellow-800",
  "bg-orange-100 text-orange-800 hover:bg-orange-200 dark:bg-orange-900 dark:text-orange-300 dark:hover:bg-orange-800",
];

export function DsaCard({ title, questions, topics, extra, solved }: DsaCardProps) {
  return (
    <Card className="p-4 h-full flex flex-col justify-between shadow-sm bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 rounded-xl transition-transform duration-300 ease-out hover:scale-[1.02]">
      <div>
        <h3 className="text-lg font-bold tracking-tight text-black dark:text-white mb-3">
          {title}
        </h3>
        <div className="flex flex-wrap gap-2 h-12 overflow-hidden content-start">
          {topics.map((topic, i) => (
            <Badge
              key={i}
              variant="secondary"
              className={`font-normal ${badgeColors[i % badgeColors.length]}`}
            >
              {topic}
            </Badge>
          ))}
          <Badge
            variant="outline"
            className="font-semibold border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400"
          >
            {extra}
          </Badge>
        </div>
      </div>
      <div className="mt-6 flex flex-col gap-4">
        {solved !== undefined && (
          <div className="flex flex-col gap-1.5 w-full">
            <div className="flex justify-between items-center text-xs font-medium text-zinc-500 dark:text-zinc-400">
              <span>{solved} / {questions} Solved</span>
              <span>{Math.round((solved / Number(questions)) * 100)}%</span>
            </div>
            <Progress value={(solved / Number(questions)) * 100} className="h-1.5" />
          </div>
        )}
        <div className="flex items-center justify-between">
          <Badge
            variant="secondary"
            className="font-medium text-zinc-600 bg-zinc-100 hover:bg-zinc-200 h-7 flex items-center px-3 dark:text-zinc-400 dark:bg-zinc-800 dark:hover:bg-zinc-700"
          >
            {questions} Questions
          </Badge>
          <Button
            variant="default"
            size="sm"
            className="bg-black text-white hover:bg-black/90 dark:bg-white dark:text-black dark:hover:bg-white/90"
          >
            Explore <RiArrowRightUpLine className="h-4 w-4 ml-1" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
