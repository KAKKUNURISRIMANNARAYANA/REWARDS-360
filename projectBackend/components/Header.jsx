import React from 'react'
import { NavLink } from 'react-router-dom'
export default function Header(){
 return (
 <header className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white sticky top-0 z-30 shadow">
 <div className="container-responsive py-3 flex items-center justify-between">
 <div className="flex items-center gap-3">
 <div className="w-8 h-8 flex items-center justify-center rounded-full bg-white/20">💰</div>
 <span className="text-xl font-semibold">Project360</span>
 </div>
 <nav className="flex items-center gap-2">
 {[ 
 {to:'/dashboard', label:'Dashboard'},
 {to:'/offers', label:'Offers'},
 {to:'/redemptions', label:'Redemptions'},
 {to:'/transactions', label:'Transactions'},
 {to:'/promotions', label:'Promotions'},
 ].map((item)=> (
 <NavLink key={item.label} to={item.to} className={({isActive})=>`px-3 py-2 rounded ${isActive? 'bg-white/20':'hover:bg-white/10'}`}>{item.label}</NavLink>
 ))}
 </nav>
 </div>
 </header>
 )
}
