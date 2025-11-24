"use client";
import React, { useEffect, useState } from `"react";
import { cn } from "@/lib/utils"
import { InfiniteMovingCards } from "./ui/infinite-moving-cards";

const musicSchoolTestimonials = [
  {
    quote:
      "This school transformed my understanding of music theory. The instructors truly care about each student’s growth.",
    name: "Emily Rodriguez",
    title: "Piano Student",
  },
  {
    quote:
      "The jazz program helped me find my unique sound and confidence as a performer.",
    name: "Marcus Lee",
    title: "Jazz Saxophonist",
  },
  {
    quote:
      "I’ve taken online lessons for years, but nothing compares to the personalized attention I received here.",
    name: "Sofia Nguyen",
    title: "Vocalist",
  },
  {
    quote:
      "The guitar instructors are incredible—every class feels inspiring and challenging in the best way.",
    name: "Daniel Kim",
    title: "Guitar Student",
  },
  {
    quote:
      "From classical to modern techniques, the curriculum keeps you engaged and constantly improving.",
    name: "Lena Thompson",
    title: "Violinist",
  },
];
const MusicSchoolTestimonials = () => {
  return (
    <div className="h-[20rem] w-full dark:bg-black dark:bg-grid-white/[0.2] bg-grid-white/[0.2] relative flex flex-col items-center justify-center overflow-hidden">
     <div
        className={cn(
          "absolute inset-0",
          "[background-size:40px_40px]",
          "[background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
          "dark:[background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]",
        )}
      />
      <h2 className="text-3xl text-center mb-8 font-bold relative z-10">Hear Our Harmony : Voices of Success</h2>
      <div>
        <div>
          <div className=" flex justify-center w-full overflow-hidden px-4 sm:px-6 lg:px-8">
            <InfiniteMovingCards
              items={musicSchoolTestimonials}
              direction="right"
              speed="slow"
            />
          </div>
        </div>
      </div>
      <h2>hello</h2>
    </div>
  );
};

export default MusicSchoolTestimonials;
