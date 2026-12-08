import React from 'react'
import Card from './Card'

export default function Project() {
  return (
      <div className="flex flex-col items-center justify-center text-center h-fit w-full bg-linear-to-b from-black via-stone-900 to-stone-950 ">
        <h1 className="text-3xl font-bold mb-4">MY PROJECTS</h1>
       <div>
         <div>
            <Card />
            <Card />
            <Card />
        </div>
         <div>
            <Card />
            <Card />
            <Card />
         </div>
       </div>
      </div>
  )
}
