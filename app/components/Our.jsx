import React from 'react'
import Image from 'next/image'

const Our = () => {
  return (
    <div className='block md:flex -mt-70 md:mt-70 lg:mt-70   px-8 lg:px-20  mb-20  '>
     <div className=' md:w-[50%] lg:w-[30%] h-[270px] '>
<Image src="/phone.png" alt="Hero" width={600} height={200} className='rotate-10 rounded-2xl md:block hidden' />
     </div>

    <div className=' md:w-[50%] lg:w-[70%] h-[270px] md:ml-20 lg:ml-20 mt-10 md:mt-0 lg:-mt-6 '>

      <div>
<Image src="/camp.svg" alt="Hero" width={50} height={50} className='animate-bounce mb-0 ' />
<h1 className='text-black font-bold text-2xl md:text-6xl'>Our Features</h1>
</div>

<div className='grid grid-cols-1 md:grid-cols-2  gap-5 mt-10 md:mt-20 lg:mt-20 '>
 
 <div className=' flex flex-col    '>
     <div className='flex flex-col items-center gap-3 mb-3 bg-green-500 w-[50px] px-3 py-1 rounded-full '>
         <Image src="/map.svg" alt="Location" width={30} height={30} />
      </div>
       <h2 className='text-black font-bold text-2xl lg:text-5xl mb-5'>Real Maps Can Be Offline</h2>
       <p className='text-gray-500'>We provide you with real maps that can be used offline, making your travel planning experience hassle-free and convenient.</p>
     </div>
     
      <div className=' flex flex-col      '>
     <div className='flex flex-col items-center gap-3 mb-3 bg-green-500 w-[50px] px-3 py-1 rounded-full '>
         <Image src="/calendar.svg" alt="Location" width={30} height={30} />
      </div>
       <h2 className='text-black font-bold text-2xl lg:text-5xl mb-5'>Set An Adventure Schedule</h2>
       <p className='text-gray-500'> Schedule your trips and activities to create a personalized itinerary that fits your preferences and budget.</p>
     </div>

      <div className=' flex flex-col  mt-5   '>
     <div className='flex flex-col items-center gap-3 mb-3 bg-green-500 w-[50px] px-3 py-1 rounded-full '>
         <Image src="/folded-map.svg" alt="Location" width={30} height={30} />
      </div>
       <h2 className='text-black font-bold text-2xl lg:text-5xl mb-5'>Technology Using Augment Reality</h2>
       <p className='text-gray-500'> Experience augmented reality technology to immerse yourself in the world around you.</p>
     </div>

      <div className=' flex flex-col mt-5    '>
     <div className='flex flex-col items-center gap-3 mb-3 bg-orange-600 w-[50px] px-3 py-1 rounded-full '>
         <Image src="/location.svg" alt="Location" width={30} height={30} />
      </div>
       <h2 className='text-black font-bold text-2xl lg:text-5xl mb-5'>Many News Every Month</h2>
       <p className='text-gray-500'> Get the latest news and updates on your favorite destinations and activities.</p>
      </div>
     
     
     
     
 
</div>


 </div>



    </div>








  )
}

export default Our