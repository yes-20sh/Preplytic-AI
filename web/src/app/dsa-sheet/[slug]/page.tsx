"use client";

import React, { useState, useMemo } from "react";
import { Header } from "@/components/organisms/header/header";
import { Footer } from "@/components/organisms/footer/footer";
import { QuestionCard } from "@/components/molecules/question-card/question-card";
import { Progress } from "@/components/atoms/progress";
import { Input } from "@/components/atoms/input";
import { Badge } from "@/components/atoms/badge";
import { RiSearchLine } from "@remixicon/react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/atoms/carousel";

const dummyQuestions = [
  { sno: 1, title: "Two Sum", topic: "Arrays", platform: "LeetCode" },
  {
    sno: 2,
    title: "Best Time to Buy and Sell Stock",
    topic: "Arrays",
    platform: "LeetCode",
  },
  {
    sno: 3,
    title: "Reverse Linked List",
    topic: "Linked List",
    platform: "HackerRank",
  },
  { sno: 4, title: "Valid Parentheses", topic: "Stack", platform: "LeetCode" },
  {
    sno: 5,
    title: "Binary Tree Inorder Traversal",
    topic: "Trees",
    platform: "GeeksForGeeks",
  },
  {
    sno: 6,
    title: "Climbing Stairs",
    topic: "Dynamic Programming",
    platform: "LeetCode",
  },
  { sno: 7, title: "Merge Intervals", topic: "Arrays", platform: "LeetCode" },
  { sno: 8, title: "LRU Cache", topic: "Design", platform: "HackerRank" },
  {
    sno: 9,
    title: "Longest Substring Without Repeating Characters",
    topic: "Strings",
    platform: "LeetCode",
  },
  {
    sno: 10,
    title: "Number of Islands",
    topic: "Graphs",
    platform: "GeeksForGeeks",
  },
];

export default function QuestionsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = React.use(params);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [solvedMap, setSolvedMap] = useState<Record<number, boolean>>({});

  const totalQuestions = dummyQuestions.length;
  const solvedCount = Object.values(solvedMap).filter(Boolean).length;
  const progressPercentage = totalQuestions > 0 ? (solvedCount / totalQuestions) * 100 : 0;

  // Extract unique topics from the dummy data
  const allTopics = useMemo(() => {
    const topics = new Set<string>();
    dummyQuestions.forEach((q) => topics.add(q.topic));
    return Array.from(topics).sort();
  }, []);

  const filteredData = useMemo(() => {
    return dummyQuestions.filter((item) => {
      const matchesSearch = item.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchesTopic = selectedTopic ? item.topic === selectedTopic : true;
      return matchesSearch && matchesTopic;
    });
  }, [searchQuery, selectedTopic]);

  const sheetName = slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 dark:bg-black font-sans">
      <Header />
      <main className="flex-1 w-full max-w-5xl mx-auto px-6 py-12 pb-32">
        <div className="mb-10 space-y-6">
          <div>
            <h1 className="text-2xl font-medium tracking-tight text-black dark:text-white">
              {sheetName} Sheet
            </h1>
            <p className="mt-2 text-zinc-500 dark:text-zinc-400">
              A complete list of curated questions. Track your progress and master the topics.
            </p>
          </div>

          {/* Progress Section */}
          <div className="space-y-2 w-full">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-black dark:text-white">Your Progress</span>
              <span className="text-zinc-500 dark:text-zinc-400">{solvedCount} / {totalQuestions} Solved</span>
            </div>
            <Progress value={progressPercentage} />
          </div>
        </div>

        {/* Search & Filter Section */}
        <div className="mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex-1 min-w-0">
            <Carousel
              opts={{
                align: "start",
                dragFree: true,
                loop: true,
              }}
              className="relative w-full group"
            >
              <CarouselPrevious className="absolute left-0 z-10 h-8 w-8 shadow-sm bg-white/90 dark:bg-black/90 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity" />
              <CarouselContent className="-ml-2">
                <CarouselItem className="pl-2 basis-auto">
                  <Badge
                    variant={selectedTopic === null ? "default" : "outline"}
                    className="cursor-pointer h-8 flex items-center px-4"
                    onClick={() => setSelectedTopic(null)}
                  >
                    All
                  </Badge>
                </CarouselItem>
                {allTopics.map((topic) => (
                  <CarouselItem key={topic} className="pl-2 basis-auto">
                    <Badge
                      variant={selectedTopic === topic ? "default" : "outline"}
                      className="cursor-pointer h-8 flex items-center px-4"
                      onClick={() => setSelectedTopic(topic)}
                    >
                      {topic}
                    </Badge>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselNext className="absolute right-0 z-10 h-8 w-8 shadow-sm bg-white/90 dark:bg-black/90 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity" />
            </Carousel>
          </div>

          <div className="relative w-full lg:max-w-xs shrink-0">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <RiSearchLine className="h-4 w-4 text-zinc-400" />
            </div>
            <Input
              type="text"
              placeholder="Search questions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-8 pl-9 w-full rounded-full bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800"
            />
          </div>
        </div>

        {/* Questions List (1 card per row) */}
        <div className="flex flex-col gap-4">
          {filteredData.length > 0 ? (
            filteredData.map((item) => (
              <QuestionCard
                key={item.sno}
                sno={item.sno}
                title={item.title}
                topic={item.topic}
                platform={item.platform}
                isSolved={solvedMap[item.sno] || false}
                onToggle={(solved) => setSolvedMap(prev => ({ ...prev, [item.sno]: solved }))}
              />
            ))
          ) : (
            <div className="py-12 text-center">
              <p className="text-zinc-500 dark:text-zinc-400">
                No questions found matching your criteria.
              </p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
