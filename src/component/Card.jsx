import React from 'react'
export default function Card() {
  return (
    <div className="bg-stone-800 border border-stone-600 rounded-lg m-4 w-64 md:w-1/3 flex flex-col overflow-hidden">
      
      <div className="w-full h-48">
        <img
          src="https://via.placeholder.com/300"
          alt="Card Image"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex flex-col items-center p-4 pb-6 gap-4">
        <p className="text-white text-center">
          This is a card component. You can add any content here, such as text, images, or other components....
        </p>
        <a
          href="#projects"
          className="inline-block bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
        >
          View Projects
        </a>
      </div>

    </div>
  )
}