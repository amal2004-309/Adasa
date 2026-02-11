import React, { useState } from "react";
import data from "../../../posts.json";
import CategItem from "../../Components/CategItem/CategItem";
import { LuLayoutGrid } from "react-icons/lu";
import { BsList } from "react-icons/bs";
import Pagination from "../../Components/Pagination/Pagination";
import { Link } from "react-router";

export default function Blogs() {
    const { categories, posts } = data;
    const [display, setDisplay] = useState("grid");
    const [currentCategory, setCurrentCategory] = useState('جميع المقالات')
    const allCategry = [...categories.map((item) => item.name), "جميع المقالات"];
    const [search , setSearch] = useState('');
    const [currentPage, setPage] = useState(1);
    console.log(currentPage)

    function handleCateg(value) {
        setCurrentCategory(value)
    }

    function handlePage(value) {
        setPage(value)
    }

    
    const filtretion = posts.filter((item)=>{
        return currentCategory == item.category || currentCategory == 'جميع المقالات'
    }).filter((item)=>{
        return item.title.includes(search);
    })
    
    const numberOfPages = Math.ceil(filtretion.length/6);
    //filtretion ==> list
    
    const lastIndex = currentPage * 6;
    const firstIndex = lastIndex - 6;
    const finalPosts = filtretion.slice(firstIndex,lastIndex);  // ==> Array

return (
    <section>
        
        <div className='justify-center items-center flex-col text-center py-10'>
            <h1 className='text-6xl font-bold py-7'>استكشف <span className='text-amber-600'>مقالاتنا</span></h1>
            <p className='text-white/50 text-2xl'>اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث</p>
        </div>

        <div className="my-10">
            <div className="flex justify-between items-center">
            <input
                value={search}
                onChange={(e)=>setSearch(e.target.value)}
                type="text"
                className="border border-white/20 px-10 py-3 rounded-2xl"
                placeholder="ابحث فى المقالات  ......."
            />
            <ul className="flex gap-7 cursor-pointer">
                {allCategry.map((item) => (
                <CategItem currentCategory={currentCategory} handleCateg={handleCateg} key={item} item={item} />
                ))}
            </ul>
            </div>
        </div>

        <div className="p-5 flex justify-between items-center">
            <span>عرض {posts.length} مقالات</span>

            <div className="flex gap-3 items-center border border-white/15 px-3 py-1 rounded-2xl">
            <div
                onClick={() => setDisplay("grid")}
                className={`cursor-pointer p-2 rounded-xl transition
                    ${display === "grid" ? "bg-amber-500 text-white" : "bg-transparent hover:bg-amber-400/50"}`}
            >
                <LuLayoutGrid size={18} />
            </div>
            <div
                onClick={() => setDisplay("list")}
                className={`cursor-pointer p-2 rounded-xl transition
                    ${display === "list" ? "bg-amber-500 text-white" : "bg-transparent hover:bg-amber-400/50"}`}
            >
                <BsList size={20} />
            </div>
            </div>
        </div>

        <div className="py-6">
            <div className="grid gap-7 grid-cols-3">
                {finalPosts.map((item)=><>
                    <div className={`${display === "grid" ? "col-span-1 flex-col bg-amber-600" : "col-span-3 bg-amber-600 flex items-start"}`}>
                        <Link to={`/blogs/${item.id}`}>
                            <img src={item.image} className={`${display=='grid'?'w-full':'w-80'}`} alt="image" />
                            <div className="p-4">
                                <h3>{item.title}</h3>
                            </div>
                        </Link>
                    </div>
                </>)}
            </div>
        </div>


        <div>
            <Pagination currentPage={currentPage} handlePage={handlePage} numberOfPages={numberOfPages}/>
        </div>
    </section>
    );
}
