"use client";

import React from 'react'
import Image from 'next/image'
import { useParams } from 'next/navigation';
import { useState, useEffect } from "react";

function Page() {
    const [posts, setPosts] = useState([]);
    const params = useParams();

    useEffect(()=>{
        console.log(params.id);
        fetch(process.env.NEXT_PUBLIC_API_URL + 'api/posts/' + params.id)
        .then(res => res.json())
        .then(res => setPosts(res))
    },[params.id])

  return (
    <>
    {posts.map((post) => (
    <div key={post._id}>
        <h1 className='text-3xl font-bold pt-7'>{post.title}</h1>
        <p>published on jan 1, 2025</p>
        <Image src={post.image} alt="Blog Post Image" width={400} height={250} className='pt-10 pb-8'/>
        <p>{post.description}</p>
    </div>
    ))}

    </>
  )
}

export default Page
