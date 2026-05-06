import FAQItem from "./FAQItem";

export default function FAQSection() {
  const faqs = [
    {
      question: "What is Next.js?",
      answer:
        "Next.js is a React framework for building fast and scalable web applications with server-side rendering and routing."
    },
    {
      question: "What is App Router?",
      answer:
        "App Router is the modern routing system in Next.js that uses folders to define routes and layouts."
    },
    {
      question: "How to create a page in Next.js?",
      answer:
        "Create a folder inside the app directory and add a page.js file."
    },
    {
      question: "What is SSR in Next.js?",
      answer:
        "SSR means Server Side Rendering, where pages are rendered on the server before sending to the client."
    }
  ];

  return (
    <div className="mt-8">
      {faqs.map((faq, index) => (
        <FAQItem key={index} {...faq} />
      ))}
    </div>
  );
}