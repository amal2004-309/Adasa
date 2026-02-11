import React from 'react'
import { FaBook, FaPenNib } from 'react-icons/fa'
import { MdGroups, MdMenuBook } from 'react-icons/md'

export default function About() {
    return (
        <div className='justify-center items-center flex-col text-center py-10'>
            <h1 className='text-6xl font-bold py-7'>مهمتنا هي <span className='text-amber-600'>الإعلام والإلهام</span></h1>
            <p className='text-white/50 text-2xl'>مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية <br/>لتطوير مهاراتكم. نحن شغوفون بمشاركة المعرفة ومساعدة المصورين على تنمية مهاراتهم<br /> من خلال محتوى عالي الجودة</p>

            <div className='grid grid-cols-4 gap-3 py-10'>
                <div className='border border-white/15 p-10 rounded-xl flex flex-col items-center text-center'>
                    <h2 className='text-amber-700 text-4xl'><MdGroups/></h2>
                    <h2 className='text-3xl py-2 font-bold text-amber-600'>+2مليون</h2>
                    <h3 className='text-white/50'>قارئ شهرياً</h3>
                </div>
                <div className='border border-white/15 p-10 rounded-xl flex flex-col items-center text-center'>
                    <h2 className='text-amber-700 text-4xl'><FaBook /></h2>
                    <h2 className='text-3xl py-2 font-bold text-amber-600'>+500</h2>
                    <h3 className='text-white/50'>مقالة منشورة</h3>
                </div>
                <div className='border border-white/15 p-10 rounded-xl flex flex-col items-center text-center'>
                    <h2 className='text-amber-700 text-4xl'><FaPenNib /></h2>
                    <h2 className='text-3xl py-2 font-bold text-amber-600'>+50</h2>
                    <h3 className='text-white/50'>كاتب خبير</h3>
                </div>
                <div className='border border-white/15 p-10 rounded-xl flex flex-col items-center text-center'>
                    <h2 className='text-amber-700 text-4xl'><MdMenuBook /></h2>
                    <h2 className='text-3xl py-2 font-bold text-amber-600'>+15</h2>
                    <h3 className='text-white/50'>تصنيف</h3>
                </div>
            </div>
        </div>
    )
}
