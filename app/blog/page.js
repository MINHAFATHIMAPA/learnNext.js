"use client";

import { useState } from "react";
import Link from "next/link";

import Navbar from "../components/Navbar";
import ChatWidget from "../components/ChatWidget";

import blogData from "../data/blogData";

export default function Blog() {

  // 🔍 SEARCH STATE
  const [search, setSearch] = useState("");

  // 🔥 SMART FILTER
  const filteredBlogs = blogData.filter((post) => {

    const searchableText = `
      ${post.title}
      ${post.content}
      ${post.keywords.join(" ")}
    `.toLowerCase();

    return searchableText.includes(
      search.toLowerCase()
    );
  });

  return (
    <>
      <div className="bg-[#f4a63b] min-h-screen flex justify-center p-8">

        <div className="bg-[#f5f6fa] rounded-[30px] w-full max-w-6xl px-12 py-10 shadow-2xl">

          {/* NAVBAR */}
          <Navbar />

          {/* HERO */}
          <div className="mt-12">

            <h1 className="text-5xl font-bold text-[#2f2f4f] leading-tight">
              Next.js Learning Hub 📚
            </h1>

            <p className="text-gray-500 mt-5 text-lg max-w-3xl">
              Learn Next.js with interactive tutorials,
              routing concepts, rendering methods,
              middleware, API routes, and AI-powered support.
            </p>

          </div>

          {/* 🔍 SEARCH */}
          <div className="mt-10">

            <input
              type="text"
              placeholder="Search topics like SSR, Routing, Middleware..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="w-full px-6 py-4 rounded-2xl bg-white border border-gray-200 outline-none text-lg shadow-sm"
            />

          </div>

          {/* 📚 BLOG GRID */}
          <div className="grid md:grid-cols-2 gap-6 mt-10">

            {filteredBlogs.length > 0 ? (

              filteredBlogs.map((post, i) => (

                <Link
                  key={i}
                  href={`/blog/${post.slug}`}
                >

                  <div className="bg-white p-6 rounded-2xl shadow hover:scale-[1.02] hover:shadow-lg transition cursor-pointer h-full">

                    <h2 className="text-2xl font-semibold text-[#2f2f4f]">
                      {post.title}
                    </h2>

                    <p className="text-gray-600 mt-4 leading-7 line-clamp-4">
                      {post.content}
                    </p>

                    {/* KEYWORDS */}
                    <div className="flex flex-wrap gap-2 mt-5">

                      {post.keywords.map((keyword, index) => (

                        <span
                          key={index}
                          className="bg-[#f4a63b]/20 text-[#2f2f4f] text-xs px-3 py-1 rounded-full"
                        >
                          {keyword}
                        </span>

                      ))}

                    </div>

                  </div>

                </Link>

              ))

            ) : (

              <div className="text-red-500 text-xl mt-4">
                No topics found 😢
              </div>

            )}

          </div>

        </div>

      </div>

      <ChatWidget />
    </>
  );
}