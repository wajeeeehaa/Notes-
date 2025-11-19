"use client";
import React from 'react'
import { StickyScroll } from "./ui/sticky-scroll-reveal";
const musicSchools = [
  {
    title: "Harmony Conservatory of Music",
    description:
      "Discover your musical potential with world-class instructors and personalized programs in performance, theory, and composition. We cultivate excellence and artistry for students of all ages and skill levels.",
  },
  {
    title: "SoundWave Music Academy",
    description:
      "Unleash your sound! Learn to play, produce, and perform with modern techniques, inspiring teachers, and real-world experience. From guitar to digital production — we make music education exciting, relevant, and fun.",
  },
  {
    title: "Melody Makers School of Music",
    description:
      "Where creativity meets skill. Melody Makers offers a nurturing space for musicians to explore instruments, vocals, and songwriting while building confidence and a lifelong love for music.",
  },
  {
    title: "Crescendo Music School",
    description:
      "Join a vibrant community of music lovers! Crescendo Music School offers group and private lessons designed to inspire collaboration, creativity, and growth — from beginners to advanced performers.",
  },
];
const WHYCHOOSEUS = () => {
  return (
    <div>
        <StickyScroll content={musicSchools} />
    </div>
  )
}

export default WHYCHOOSEUS