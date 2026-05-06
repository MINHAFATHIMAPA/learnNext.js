

"use client";

import { usePathname } from "next/navigation";
import Navbar from "../../components/Navbar";
import ChatWidget from "../../components/ChatWidget";
import blogData from "../../data/blogData";

export default function BlogDetail() {

  const pathname = usePathname();

  // GET SLUG FROM URL
  const slug = pathname.split("/").pop();

  // FIND BLOG
  const post = blogData.find(
    (item) => item.slug === slug
  );

  return (
    <>
      <div className="bg-[#f4a63b] min-h-dvh flex justify-center p-8">

        <div className="bg-[#f5f6fa] rounded-[30px] w-full max-w-5xl px-12 py-10 shadow-2xl">

          <Navbar />

          {post ? (

            <div className="mt-10">

              <h1 className="text-5xl font-bold text-[#2f2f4f]">
                {post.title}
              </h1>

              <p className="text-gray-600 mt-6 leading-8 text-lg">
                {post.content}
              </p>

              {/* VIDEO */}
              <iframe
                className="w-full h-[220px] sm:h-[320px] md:h-[450px] rounded-2xl mt-10"
                src={post.video}
                title={post.title}
                allowFullScreen
              ></iframe>

            </div>

          ) : (

            <div className="mt-10">

              <p className="text-red-500 text-3xl">
                Post not found
              </p>

              <p className="text-gray-500 mt-4">
                Slug received: {slug}
              </p>

            </div>

          )}

        </div>

      </div>

      <ChatWidget />
    </>
  );
}