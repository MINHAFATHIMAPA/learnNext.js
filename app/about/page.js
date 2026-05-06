import Navbar from "../components/Navbar";
import ChatWidget from "../components/ChatWidget";

export default function About() {
  return (
    <>
      <div className="bg-[#f4a63b] min-h-screen flex justify-center p-8">

        <div className="bg-white rounded-3xl w-full max-w-5xl px-10 py-10 shadow-2xl">

          <Navbar />

          <h1 className="text-3xl font-semibold mt-10">About 👤</h1>

          <p className="mt-4 text-gray-600 leading-relaxed">
            This platform is created to simplify learning Next.js with clear explanations,
            examples, and an interactive FAQ assistant.
          </p>

        </div>
      </div>

      <ChatWidget />
    </>
  );
}