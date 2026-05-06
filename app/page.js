import Navbar from "./components/Navbar";
import ChatWidget from "./components/ChatWidget";

export default function Home() {
  return (
    <>
      <div className="bg-[#f4a63b] min-h-screen flex justify-center p-8">

        <div className="bg-white rounded-3xl w-full max-w-5xl px-10 py-10 shadow-2xl">

          <Navbar />

          <div className="max-w-3xl mx-auto mt-10">

            <h1 className="text-4xl font-semibold text-[#2f2f4f]">
              Learn Next.js 🚀
            </h1>

            <p className="mt-4 text-gray-600">
              Next.js is a powerful React framework used to build fast and scalable web applications.
            </p>

            {/* VIDEO */}
            <div className="mt-6 rounded-xl overflow-hidden">
              <iframe
                width="100%"
                height="300"
                src="https://www.youtube.com/embed/1WmNXEVia8I"
                title="Next.js Tutorial"
                allowFullScreen
              ></iframe>
            </div>

            {/* POINTS */}
            <ul className="mt-6 space-y-2 text-gray-700">
              <li>✔ File-based routing</li>
              <li>✔ Server-side rendering</li>
              <li>✔ API routes</li>
              <li>✔ Fast performance</li>
            </ul>

          </div>
        </div>
      </div>

      <ChatWidget />
    </>
  );
}