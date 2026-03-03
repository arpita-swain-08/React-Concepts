 import React, { useState } from 'react'
 import { NavLink } from 'react-router-dom'
 import Login from '../Pages/Login'  // adjust path as needed
 
 const Navbar = () => {
   const [loginOpen, setLoginOpen] = useState(false)
 
   const linkClass = ({ isActive }) =>
     `transition-all duration-200 pb-0.5 ${
       isActive
         ? 'border-b-2 border-white font-semibold'
         : 'hover:border-b-2 hover:border-white/50'
     }`
 
   return (
     <>
       <div className="w-full h-16 bg-gradient-to-l from-[#6366f1] via-[#9d174d] to-[#9d174d] flex items-center justify-around px-4 text-white shadow-lg">
         {/* Logo */}
         <div className="w-[15%] text-2xl font-bold tracking-widest flex justify-center items-center select-none">
           Logo
         </div>
 
         {/* Nav Links */}
         <ul className="w-[40%] flex justify-around items-center text-lg cursor-pointer gap-2">
           {[
             { to: '/Home', label: 'Home' },
             { to: '/About', label: 'About' },
             { to: '/Project', label: 'Project' },
             { to: '/Contact', label: 'Contact' },
           ].map(({ to, label }) => (
             <li key={to}>
               <NavLink to={to} className={linkClass}>
                 {label}
               </NavLink>
             </li>
           ))}
         </ul>
 
         {/* Login Button — opens slide panel */}
         <button
           onClick={() => setLoginOpen(true)}
           className="w-32 h-10 border-2 border-white rounded-xl font-semibold hover:bg-white hover:text-[#9d174d] transition-all duration-200"
         >
           Login
         </button>
       </div>
 
       {/* Login Slide Panel */}
       <Login
         isOpen={loginOpen}
         onClose={() => setLoginOpen(false)}
       />
     </>
   )
 }
 
 export default Navbar
 