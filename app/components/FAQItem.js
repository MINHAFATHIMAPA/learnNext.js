"use client";
import { useState } from "react";

export default function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-gray-300 py-5">

      <div
        className="flex justify-between items-center cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        <p className="text-[#2f2f4f] text-[15px] font-medium">
          {question}
        </p>

        <span className="text-lg text-gray-500">
          {open ? "−" : "+"}
        </span>
      </div>

      {open && (
        <p className="text-gray-500 text-sm mt-3 leading-relaxed">
          {answer}
        </p>
      )}
    </div>
  );
}