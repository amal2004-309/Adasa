import React from 'react'

export default function CategItem({item, handleCateg, currentCategory}) {
    return (
        <li onClick={()=>handleCateg(item)} className={`${currentCategory == item? "bg-amber-600 cursor-pointer rounded-2xl":""}`}>{item}</li>
    )
}
