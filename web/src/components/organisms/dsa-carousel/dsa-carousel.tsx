import * as React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/atoms/carousel";
import { DsaCard } from "@/components/molecules/dsa-card/dsa-card";

const data = [
  {
    title: "Amazon DSA Sheet",
    questions: 150,
    topics: ["Arrays", "Strings", "Trees", "Graphs", "DP"],
    extra: "+6",
  },
  {
    title: "Meta DSA Sheet",
    questions: 120,
    topics: ["Hash Tables", "Two Pointers", "Sorting", "Stack", "Math"],
    extra: "+4",
  },
  {
    title: "Google DSA Sheet",
    questions: 200,
    topics: ["Graphs", "DP", "Tries", "Segment Trees", "Bit Manipulation"],
    extra: "+8",
  },
  {
    title: "Microsoft DSA Sheet",
    questions: 180,
    topics: ["Linked Lists", "Trees", "Strings", "Binary Search", "Heaps"],
    extra: "+5",
  },
  {
    title: "Apple DSA Sheet",
    questions: 100,
    topics: ["Arrays", "Matrices", "Hash Tables", "Queues", "Stack"],
    extra: "+3",
  },
  {
    title: "Netflix DSA Sheet",
    questions: 90,
    topics: ["DP", "Greedy", "Backtracking", "Graphs", "Trees"],
    extra: "+7",
  },
];

export function DsaCarousel() {
  return (
    <div className="w-full max-w-6xl mx-auto mt-5 px-12">
      <div className="flex items-center justify-between">
        <h2 className="text-md font-medium tracking-tight">
          MANGO’s Popular DSA Sheets
        </h2>
      </div>
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-4 py-4">
          {data.map((item, index) => (
            <CarouselItem
              key={index}
              className="pl-4 md:basis-1/2 lg:basis-1/3"
            >
              <div className="p-1 h-full">
                <DsaCard
                  title={item.title}
                  questions={item.questions}
                  topics={item.topics}
                  extra={item.extra}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
}
