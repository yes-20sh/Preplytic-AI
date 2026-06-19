"use client";

import React, { useState, useMemo } from "react";
import { Header } from "@/components/organisms/header/header";
import { Footer } from "@/components/organisms/footer/footer";
import { DsaCard } from "@/components/molecules/dsa-card/dsa-card";
import { Input } from "@/components/atoms/input";
import { Badge } from "@/components/atoms/badge";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/atoms/carousel";
import { RiSearchLine } from "@remixicon/react";

const data = [
  {
    title: "Amazon DSA Sheet",
    questions: 150,
    solved: 142,
    topics: ["Arrays", "Strings", "Trees", "Graphs", "DP"],
    extra: "+6",
  },
  {
    title: "Meta DSA Sheet",
    questions: 120,
    solved: 40,
    topics: ["Hash Tables", "Two Pointers", "Sorting", "Stack", "Math"],
    extra: "+4",
  },
  {
    title: "Google DSA Sheet",
    questions: 200,
    solved: 160,
    topics: ["Graphs", "DP", "Tries", "Segment Trees", "Bit Manipulation"],
    extra: "+8",
  },
  {
    title: "Microsoft DSA Sheet",
    questions: 180,
    solved: 15,
    topics: ["Linked Lists", "Trees", "Strings", "Binary Search", "Heaps"],
    extra: "+5",
  },
  {
    title: "Apple DSA Sheet",
    questions: 100,
    solved: 55,
    topics: ["Arrays", "Matrices", "Hash Tables", "Queues", "Stack"],
    extra: "+3",
  },
  {
    title: "Netflix DSA Sheet",
    questions: 90,
    solved: 0,
    topics: ["DP", "Greedy", "Backtracking", "Graphs", "Trees"],
    extra: "+7",
  },
];

export default function DsaSheetPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  const allTopics = useMemo(() => {
    const topics = new Set<string>();
    data.forEach((item) => item.topics.forEach((t) => topics.add(t)));
    return Array.from(topics).sort();
  }, []);

  const filteredData = useMemo(() => {
    return data.filter((item) => {
      const matchesSearch = item.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchesTopic = selectedTopic
        ? item.topics.includes(selectedTopic)
        : true;
      return matchesSearch && matchesTopic;
    });
  }, [searchQuery, selectedTopic]);

  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 dark:bg-black font-sans">
      <Header />
      <main className="flex-1 w-full max-w-5xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-2xl font-medium tracking-tight text-black dark:text-white">
            DSA Sheets Collection
          </h1>
          <p className="mt-2 text-zinc-500 dark:text-zinc-400">
            Browse our curated list of DSA sheets specifically designed for top
            tech companies.
          </p>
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
              placeholder="Search sheets..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-8 pl-9 w-full rounded-full bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredData.length > 0 ? (
            filteredData.map((item, index) => (
              <DsaCard
                key={index}
                title={item.title}
                questions={item.questions}
                solved={item.solved}
                topics={item.topics}
                extra={item.extra}
              />
            ))
          ) : (
            <div className="col-span-full py-12 text-center">
              <p className="text-zinc-500 dark:text-zinc-400">
                No sheets found matching your criteria.
              </p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
