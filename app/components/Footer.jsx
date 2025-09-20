import React from 'react'
import Image from 'next/image'

const Footer = () => {
  return (
    <div className='mt-160 lg:mt-130 lg:ml-18 ml-8 mb-10'>
      <Image src="/hilink-logo.svg" alt="Logo" width={100} height={100} />

   <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-10 mt-10 '>

<div>
    <h1 className='text-black font-bold text-2xl mb-5'>Company</h1>
    <ul className='text-gray-500  gap-3 flex flex-col '>
        <li className='hover:text-green-800 cursor-pointer'>About Us</li>
        <li className='hover:text-green-800 cursor-pointer'>Contact Us</li>
        <li className='hover:text-green-800 cursor-pointer'>Terms & Conditions</li>
         <li className='hover:text-green-800 cursor-pointer'>Privacy Policy</li>
<li className='hover:text-green-800 cursor-pointer'>Help Center</li>
<li className='hover:text-green-800 cursor-pointer'> Jops </li>

    </ul>   
</div>
<div>
    <h1 className='text-black font-bold text-2xl mb-5'>Our Community</h1>
    <ul className='text-gray-500  gap-3 flex flex-col '>
        <li className='hover:text-green-800 cursor-pointer'>Enviroment </li>
        <li className='hover:text-green-800 cursor-pointer'> Hilink Blog</li>
        <li className='hover:text-green-800 cursor-pointer'>Hilink Magazine</li>
     </ul>   

</div>
<div>
    <h1 className='text-black font-bold text-2xl mb-5'>Contact Us</h1>
    <ul className='text-gray-500  gap-3 flex flex-col '>
        <li className='hover:text-green-800 cursor-pointer'>Admin Officer: <span className='text-black font-extrabold'>admin@hilink.com</span> </li>
        <li className='hover:text-green-800 cursor-pointer'> Email Officer: <span className='text-black font-extrabold'>email@hilink.com</span>  </li>
      </ul>   

</div>
<div>
    <h1 className='text-black font-bold text-2xl mb-5'>Social</h1>
    <div className='flex gap-5 mt-5 '>
<Image className='cursor-pointer hover:scale-110 ' src="/facebook.svg" alt="Facebook" width={24} height={24} />
<Image className='cursor-pointer hover:scale-110 '  src="/instagram.svg" alt="Facebook" width={24} height={24} />
<Image className='cursor-pointer hover:scale-110 '  src="/twitter.svg" alt="Facebook" width={24} height={24} />
<Image className='cursor-pointer hover:scale-110 '  src="/youtube.svg" alt="Facebook" width={24} height={24} />


    </div>
</div>





    </div>   


    </div>
  )
}

export default Footer