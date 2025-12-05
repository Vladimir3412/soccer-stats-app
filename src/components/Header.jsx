import React from 'react'
import { Input } from "@/components/ui/input"


export default function Header() {
  return (
    <>
    <header className="w-full  bg-linear-to-r from-[#001E28] via-[#002838] to-[#00364A] shadow-lg sticky top-0 z-50">
  <div className="container mx-auto px-6 py-4 flex justify-between items-center">
    <div className="text-white font-extrabold text-3xl tracking-wide drop-shadow-lg">
  Football <span className="text-blue-400">Stats</span>
</div>
    <div className="w-1/4 relative ">
      <Input 
        type="text"
        placeholder="Поиск команды..."
        className=" 
text-white 
placeholder-white/60 
rounded-xl 
border border-white/10 
focus:border-blue-300 
focus:ring-2 
focus:ring-blue-400/40
backdrop-blur-md 
bg-white/10
hover:bg-white/20
transition
 "   />
       <svg
    className="w-5 h-5 absolute top-1/2 right-3 -translate-y-1/2 text-white opacity-70 "
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    viewBox="0 0 24 24"
  >
    <path d="M21 21l-4.35-4.35M10 17a7 7 0 1 1 0-14 7 7 0 0 1 0 14z" />
  </svg>
    </div>
  </div>
</header>
    </>

    
  )
}
