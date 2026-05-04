import React, { useEffect, useState } from 'react'
import { leads } from '../assets/fakedata/FakeLead'
import { FaInfo } from "react-icons/fa";
import { FaRegUser } from "react-icons/fa";




const Home = ({set,filter}) => {


    const[name,setname]=useState("")
    const[phone,setphone]=useState("")
    const[email,setemail]=useState("")
    const[source,setsource]=useState("")
    const[status,setstatus]=useState("")
    const[created,setcreated]=useState("")

    const[lead,setlead]=useState({})

    const[info,setinfo]=useState(false)
    const[data,setdata]=useState(leads);
    const[add,setadd]=useState(false)
    
    useEffect(()=>{
        if(set.length>0){
            if(leads.filter(l=>l.name.toLowerCase().includes(set.toLowerCase())).length===0){
                setdata(leads.filter(l=>l.phone.toLowerCase().includes(set.toLowerCase())))
            }
            else{

                setdata(leads.filter(l=>l.name.toLowerCase().includes(set.toLowerCase())))
            }
        }
        else{
            setdata(leads)
        }
    },[set])

    useEffect(()=>{
      if(filter.toLowerCase()==="all"){
        setdata(leads)
      }
      else{
        setdata(leads.filter(f=>f.status.toLowerCase()===filter.toLowerCase()))
      }
    },[filter])

    function submitHandler(e){
        e.preventDefault();
         let data1={ id: 25, name: name, phone:phone, email: email, source: source, status: status, createdAt: "2026-04-26" }
        //  Lead.push(prev => [data1, ...prev])
        leads.push(data1)
         setname("")
         setphone("")
         setemail("")
         setstatus("")
         setsource("")
        setadd(!add)
        }

  return (
   <>
   <main className='h-[100vh] relative '>
    <div className='p-5 h-[15%]  min-h-fit flex items-center justify-between'>
        <div>
            <h1 className='font-bold  text-[clamp(1rem,2.9vw,3rem)] roboto'>Welcome to <span className='roboto text-violet-500'>Manetor</span></h1>
        <p className='text-[clamp(0.6rem,1.5vw,1rem)] font-medium opacity-65'>Capture, track, and manage leads with ease</p>
        </div>
        <button className='bg-violet-700 p-2 text-white rounded-lg shadow-md roboto' onClick={()=>setadd(true)}>Add New Lead</button>
    </div>
    
    <div className='h-[20%] mt-5  w-full flex justify-center min-h-fit'>
        <div className='h-full w-[70%]  grid grid-cols-4 max-sm:grid-cols-2 min-h-fit items-center gap-3'>
            <div className='h-[90%]  p-5 bg-[#EEEDFE] border border-[#AFA9EC]' >
                <h1 className='text-2xl font-bold text-[#534AB7] text-[clamp(0.7rem,2.2vw,1.9rem)]'>Total Leads</h1>
                <p className=' text-5xl font-bold text-[#3C3489] text-[clamp(1rem,3vw,2.4rem)]'>{leads.map(d=>d).length}</p>
            </div>
           <div className='h-[90%]  p-5  bg-[#EAF3DE] border border-[#97C459]'>
                <h1 className='text-2xl font-bold text-[#3B6D11] text-[clamp(0.7rem,2.2vw,1.9rem)]'>Converted</h1>
                <p className=' text-5xl font-bold text-[#27500A]  text-[clamp(1rem,3vw,2.4rem)]'>{leads.filter(d=>d.status.toLowerCase()==="converted").length}</p>
            </div>
           <div className='h-[90%]  p-5 bg-[#FAEEDA] border border-[#EF9F27]'>
                <h1 className='text-2xl font-bold text-[#854F0B] text-[clamp(0.7rem,2.2vw,1.9rem)]'>Contacted</h1>
                <p className=' text-5xl font-bold text-[#633806]  text-[clamp(1rem,3vw,2.4rem)]'>{leads.filter(d=>d.status.toLowerCase()==="contacted").length}</p>
            </div>
            <div className='h-[90%]  p-5 bg-[#E6F1FB] border border-[#85B7EB]'>
                <h1 className='text-2xl font-bold text-[#185FA5] text-[clamp(0.7rem,2.2vw,1.9rem)]'>New</h1>
                <p className=' text-5xl font-bold text-[#0C447C]  text-[clamp(1rem,3vw,2.4rem)]'>{leads.filter(d=>d.status.toLowerCase()==="new").length}</p>
            </div>
        </div>
    </div>

    <section className="w-full h-[80%] p-2">
  <div className="w-full h-full overflow-x-auto">
    <table className="min-w-[700px] w-full border-collapse">
      <thead className="bg-slate-700 text-white sticky top-0 ">
        <tr className="h-12">
          <th className="px-3 text-xs sm:text-sm md:text-base text-left">Name</th>
          <th className="px-3 text-xs sm:text-sm md:text-base text-center">Phone</th>
          <th className="px-3 text-xs sm:text-sm md:text-base text-center">Email</th>
          <th className="px-3 text-xs sm:text-sm md:text-base text-center">Source</th>
          <th className="px-3 text-xs sm:text-sm md:text-base text-center">Status</th>
          <th className="px-3 text-xs sm:text-sm md:text-base text-center">Created</th>
          <th className="px-3 text-xs sm:text-sm md:text-base text-center">Action</th>
        </tr>
      </thead>

      <tbody>
        {data.map((l) => (
          <tr key={l.id} className="border-b hover:bg-slate-100 transition">
            <td className="px-3 py-2 text-xs sm:text-sm md:text-base">
              <div className="flex items-center gap-2">
                <span className="h-7 w-7 flex items-center justify-center text-xs bg-blue-400 text-white rounded-full">
                  {l.name.charAt(0)}
                </span>
                <span className="whitespace-nowrap">{l.name}</span>
              </div>
            </td>

            <td className="text-center px-2 text-xs sm:text-sm md:text-base">
              {l.phone}
            </td>

            <td className="text-center px-2 text-xs sm:text-sm md:text-base break-words max-w-[160px]">
              {l.email}
            </td>

            <td className="text-center px-2 text-xs sm:text-sm md:text-base">
              <span className="px-2 py-1 rounded bg-green-400/30">
                {l.source}
              </span>
            </td>

            <td className="text-center px-2 text-xs sm:text-sm md:text-base">
              <span
                className={`px-2 py-1 rounded 
                ${l.status === "New" && "bg-blue-400/40"}
                ${l.status === "Contacted" && "bg-green-300/40"}
                ${l.status === "Converted" && "bg-orange-400/40"}`}
              >
                {l.status}
              </span>
            </td>

            <td className="text-center px-2 text-xs sm:text-sm md:text-base">
              {l.createdAt}
            </td>

            <td className="text-center px-2">
              <FaInfo size={18} className="mx-auto cursor-pointer" onClick={()=>{setinfo(!info); setlead(l)}} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</section>

    {add &&
    <article className='absolute top-0 left-0 h-full  w-full  bg-black/30 flex items-center justify-center' onClick={()=>setadd(false)}>
    <div className='h-[70vh] sm:w-[35vw] w-[90%] min-h-fit  shadow-lg bg-white rounded-lg flex flex-col'   onClick={(e) => e.stopPropagation()}>
        <div className='w-full  flex items-center justify-between px-3'>
          <span className=''>
             <h1 className=' text-[clamp(0.8rem,2.8vw,1.4rem)] font-bold roboto'>Add New Lead</h1>
             <p>Fill the details to add new Lead</p>
          </span>
          <FaRegUser size={20}/>
        </div>
       <form onSubmit={(e)=>submitHandler(e)} className='flex flex-col w-full z-40 p-7 gap-10'>
         <input type="text" placeholder='Name' className=''   onChange={(e)=>setname(e.target.value)} value={name}/>
        <input type="tel" placeholder='Phone' className=''  onChange={(e)=>setphone(e.target.value)} value={phone} />
        <input type="email" placeholder='Email'  className='' onChange={(e)=>setemail(e.target.value)} value={email} />
        <input type="text" placeholder='Source' className=''  onChange={(e)=>setsource(e.target.value)} value={source} />
        <input type="text" placeholder='Status' className=''  onChange={(e)=>setstatus(e.target.value)} value={status} />
         <div className='w-full flex justify-center mt-10'>
        <button type='submit' className='bg-violet-800 w-[80%] p-2 rounded-md roboto text-white' >Create</button>
       </div>
       </form>
      
    </div>
    </article>
    }
     {info &&
  <article className='absolute top-0 left-0 h-full w-full bg-black/30 flex items-center justify-center z-50' onClick={() => setinfo(false)}>
    <div className='h-[80vh] sm:w-[35vw] w-[90%] min-h-fit shadow-lg bg-white rounded-xl flex flex-col overflow-hidden' onClick={(e) => e.stopPropagation()}>
      
      <div className='bg-slate-800 p-4 flex items-center justify-between'>
        <div className='flex items-center gap-3'>
          <span className='h-10 w-10 rounded-full bg-violet-500 text-white flex items-center justify-center font-bold text-lg'>
            {lead.name?.charAt(0)}
          </span>
          <div>
            <p className='text-white font-semibold'>{lead.name}</p>
            <p className='text-slate-400 text-xs'>Lead #{lead.id}</p>
          </div>
        </div>
        <div className='flex items-center gap-2'>
          <span className={`text-xs font-semibold px-3 py-1 rounded-full
            ${lead.status === "New" && "bg-blue-100 text-blue-700"}
            ${lead.status === "Contacted" && "bg-green-100 text-green-700"}
            ${lead.status === "Converted" && "bg-orange-100 text-orange-700"}`}>
            {lead.status}
          </span>
          <button onClick={() => setinfo(false)} className='text-slate-400 hover:text-white ml-1'>✕</button>
        </div>
      </div>

      <div className='grid grid-cols-2 gap-3 p-4 bg-slate-50 border-b border-slate-200'>
        <div className='bg-white rounded-lg p-3 border border-slate-100'>
          <p className='text-[11px] text-slate-400 uppercase tracking-wide'>Source</p>
          <p className='text-sm font-semibold text-slate-700'>{lead.source}</p>
        </div>
        <div className='bg-white rounded-lg p-3 border border-slate-100'>
          <p className='text-[11px] text-slate-400 uppercase tracking-wide'>Created</p>
          <p className='text-sm font-semibold text-slate-700'>{lead.createdAt}</p>
        </div>
      </div>

      <div className='p-4 flex flex-col gap-3'>
        <p className='text-[11px] text-slate-400 uppercase tracking-wide'>Contact details</p>
        <div className='flex items-center gap-3 bg-slate-50 rounded-lg p-3 border border-slate-100'>
          <p className='text-xs text-slate-400 w-10'>Phone</p>
          <p className='text-sm font-semibold text-slate-700'>{lead.phone}</p>
        </div>
        <div className='flex items-center gap-3 bg-slate-50 rounded-lg p-3 border border-slate-100'>
          <p className='text-xs text-slate-400 w-10'>Email</p>
          <p className='text-sm font-semibold text-slate-700 break-all'>{lead.email}</p>
        </div>
      </div>

      

    </div>
  </article>
}
   </main>
   </>
  )
}

export default Home