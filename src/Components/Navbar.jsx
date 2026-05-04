import React, { useState } from 'react'
import Logo from "../assets/Logo.png"
import { GiSettingsKnobs } from "react-icons/gi";
import { CiSearch } from 'react-icons/ci';

const Navbar = ({set,showing,setfilter}) => {
    const[show,setshow]=useState(false)
  return (
  <>
  <header className='h-15 max-sm:min-h-fit bg-slate-950 flex max-sm:flex-col sm:justify-between  items-center'>
    <div className='flex h-full items-center gap-2'>
        <img src={Logo} alt="" className='h-[60%]'/>
        <h1 className='text-white roboto text-[clamp(1.2rem,2.5vw,1.6rem)]'>Manetor</h1>
    </div>
    <div className='flex items-center max-sm:w-full max-sm:justify-center gap-8 sm:p-6'>
      <div className='flex items-center bg-slate-700 sm:py-1.5 py-1  px-3  rounded-sm'>
          <CiSearch size={25} className='text-white'/><input type="text" placeholder='Search by name or phone number' className='text-white w-40  sm:w-72 roboto focus:outline-none text-[clamp(0.6rem,2.4vw,1rem)]'  onChange={(e)=>set(e.target.value)} value={showing}/>
      </div>
         <span className='relative '>
            <p className='text-white border p-1 rounded-sm border-gray-400 cursor-pointer flex items-center gap-1 text-[clamp(0.6rem,2.6vw,1rem)]' onClick={()=>setshow(!show)}>Filter <GiSettingsKnobs />
</p>
           {show &&
            <span className='absolute top-9 sm:top-10 right-5 h-fit w-22 sm:w-44 border bg-black text-white z-20'>
                <p className='text-center  bg-gray-500 roboto cursor-pointer hover:bg-blue-500 hover:text-white text-[clamp(0.6rem,2.6vw,1rem)]' onClick={()=>setfilter("All")}>All</p>
                <p className='text-center  bg-gray-500 roboto cursor-pointer hover:bg-blue-500 hover:text-white text-[clamp(0.6rem,2.6vw,1rem)]' onClick={()=>setfilter("New")}>New</p>
                <p className='text-center  bg-gray-500 roboto cursor-pointer hover:bg-blue-500 hover:text-white text-[clamp(0.6rem,2.6vw,1rem)]' onClick={()=>setfilter("Contacted")}>Contacted</p>
                <p className='text-center  bg-gray-500 roboto cursor-pointer hover:bg-blue-500 hover:text-white text-[clamp(0.6rem,2.6vw,1rem)]' onClick={()=>setfilter("Converted")}>Converted</p>
            </span>
           }
         </span>
    </div>
  </header>
  </>
  )
}

export default Navbar