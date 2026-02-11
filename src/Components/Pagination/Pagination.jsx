import React from 'react'

export default function Pagination({numberOfPages,handlePage,currentPage}) {
    return (
        <>
            <ul className='flex gap-3 justify-center py-3'>
                {Array.from({length:numberOfPages},(_,i)=><li onClick={()=>handlePage(1+i)} className={`${currentPage == (1+i) ?"bg-amber-600 text-white" : "text-white/50"} border border-amber-200/30 rounded-xl px-4 py-2 cursor-pointer `}>{1+i}</li>)}
            </ul>
        </>
    )
}
