import React, { useState } from 'react'
import Navbar from './Components/Navbar'
import Home from './Pages/Home'
import { CiSearch } from "react-icons/ci";


const App = () => {
  const[search,setsearch]=useState("")
    const[filter,setfilter]=useState("all")
  
  return (
    <>
    <Navbar set={setsearch} showing={search} setfilter={setfilter}/>
    <Home set={search} filter={filter}/>
    </>
  )
}

export default App