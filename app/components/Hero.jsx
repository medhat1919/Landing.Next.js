import React from 'react'
import Image from 'next/image'

const Hero = () => {
  return (
    <div className='w-full h-screen items-center justify-between mt-[-50px] flex flex-col md:flex-row justify-between      px-8'>   
    <div className='mt-10 md:mt-0 md:ml-10 lg:ml-16 max-w-lg flex flex-col gap-6 '> 

 <Image src="/camp.svg" alt="Hero" width={50} height={50} className='animate-bounce mt-10 mb-[-20px]' />
 

    <h1 className='text-5xl lg:text-7xl font-bold text-gray-800 mb-6 '>Explore the World with Us</h1>
    <p className='text-gray-600 mb-6 '>Discover breathtaking destinations, plan your perfect trip, and create unforgettable memories with our travel app.</p>

  
   
          <div className='flex items-center mb-4 '>
              <Image src="/star.svg" alt="Location" width={16} height={16} />
              <Image src="/star.svg" alt="Location" width={16} height={16} />
              <Image src="/star.svg" alt="Location" width={16} height={16} />
              <Image src="/star.svg" alt="Location" width={16} height={16} />
              <Image src="/star.svg" alt="Location" width={16} height={16} />
               <span className='text-black ml-2 font-bold'>Rated 4.8/5 (243 reviews)</span>
    </div>









    <div className='flex flex-col lg:flex-row gap-5  '>
     <button className='bg-green-800 cursor-pointer
    w-full lg:w-[300px] transform transition duration-300 ease-in-out font-bold   text-white px-6 py-2 lg:px-10 lg:py-3 rounded-full hover:bg-white hover:text-black' >Get Started</button>
<button className='lg:w-[300px] bg-transparent border border-gray-800 text-gray-800 px-3 py-2 lg:px-5 lg:py-3 rounded-full hover:bg-gray-800 hover:text-white'>Learn More</button>
    </div>

    </div>

    <div className='  flex flex-col   rounded-2xl p-5 md:p-7 lg:w-[400px] mb-5 bg-black lg:mr-[100px]       mt-10 md:mt-0 '>
      <div className='flex '>
        <div>
 <h1 className='  text-gray-400 '>Location</h1>
 <p className='font-bold text-xl text-white '>Discover the best places  in the world </p></div>
 <div className='  lg:ml-50 cursor-pointer'>   

      <Image src="/close.svg" alt="Location"  width={60} height={32} /> </div>
      </div>
      <div className=' flex items-center gap-10 lg:gap-20 mt-5  '>  
        <div>
          <h1 className='text-gray-400   '>Distance</h1>
                  <p className='text-white  font-bold'> 173.28 ml</p>

        </div>
        <div>
          <h1 className='text-gray-400  '>Elevations</h1>
          <p className='text-white  font-bold'> 2.040 km</p>
         
        </div>
          </div>

      
    </div>
   
     </div>
  )
}

export default Hero