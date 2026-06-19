"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/organisms/header/header";
import { DsaCarousel } from "@/components/organisms/dsa-carousel/dsa-carousel";
import { Input } from "@/components/atoms/input";
import { Button } from "@/components/atoms/button";
import { Footer } from "@/components/organisms/footer/footer";
import { RiSearchLine, RiCloseLine } from "@remixicon/react";

export default function Home() {
  const router = useRouter();
  const [inputValue, setInputValue] = useState("");

  const handleGenerate = () => {
    if (!inputValue.trim()) return;
    router.push(`/generate?q=${encodeURIComponent(inputValue.trim())}`);
  };

  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 dark:bg-black font-sans">
      <Header />

      <main className="flex-1 flex flex-col items-center justify-center px-4 gap-8 pb-32 pt-16">
        <div className="flex flex-col w-full max-w-3xl items-stretch transition-all duration-500">
          <div className="text-center space-y-3 mb-8 animate-in fade-in slide-in-from-bottom-4">
            <p className="text-sm sm:text-base font-medium text-zinc-500 dark:text-zinc-400">
              Get started with Preplytic AI
            </p>
            <h1 className="text-4xl sm:text-6xl font-normal tracking-tight text-black dark:text-zinc-50">
              What are you looking for?
            </h1>
          </div>

          <div className="w-full relative flex items-center rounded-full bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800/50">
            <RiSearchLine className="absolute left-6 w-5 h-5 text-zinc-500 dark:text-zinc-400" />
            <Input
              type="text"
              placeholder="Paste job description link, or search by company and job role..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
              className="w-full text-base py-7 pl-14 pr-44 rounded-full bg-transparent border-zinc-200 dark:border-zinc-800"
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
              Generate
            </Button>
          </div>
        </div>

        {/* DSA Carousel */}
        <div className="w-full max-w-5xl animate-in fade-in duration-700 delay-150 fill-mode-both">
          <DsaCarousel />
        </div>
      </main>

      <Footer />
    </div>
  );
}
