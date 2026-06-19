"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/atoms/button";

export interface FooterProps {
  showCreateSheet?: boolean;
  onCreateSheet?: () => void;
}

export function Footer({
  showCreateSheet = false,
  onCreateSheet,
}: FooterProps) {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-10 inset-x-0 flex justify-center z-50 pointer-events-none">
      <div className="flex items-center p-1.5 bg-white/60 dark:bg-zinc-900/60 backdrop-blur-md border border-zinc-200/50 dark:border-zinc-800/50 rounded-full pointer-events-auto">
        <Link href="/">
          <Button
            variant={pathname === "/" ? "default" : "ghost"}
            className="rounded-full px-6"
          >
            AI Generate
          </Button>
        </Link>
        <Link href="/dsa-sheet">
          <Button
            variant={pathname.startsWith("/dsa-sheet") ? "default" : "ghost"}
            className="rounded-full px-6"
          >
            DSA Sheet
          </Button>
        </Link>
        {showCreateSheet && (
          <Button
            onClick={onCreateSheet}
            className="rounded-full px-6 bg-black hover:bg-black/90 text-white dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 ml-1.5 transition-all duration-300"
          >
            Create Sheet
          </Button>
        )}
      </div>
    </div>
  );
}
