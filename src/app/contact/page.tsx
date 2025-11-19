import React from 'react'
import { Meteors } from "../../components/ui/meteors";
export default function page() {
  return (
    <div className='mt-40'>
        <Meteors number={20} />
        <h1 className='text-lg md:text-7xl font-bold font-sans text-center mb-8 text-white'>
Contact Us
        </h1>
         
    </div>
  )
}
