import React from 'react'
import Image from 'next/image'

const Landing = () => {
  return (
    <div className='w-full h-screen flex flex-col gap-[10px] px-8 lg:px-20 mt-20 md:mt-0 lg:mt-0  '> 
    <div className='img  text-center mt-10 flex overflow-x-auto h-[340px]
   lg:h-[400px]  flex-row gap-5 lg:gap-20 items-start justify-start '>
    <div className='scroll-auto overflow-hidden min-w-[80%] lg:min-w-[60%] h-[340px] lg:h-[400px] rounded-2xl p-5 md:p-7 
    bg-[url("/Landing.Next.js/img-1.png")] flex flex-col justify-between shadow-lg hover:shadow-2xl hover:rounded-2xl transform transition duration-300 ease-in-out hover:scale-102 cursor-pointer'>
<div className='flex  '>
    <div className='flex items-center gap-3 mb-3 bg-green-500 w-[50px] px-3 py-1 rounded-full '>
        <Image src="/folded-map.svg" alt="Location" width={30} height={30} />
    </div>
    <div className=' ml-5 lg:ml-10 cursor-pointer'>
        <h1 className='text-xl font-bold text-white '>Puplic Truno Camp</h1>
        <p className='text-gray-400'>Indonesia, Bali</p>
    </div>
</div>
    <div className='flex items-center  mt-5  '> 
        <Image src="/person-1.png" alt="Location" width={25} height={20} />
        <Image className='-ml-2' src="/person-2.png" alt="Location" width={25} height={20} />
        <Image className='-ml-2' src="/person-3.png" alt="Location" width={25} height={20} />
        <Image className='-ml-2' src="/person-4.png" alt="Location" width={25} height={20} />
        <span className='text-white ml-2 font-bold'>+28k People Booked</span>
    </div>

    </div>





<div className='scroll-auto overflow-hidden min-w-[100%] lg:min-w-[60%] h-[340px] lg:h-[400px] rounded-2xl p-5 md:p-7 
    bg-[url("/Landing.Next.js/img-2.png")] flex flex-col justify-between shadow-lg hover:shadow-2xl transform transition duration-300 ease-in-out hover:scale-105 cursor-pointer'>
<div className='flex  '>
    <div className='flex items-center gap-3 mb-3 bg-green-500 w-[50px] px-3 py-1 rounded-full '>
        <Image src="/folded-map.svg" alt="Location" width={30} height={30} />
    </div>
    <div className=' ml-5 lg:ml-10 cursor-pointer'>
        <h1 className='text-xl font-bold text-white '> Mountain Retreat </h1>
        <p className='text-gray-400'>Beurit, Lebanon</p>
    </div>
</div>
    <div className='flex items-center  mt-5  '> 
        <Image src="/person-1.png" alt="Location" width={25} height={20} />
        <Image className='-ml-2' src="/person-2.png" alt="Location" width={25} height={20} />
        <Image className='-ml-2' src="/person-3.png" alt="Location" width={25} height={20} />
        <Image className='-ml-2' src="/person-4.png" alt="Location" width={25} height={20} />
        <span className='text-white ml-2 font-bold'>+13k People Booked</span>
    </div>

    </div>



    </div>


<div className='-mt-45 rounded-2xl shadow-lg ml-20 lg:ml-100 w-[80%] lg:w-[500px] bg-green-600 p-5 md:p-7 lg:h-[240px]  h-[240px]'>
    <h1 className='font-bold text-white'><span className='text-2xl'>Feeling Lost</span> And Not Knowing The Way?</h1>
    <p className='text-white mt-4 mb-7'>Escape the ordinary. Discover breathtaking landscapes, rich cultures, and unforgettable adventures. Your dream journey awaits. Explore the world with us and make memories that last a lifetime</p>
</div> 





    </div>
  )
}

export default Landing