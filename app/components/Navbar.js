import Link from "next/link";

export default function Navbar() {
  return (
    <div className="flex justify-between items-center">

      <h1 className="text-[#e46b2e] font-medium text-sm">
        NextLearn
      </h1>

      <div className="flex gap-8 text-sm text-gray-600">
        <Link href="/">HOME</Link>
        <Link href="/blog">BLOG</Link>
        <Link href="/about">ABOUT</Link>
      </div>

    </div>
  );
}