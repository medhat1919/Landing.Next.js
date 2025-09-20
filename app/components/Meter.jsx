 import React from 'react'
import Image from 'next/image'
const Meter = () => {
  return (
<section className='w-full h-screen flex flex-col gap-10 px-8 lg:px-20 -mt-20 md:mt-0 lg:mt-0  '>
    <div className='-mb-10 '>
 <Image src="/camp.svg" alt="Hero" width={50} height={50} className='animate-bounce mb-0 ' />
<h1 className='text-gray-600'>We Are Here For You</h1> </div>

     <h1 className='text-5xl lg:text-7xl font-bold text-gray-800 mt-5 -mb-5'>Guide You to Easy Path</h1>
    <p className='text-gray-600 w-[400px] lg:w-[600px] '>Our mission is to make travel planning effortless and enjoyable. We provide personalized recommendations, seamless booking options, and real-time updates to ensure your journey is smooth from start to finish. Whether you're a solo adventurer or traveling with family, our app is designed to cater to your unique needs and preferences.</p>
 
<div className='relative ' >
    <Image src="/boat.png" alt="Hero" width={600} height={700} className='w-full rounded-2xl' />
    <div className='absolute  left-10 lg:left-5 top-0 lg:top-10 bg-white w-[280px] px-13 py-5 rounded-2xl ml-10 shadow-lg hover:shadow-2xl transform transition duration-300 ease-in-out hover:scale-102 cursor-pointer'>
            <Image src="/meter.svg" alt="Hero" width={20} height={15} className='-ml-10'  />

            <div className='flex absolute top-2  mt-3 '>
            <h1 className='font-bold text-gray-500 ml-2'>Destination</h1>
            <p className='text-green-400 font-extralight ml-13 '> 7 mins</p>
            </div>
<div className='top-15 absolute ml-2' ><p className='text-black mt-2 font-extrabold '>Aquas Calientes</p></div>

<div className='top-26 absolute ml-2   '><p className='font-bold text-gray-500   '>Distance</p></div>
<div className='top-32 absolute ml-2 '><p className='text-black  font-extrabold '>2.5 km</p></div>
    </div>
</div>





</section>



)
}

export default Meter