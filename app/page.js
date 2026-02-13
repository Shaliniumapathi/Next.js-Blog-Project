"use client";

import Link from "next/link";

import Image from "next/image";
import { useState, useEffect } from "react";

export default function About() {

  const [posts, setPosts] = useState([]);

  useEffect(() => {
    console.log(process.env.NEXT_PUBLIC_API_URL);
    fetch(process.env.NEXT_PUBLIC_API_URL+ "/posts")
      .then((res) => res.json())
      .then((data) => setPosts(data));
  }, []);

  return (
    <>
      <main className="container mx-auto px-4">
        <h1 className="font-bold text-5xl py-12">
          Welcome to my First Blog
        </h1>

        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>
      </main>

      <div className="flex flex-row gap-3 justify-end container py-6">
        <input
          type="text"
          placeholder="Search..."
          className="border-2 py-3 rounded-xl px-4"
        />
        <button className="bg-blue-400 text-white py-3 px-7 rounded-xl">
          Search
        </button>
      </div>

      {/* Grid outside map */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4">

        {posts.map((post) => (
          <Link href={`api/post/${post._id}`} key={post._id}>

            <div
            key={post._id}
            className="border border-gray-300 rounded-xl overflow-hidden shadow hover:shadow-lg transition-shadow duration-300"
          >
            <Image
              src={post.image}
              alt={post.title}
              width={400}
              height={250}
              className="w-full h-48 object-cover"
            />

            <div className="p-4">
              <h2 className="text-xl font-semibold mb-2">
                {post.title}
              </h2>

              <p className="text-gray-600 text-sm">
                {post.short_description}
              </p>
            </div> 
          </div>
          </Link>
          
        ))}

      </div>
    </>
  );
}
