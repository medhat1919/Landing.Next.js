  import Link from 'next/link'
import Image from 'next/image'


const Navbar = () => {
  return (
    <div className='w-full h-16 flex items-center justify-between px-8
    lg:px-[100px] bg-white shadow-md '>
<Link href="/" >
<Image className='cursor-pointer ' src="/hilink-logo.svg" alt="Logo" width={72} height={29}  />
</Link>    
 
 <ul className='hidden md:flex gap-6 lg:gap-16 text-lg font-medium text-gray-700 '>
<li className='hover:text-green-800-300'><Link href="/">Home</Link></li>
<li className='hover:text-green-800-300'><Link href="/about">About</Link></li>
<li className='hover:text-green-800-300'><Link href="/services">Services</Link></li>
<li className='hover:text-green-800-300'><Link href="/contact">Contact</Link></li>
 </ul>
 <div className='md:hidden'>
    <Image src="/menu.svg" alt="Menu" width={24} height={24} />
    </div>
    
    <div className='hidden md:flex '>
<button className='bg-green-950 cursor-pointer transform transition duration-300 ease-in-out font-bold   text-white px-6 py-2 lg:px-10 lg:py-3 rounded-full hover:bg-white hover:text-black' >Login</button>
 
    </div>
    </div>
  )
}

export default Navbar