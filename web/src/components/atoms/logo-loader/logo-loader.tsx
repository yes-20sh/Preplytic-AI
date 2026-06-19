import React from "react";
import Image from "next/image";

export interface LogoLoaderProps {
  className?: string;
  size?: number;
}

export function LogoLoader({ className = "", size = 40 }: LogoLoaderProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-4 ${className}`}
    >
      <div className="relative flex items-center justify-center">
        {/* Outer glowing pulsing ring */}
        <div className="absolute inset-0 rounded-full bg-zinc-900/10 dark:bg-zinc-100/10 blur-2xl animate-pulse duration-1000" />

        {/* Inner bouncing logo container */}
        <div className="relative animate-bounce duration-1500 ease-in-out">
          <div className="rounded-full p-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
            <Image
              src="/preplytic_ai.png"
              alt="Preplytic AI Logo"
              width={size}
              height={size}
              className=" object-cover select-none"
              priority
            />
          </div>
        </div>
      </div>
    </div>
  );
}
