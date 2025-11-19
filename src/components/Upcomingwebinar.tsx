"use client";
import React from 'react'
import Link from 'next/link'
import { HoverEffect } from "./ui/card-hover-effect"
import {useState} from "react"

const Upcomingwebinar = () => {
    const featuredWebinars = [
  {
    title: "Understanding Music Theory: The Foundation of Musical Mastery",
    description:
      "Gain a solid grasp of music theory fundamentals — scales, chords, and rhythm — to enhance your musical understanding and creativity.",
    slug: "understanding-music-theory",
    isFeatured: true,
  },
  {
    title: "The Art of Improvisation: Finding Your Musical Voice",
    description:
      "Explore techniques and exercises to develop your improvisational skills and express yourself freely across any instrument or genre.",
    slug: "art-of-improvisation",
    isFeatured: true,
  },
  {
    title: "Ear Training Essentials: Hear Music Differently",
    description:
      "Sharpen your listening skills and learn to identify intervals, chords, and melodies with confidence through guided ear training exercises.",
    slug: "ear-training-essentials",
    isFeatured: true,
  },
    {
    title: "Harmony in Practice: Building Beautiful Progressions",
    description:
      "Understand how chords interact and learn to create smooth, emotional progressions that bring your compositions to life.",
    slug: "harmony-in-practice",
    isFeatured: true,
  },
  {
    title: "Reading Sheet Music Made Simple",
    description:
      "Master the basics of reading sheet music and decoding notation — an essential skill for every aspiring musician.",
    slug: "reading-sheet-music",
    isFeatured: true,
  },
  {
  title: "Rhythm and Timing: The Heartbeat of Music",
  description:
    "Learn to internalize rhythm, improve timing, and perform with greater precision through practical rhythm exercises and insights.",
  slug: "rhythm-and-timing",
  isFeatured: true,
}
];
  return (
    <div className='p-12 bg-gray-900'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6'>
<div className='text-center'>
    <h2 className='text-base text-teal-600 font-semibold
    tracking-wide uppercase'> Featured webinars</h2>
    <p className='text-3xl sm:text-4xl text-neutral-400 font-semibold
     uppercase'>Enhance your musical journey</p>
</div>
<div className='mt-10 '>
     <div className="max-w-5xl mx-auto px-8">
      <HoverEffect items={featuredWebinars.map(webinar=>(
{
  title:webinar.title,
  description:webinar.description,
  link:"/"
}
      )
     )  } />
    </div>
</div>
<div className='mt-10 text-center'>
    <Link href={"/"} className='px-4 py-2 rounded border-neutral-600
    text-neutral-700 bg-neutral-300 hover: bg-gray-100 transition duration-200'>
    View All Webinars
    </Link>
</div>
        </div>
    </div>
  )
}

export default Upcomingwebinar