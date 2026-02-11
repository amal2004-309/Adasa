import React from 'react'
import data from "../../../posts.json";
import { useParams } from 'react-router';

export default function BlogsDetails() {


    const {posts} = data;
    const {id} = useParams();
    const myPost = posts.find((item) => item.id == id)
    const {title, excerpt , image} = myPost;

    return (
        <div className='flex items-center justify-center' >
            <div className='py-10'>
                <img src={image} alt={title} />
                <h2>{title}</h2>
                <p>{excerpt}</p>
            </div>
        </div>
    )
}
