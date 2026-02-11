import React from "react";
import { FaArrowLeft } from "react-icons/fa";
import Blogs from "../Blogs/Blogs";
import { useNavigate } from "react-router";

export default function Home() {
    const navigate = useNavigate();

    return <div>
        <div className='justify-center items-center flex-col text-center py-10'>
            <h1 className='text-7xl font-bold py-7'> اكتشف <span className='text-amber-600'>فن</span><br /> التصوير الفوتوغرافي</h1>
            <p className='text-white/50 text-2xl'>انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في  <br />   التصوير.</p>
        </div>

        <div className="flex justify-center items-center gap-3">
            <button onClick={()=>navigate('/blogs')}  className="py-3 px-7 rounded-2xl active cursor-pointer">استكشف المقالات</button>
            <button onClick={()=>navigate('/about')} className="py-3 px-7 rounded-2xl bg-transparent border border-white/25 cursor-pointer">اعرف المزيد</button>
        </div>
    </div>;
}
