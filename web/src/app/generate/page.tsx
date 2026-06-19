"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Header } from "@/components/organisms/header/header";
import { Input } from "@/components/atoms/input";
import { Button } from "@/components/atoms/button";
import { Footer } from "@/components/organisms/footer/footer";
import { QuestionCard } from "@/components/molecules/question-card/question-card";
import { Badge } from "@/components/atoms/badge";
import { RiLoader4Line, RiSearchLine, RiCloseLine } from "@remixicon/react";
import { LogoLoader } from "@/components/atoms/logo-loader/logo-loader";

const dummyTopics = [
  "Arrays",
  "Hash Tables",
  "System Design",
  "Dynamic Programming",
];

const dummyQuestions = [
  { sno: 1, title: "Two Sum", topic: "Arrays", platform: "LeetCode" },
  {
    sno: 2,
    title: "LRU Cache",
    topic: "System Design",
    platform: "HackerRank",
  },
  {
    sno: 3,
    title: "Longest Substring Without Repeating Characters",
    topic: "Hash Tables",
    platform: "LeetCode",
  },
  {
    sno: 4,
    title: "Climbing Stairs",
    topic: "Dynamic Programming",
    platform: "GeeksForGeeks",
  },
];

function GeneratePageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryParam = searchParams.get("q") || "";

  const [prevQuery, setPrevQuery] = useState(queryParam);
  const [inputValue, setInputValue] = useState(queryParam);
  const [status, setStatus] = useState<"loading" | "generated">(
    queryParam ? "loading" : "generated",
  );
  const [solvedMap, setSolvedMap] = useState<Record<number, boolean>>({});

  // Sync state if URL changes
  if (queryParam !== prevQuery) {
    setPrevQuery(queryParam);
    setInputValue(queryParam);
    setStatus(queryParam ? "loading" : "generated");
  }

  // Handle mock generation delay when loading
  useEffect(() => {
    if (status === "loading") {
      const timer = setTimeout(() => {
        setStatus("generated");
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [status]);

  const handleGenerate = () => {
    if (!inputValue.trim()) return;
    router.push(`/generate?q=${encodeURIComponent(inputValue.trim())}`);
  };

  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 dark:bg-black font-sans">
      <Header />

      <main className="flex-1 flex flex-col items-center px-4 gap-8 pb-32 pt-8">
        {/* Search bar at top */}
        <div className="flex flex-col w-full max-w-3xl items-stretch transition-all duration-500">
          <div className="w-full relative flex items-center rounded-full bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800/50">
            <RiSearchLine className="absolute left-6 w-5 h-5 text-zinc-500 dark:text-zinc-400" />
            <Input
              type="text"
              placeholder="Paste job description link, or search by company and job role..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
              className="w-full text-base py-7 pl-14 pr-44 rounded-full bg-transparent border-zinc-200 focus-visible:ring-1 focus-visible:ring-primary dark:border-zinc-800"
            />
            {inputValue && (
              <button
                type="button"
                onClick={() => setInputValue("")}
                className="absolute right-[136px] text-zinc-400 hover:text-zinc-600 dark:text-zinc-500 dark:hover:text-zinc-300 transition-colors p-1"
                aria-label="Clear input"
              >
                <RiCloseLine className="w-5 h-5" />
              </button>
            )}
            <Button
              size="lg"
              className="absolute right-2.5 rounded-full px-8"
              onClick={handleGenerate}
            >
              {status === "loading" ? (
                <>
                  <RiLoader4Line className="mr-2 h-4 w-4 animate-spin" />
                  Generating
                </>
              ) : (
                "Generate"
              )}
            </Button>
          </div>
        </div>

        {/* Loading View */}
        {status === "loading" && (
          <div className="flex-1 flex flex-col items-center justify-center min-h-[40vh] gap-6 animate-in fade-in zoom-in duration-500">
            <LogoLoader />
            <p className="text-zinc-500 dark:text-zinc-400 text-sm font-medium tracking-wide animate-pulse">
              Generating your prep sheet...
            </p>
          </div>
        )}

        {/* Generated Results View */}
        {status === "generated" && (
          <div className="w-full max-w-3xl animate-in fade-in slide-in-from-bottom-8 duration-700 space-y-8">
            {/* Header */}
            <div className="text-left">
              <h2 className="text-2xl sm:text-xl font-medium tracking-tight text-black dark:text-white">
                Google - Software Engineer, L4
              </h2>
              <p className="text-zinc-500 dark:text-zinc-400 mt-1 text-sm">
                Generated Prep Sheet
              </p>
            </div>

            {/* Company & Job Description */}
            <div className="grid grid-cols-1 gap-8 text-left px-2">
              {/* Company Description */}
              <div className="flex flex-col gap-2">
                <h3 className="text-xs font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
                  Company Description
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                  Google's mission is to organize the world's information and
                  make it universally accessible and useful.
                </p>
              </div>

              {/* Job Description */}
              <div className="flex flex-col gap-2">
                <h3 className="text-xs font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
                  Job Description
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                  As a Software Engineer, you will work on core systems,
                  optimize performance, and design scalable architectures to
                  support billions of users globally.
                </p>
              </div>
            </div>

            {/* Common Topics Asked */}
            <div className="text-left px-2">
              <h3 className="text-xs font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mb-3">
                Common Topics Asked
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {dummyTopics.map((topic) => (
                  <Badge
                    key={topic}
                    variant="secondary"
                    className="px-3.5 py-1.5 text-xs font-medium bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200/60 dark:border-zinc-800 rounded-full"
                  >
                    {topic}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Questions List */}
            <div className="space-y-6 text-left">
              <div>
                <h3 className="text-2xl font-bold tracking-tight text-black dark:text-white">
                  Popular Questions
                </h3>
                <p className="text-zinc-500 dark:text-zinc-400 mt-1 text-sm">
                  Based on the job description and company interview patterns.
                </p>
              </div>
              <div className="flex flex-col gap-4">
                {dummyQuestions.map((item) => (
                  <QuestionCard
                    key={item.sno}
                    sno={item.sno}
                    title={item.title}
                    topic={item.topic}
                    platform={item.platform}
                    isSolved={solvedMap[item.sno] || false}
                    onToggle={(solved) =>
                      setSolvedMap((prev) => ({ ...prev, [item.sno]: solved }))
                    }
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer
        showCreateSheet={status === "generated"}
        onCreateSheet={() =>
          console.log("Creating and saving DSA prep sheet...")
        }
      />
    </div>
  );
}

export default function GeneratePage() {
  return (
    <Suspense
      fallback={
        <div className="flex flex-col min-h-screen bg-zinc-50 dark:bg-black font-sans">
          <Header />
          <main className="flex-1 flex flex-col items-center justify-center min-h-[60vh] gap-6">
            <LogoLoader size={64} />
            <p className="text-zinc-500 dark:text-zinc-400 text-sm font-medium tracking-wide animate-pulse">
              Loading page...
            </p>
          </main>
          <Footer />
        </div>
      }
    >
      <GeneratePageContent />
    </Suspense>
  );
}
