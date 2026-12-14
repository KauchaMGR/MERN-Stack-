import React from 'react'

function News() {
  return (
    <div className='gap-4'>
      {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  <div>Product 1</div>
  <div>Product 2</div>
  <div>Product 3</div>
</div> */}
      {/* <div className="flex gap-3">
  <div className='text-white bg-blue-700 rounded-full p-9 py-7 m-5' >D</div>
  <div className='m-7'><p>Dippen kaucha MAgar</p>
  <p className='text-blue-200'>React Developer learner</p></div>

</div> */}
     <nav className="flex 
      sticky top-0 z-50 justify-between items-center p-4 bg-gray-900">

        <h1 className="text-xl font-bold text-white">
          MyWebsite
        </h1>

        <div className="flex gap-6 text-white">
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </div>

        <button className="bg-blue-500 text-white px-4 py-2 rounded-lg">
          Login
        </button>

      </nav>
      <div className='flex sticky z-30 flex-1 flex-col  items-center'>
        <div className='bg-red-500  p-5 m-5 w-15'>one </div>
        <div className='bg-red-500 p-5 m-5 w-15 '>two</div>
        <div className='bg-red-500 p-5 m-5 w-15'>three</div>
      </div>
 
      {/* //responsive grid */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
        <div className='col-span-2 bg-red-500  p-5 m-5 '>Box 1</div>
        <div className='bg-red-500  p-5 m-5 '>Box 2</div>
        <div className='bg-red-500  p-5 m-5 w-15'>Box 3</div>
        <div className='bg-red-500  p-5 m-5 w-15'>Box 4</div>
        <div className='bg-red-500  p-5 m-5 w-15'>Box 5</div>
        <div className='bg-red-500  p-5 m-5 w-15'>Box 6</div>
        <div className='bg-red-500  p-5 m-5 w-15'>Box 3</div>
        <div className='bg-red-500  p-5 m-5 w-15'>Box 4</div>
        <div className='bg-red-500  p-5 m-5 w-15'>Box 5</div>
        <div className='bg-red-500  p-5 m-5 w-15'>Box 6</div>
      </div>

      <div className="relative w-fit">
        <button className="text-3xl">
          🛒
        </button>

        <span className="absolute -top-4 -right-2
                       bg-red-500 text-white
                       rounded-full text-xs
                       w-5 h-5 flex items-center
                       justify-center">
          3
        </span>
      </div>


 {/* fixed butun that always stays in the fixed position */}
  <button className="
  fixed bottom-5 right-5
  bg-blue-600 text-white
  px-5 py-3 rounded-full
  shadow-lg
">
        Contact Us
      </button>
{/* transitions */}
      <button className="
  bg-blue-600
  hover:bg-blue-800
  text-white
  px-5 py-3
  rounded-lg
  transition-colors
  duration-500
">
  Smooth Button
</button>
<div className="
  hover:scale-105
  hover:shadow-lg
  transition-all
  duration-300
  ease-in-out
">
  Product Card
</div>
    </div>
  )
}

export default News
