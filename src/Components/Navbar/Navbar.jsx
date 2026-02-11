import React from 'react'
import { Link, NavLink, useLocation } from 'react-router'

export default function Navbar() {
    const loc = useLocation()
    console.log(loc)
    return (
        <nav className='bg-black py-4 flex justify-center items-center gap-16 fixed w-full top-0 z-50 text-white/50 '>
            <div className='border border-white/15 px-7 py-5 rounded-4xl'>
                <NavLink className={`px-5 py-2 rounded-3xl ${loc.pathname == "/"?"active":''}`} to='home'>الرئيسية</NavLink>
                <NavLink className={'px-5 py-2 rounded-3xl'} to='blogs'>المدونة</NavLink>
                <NavLink className={'px-5 py-2 rounded-3xl'} to='about'>من نحن</NavLink>
            </div>
        </nav>
    )
}
