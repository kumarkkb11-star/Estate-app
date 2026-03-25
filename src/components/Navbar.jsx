import React, { useEffect, useState } from 'react'
import {assets} from "../assets/assets";

const Navbar = () => {
    const [showMobileMenu, setshowMobileMenu] = useState(false)

    // useEffect(() => {
    //   if(showMobileMenu){
    //     document.body.style.overflow='hidden'
    //   }
    //   else{
    //     document.body.style.overflow= 'auto'
    //   }
    //   return ()=>{
    //     document.body.style.overflow= 'auto'
    //   }
    // }, [showMobileMenu])


    useEffect(() => {
      document.body.classList.toggle("overflow-hidden", showMobileMenu);
        
      return () => {
        document.body.classList.remove("overflow-hidden");
      };
    }, [showMobileMenu]);


      return (
    <div className=' absolute top-0 left-0 w-full z-10'>
        <div className=' container mx-auto flex justify-between items-center py-4 px-6 md:px-20 lg:px-32        '>
            <img  src={assets.logo} alt="" />
            <ul className='gap-7 hidden md:flex text-white'>
                <a href="#Header" className='cursor-pointer hover:text-gray-400'>Home</a>
                <a href="#About" className='cursor-pointer hover:text-gray-400'>About</a>
                <a href="#Projects" className='cursor-pointer hover:text-gray-400'>Project</a>
                <a href="#Testimonials" className='cursor-pointer hover:text-gray-400'>Testimonials</a>
            </ul>
            {/* <button
                className='hidden md:block rounded-full bg-white px-8 py-2'>    Sign Up
            </button> */}
            <img 
                src={assets.menu_icon} 
                className='md:hidden w-7 cursor-pointer' alt="" 
                onClick={()=>{setshowMobileMenu(true)}}
                />
        </div>
        {/* ..........mobile menu........... */}

        <div className={`md:hidden ${showMobileMenu ? '  w-full h-full ':'h-0 w-0' } fixed right-0 top-0 overflow-hidden bg-white transition-all`} >
            <div className='flex justify-end p-6 cursor-pointer ' >
                <img
                onClick={()=>setshowMobileMenu(false)}
                className='w-6' src={assets.cross_icon} alt="" />
            </div>
            <ul className='flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium'>
                <a
                    onClick={()=>setshowMobileMenu(false)}
                    href="#Header" className='px-4 py-2 rounded-full inline-block'>Home
                </a>
                <a 
                    onClick={()=>setshowMobileMenu(false)}
                    href="#About" className='px-4 py-2 rounded-full inline-block'>About
                </a>
                <a 
                onClick={()=>setshowMobileMenu(false)}
                    href="#Projects" className='px-4 py-2 rounded-full inline-block'>Projects
                </a> 
                <a 
                    onClick={()=>setshowMobileMenu(false)}
                    href="#Testimonials" className='px-4 py-2 rounded-full inline-block'>Testomonials
                </a> 
            </ul>
        </div>
    </div>
  )

}

export default Navbar