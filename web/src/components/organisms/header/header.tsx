import Image from "next/image";
import Link from "next/link";
import { RiLinkedinFill, RiMenuLine } from "@remixicon/react";

export interface HeaderProps {
  className?: string;
}

export function Header({ className = "" }: HeaderProps) {
  return (
    <header
      className={`sticky top-0 z-50 grid grid-cols-3 items-center border-b border-border/40 bg-background/60 px-6 py-4 backdrop-blur-md ${className}`}
    >
      {/* Left */}
      <div className="flex items-center gap-3 justify-self-start">
        <div className="h-9 w-9 overflow-hidden rounded-full ring-3 ring-neutral-300 bg-muted">
          <Image
            src="/me.jpg"
            alt="Yashraj Sinh Solanki"
            width={40}
            height={40}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-black dark:text-white">
            Yashraj Sinh Solanki
          </span>
          <Link
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-black dark:hover:text-white"
          >
            <RiLinkedinFill className="h-3 w-3" />
            <span>LinkedIn</span>
          </Link>
        </div>
      </div>

      {/* Center */}
      <div className="flex justify-center justify-self-center">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/preplytic_ai.png"
            alt="Preplytics AI Logo"
            width={32}
            height={32}
            priority
          />
          <span className="text-xl font-bold tracking-tight text-black dark:text-white">
            Preplytics AI
          </span>
        </Link>
      </div>

      {/* Right */}
      <div className="flex items-center justify-end justify-self-end">
        <button className="flex items-center gap-2 rounded-md px-3 py-2 text-black transition-colors hover:bg-muted dark:text-white">
          <RiMenuLine className="h-5 w-5" />
          <span className="text-sm font-medium">Menu</span>
        </button>
      </div>
    </header>
  );
}
