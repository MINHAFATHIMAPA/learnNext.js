const blogData = [

  {
    slug: "what-is-nextjs",
    title: "What is Next.js?",
    keywords: ["nextjs", "what is nextjs", "next"],
    content:
      "Next.js is a React framework developed by Vercel. It helps developers build fast, scalable, SEO-friendly web applications using features like routing, server-side rendering, static generation, API routes, middleware, layouts, and image optimization. It simplifies full-stack web development by combining frontend and backend capabilities in one framework.",
    video: "https://www.youtube.com/embed/ZVnjOPwW4ZA"
  },

  {
    slug: "project-setup",
    title: "Project Setup in Next.js",
    keywords: ["setup", "create project", "installation"],
    content:
      "A Next.js project can be created using the command npx create-next-app@latest. During setup, developers can choose TypeScript, Tailwind CSS, App Router, ESLint, and src directory options. After installation, npm run dev starts the development server.",
    video: "https://www.youtube.com/embed/1WmNXEVia8I"
  },

  {
    slug: "folder-structure",
    title: "Folder Structure",
    keywords: ["folder structure", "app folder"],
    content:
      "The app folder in Next.js manages routing and layouts. Important folders include app, public, components, styles, and api. Organizing folders properly improves scalability and maintainability of large projects.",
    
  },

  {
    slug: "routing",
    title: "Routing in Next.js",
    keywords: ["routing", "routes", "navigation","route"],
    content:
      "Next.js uses file-based routing. Every folder inside the app directory automatically becomes a route. Developers do not need React Router because routing is built into the framework.",
    video: "https://www.youtube.com/embed/1WmNXEVia8I"
  },

  {
    slug: "dynamic-routes",
    title: "Dynamic Routes",
    keywords: ["dynamic routes", "slug"],
    content:
      "Dynamic routes are used when pages depend on changing data. Folders like [slug] allow dynamic URL parameters. This is commonly used in blogs, product pages, and user profiles.",
    
  },

  {
    slug: "navigation",
    title: "Navigation using Link",
    keywords: ["link", "navigation"],
    content:
      "The Link component from next/link enables client-side navigation in Next.js. It improves performance because pages load without full refreshes.",
    video: "https://www.youtube.com/embed/w2h54xz6Ndw"
  },

  {
    slug: "layouts",
    title: "Layouts in Next.js",
    keywords: ["layout", "layouts"],
    content:
      "Layouts allow developers to reuse UI across multiple pages. Shared elements like navbar, footer, and sidebar can remain consistent throughout the application.",
    
  },

  {
    slug: "server-components",
    title: "Server Components",
    keywords: ["server components"],
    content:
      "Server Components run on the server and reduce JavaScript sent to the browser. They improve performance and SEO by rendering content before it reaches the client.",
   
  },

  {
    slug: "client-components",
    title: "Client Components",
    keywords: ["client components", "use client"],
    content:
      "Client Components allow interactivity using hooks like useState and useEffect. They require the 'use client' directive at the top of the file.",
    
  },

  {
    slug: "ssr",
    title: "Server Side Rendering",
    keywords: ["ssr", "server side rendering"],
    content:
      "SSR renders HTML on the server before sending it to the browser. This improves SEO and allows users to see content faster.",
    
  },

  {
    slug: "csr",
    title: "Client Side Rendering",
    keywords: ["csr", "client side rendering"],
    content:
      "CSR renders pages in the browser using JavaScript. Data is fetched after the page loads, making applications highly interactive.",
    
  },

  {
    slug: "ssg",
    title: "Static Site Generation",
    keywords: ["ssg", "static generation"],
    content:
      "Static Site Generation pre-builds pages during build time. This creates very fast websites and reduces server load.",
  },

  {
    slug: "isr",
    title: "Incremental Static Regeneration",
    keywords: ["isr"],
    content:
      "ISR updates static pages after deployment. Developers can refresh content without rebuilding the entire project.",
    
  },

  {
    slug: "api-routes",
    title: "API Routes",
    keywords: ["api", "api routes", "backend"],
    content:
      "API Routes allow developers to create backend endpoints inside Next.js projects. These endpoints can connect to databases, APIs, and authentication systems.",
    
  },

  {
    slug: "middleware",
    title: "Middleware",
    keywords: ["middleware"],
    content:
      "Middleware runs before requests are completed. It is commonly used for authentication, redirects, request logging, and route protection.",
    
  },

  {
    slug: "image-optimization",
    title: "Image Optimization",
    keywords: ["image", "image optimization", "next image"],
    content:
      "The next/image component automatically optimizes images for responsiveness and performance. It supports lazy loading and resizing.",
  },

  {
    slug: "fonts",
    title: "Fonts in Next.js",
    keywords: ["fonts", "google fonts"],
    content:
      "Next.js provides built-in font optimization using next/font. Developers can easily import Google Fonts without affecting performance.",
  },

  {
    slug: "metadata",
    title: "Metadata and SEO",
    keywords: ["seo", "metadata"],
    content:
      "Metadata improves search engine optimization by defining titles, descriptions, and keywords. Next.js provides built-in metadata support.",
    
  },

  {
    slug: "tailwind-nextjs",
    title: "Tailwind CSS in Next.js",
    keywords: ["tailwind", "tailwind css"],
    content:
      "Tailwind CSS is a utility-first framework used to build responsive modern UIs quickly. It integrates smoothly with Next.js.",
    video: "https://www.youtube.com/embed/ft30zcMlFao"
  },

  {
    slug: "fetching-data",
    title: "Data Fetching",
    keywords: ["fetch", "data fetching"],
    content:
      "Next.js supports multiple data fetching methods including fetch, async server components, SSR, and SSG.",
    
  },

  {
    slug: "deployment",
    title: "Deployment",
    keywords: ["deploy", "deployment", "vercel"],
    content:
      "Next.js applications are commonly deployed on Vercel. Deployment is fast and provides automatic optimizations.",
    video: "https://www.youtube.com/embed/ZVnjOPwW4ZA"
  },

  {
    slug: "authentication",
    title: "Authentication",
    keywords: ["authentication", "login", "auth"],
    content:
      "Authentication systems protect user data and manage access. Next.js applications often use NextAuth.js or JWT authentication.",
    
  },

  {
    slug: "state-management",
    title: "State Management",
    keywords: ["state", "redux", "zustand"],
    content:
      "State management handles application data across components. Popular options include Context API, Redux, and Zustand.",
    
  },

  {
    slug: "environment-variables",
    title: "Environment Variables",
    keywords: ["env", "environment variables"],
    content:
      "Environment variables store sensitive information like API keys securely. Next.js uses .env.local files for this purpose.",
   
  },

  {
    slug: "dark-mode",
    title: "Dark Mode",
    keywords: ["dark mode", "theme"],
    content:
      "Dark mode improves user experience in low-light environments. Tailwind CSS makes implementing dark themes easy in Next.js.",
    
  }

];

export default blogData;