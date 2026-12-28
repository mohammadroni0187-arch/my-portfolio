export type SourceLink = { label: string; href: string };

export type Project = {
  number: string;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  technologies: readonly string[];
  demo: string;
  sources: SourceLink[];
  color: string;
  image?: string;
  imageAlt?: string;
};

export const projectsHeading = {
  eyebrow: "My Projects",
  title: "Some things I've built",
  description:
    "A selection of my projects where I apply my skills, learn new technologies and solve practical problems.",
};

export const featuredProjects: Project[] = [
  {
    number: "01",
    title: "PixelMart",
    category: "Multi-Vendor Digital Product Marketplace",
    description:
      "Digital product marketplace. Sellers list digital products; buyers purchase them in one place.",
    highlights: [
      "Multi-vendor marketplace with Buyer, Seller and Admin dashboards",
      "Seller application and approval, plus product management",
      "Stripe payments and Gemini AI recommendations",
    ],
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "Stripe",
      "Cloudinary",
    ],
    demo: "https://pixelmart-client-iota.vercel.app/",
    sources: [
      { label: "Frontend Code", href: "https://github.com/mohammadroni0187-arch/pixelmart-client" },
      { label: "Backend Code", href: "https://github.com/mohammadroni0187-arch/pixelmart-server" },
    ],
    color: "#7b5cff",
    image: "/projects/pixelmart.png",
    imageAlt:
      "PixelMart homepage showing the digital product marketplace hero, search bar and featured products",
  },
  {
    number: "02",
    title: "MentorLagbe",
    category: "Online Tuition & Tutor Finding Platform",
    description:
      "MentorLagbe is a full-stack tuition management platform designed to connect students with tutors, simplify tuition discovery, and manage tuition applications. It includes role-based dashboards for students, tutors, and administrators.",
    highlights: [
      "Student, tutor and admin dashboards",
      "Search, filtering and pagination",
      "Admin approval and Stripe payments",
    ],
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "JWT",
      "Stripe",
    ],
    demo: "https://mentorlagbe-client-one.vercel.app",
    sources: [
      { label: "GitHub Code", href: "https://github.com/mohammadroni0187-arch/mentorlagbe-client" },
    ],
    color: "#1598ff",
    image: "/projects/mentorlagbe.png",
    imageAlt:
      "MentorLagbe homepage showing the tutor search bar and an approved HSC Physics tuition listing",
  },
  {
    number: "03",
    title: "Bazar-Dor",
    category: "Market Price Tracker",
    description:
      "Market price tracker. Helps people explore and monitor product prices through a clean, responsive experience.",
    highlights: [
      "Market price browsing",
      "Responsive interface",
      "Authentication with MongoDB data",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "MongoDB", "Better Auth"],
    demo: "https://bazer-dor-web-site.vercel.app",
    sources: [
      { label: "GitHub Code", href: "https://github.com/mohammadroni0187-arch/bazer-dor-web-site" },
    ],
    color: "#17b978",
    image: "/projects/bazar-dor.png",
    imageAlt:
      "Bazar-Dor homepage showing daily market prices, category navigation and price trend cards",
  },
];

export const moreProjects: Project[] = [
  {
    number: "04",
    title: "BookNook",
    category: "Online Library Management Application",
    description:
      "BookNook is an online library management application focused on organizing books and managing borrowing activities. The project uses a modern frontend with a separate backend API and MongoDB database.",
    highlights: [],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "MongoDB",
      "Better Auth",
      "Node.js",
      "Express.js",
      "JWT",
    ],
    demo: "https://online-library-qtj5.vercel.app",
    sources: [
      { label: "GitHub Code", href: "https://github.com/mohammadroni0187-arch/online-library" },
    ],
    color: "#1598ff",
  },
  {
    number: "05",
    title: "Fit Log",
    category: "Workout Tracking Web Application",
    description:
      "A modern workout library with dynamic routing, API integration and a personal plan that lets users save up to five workouts — complete with responsive UI and toast notifications.",
    highlights: [],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "REST API", "React Toastify"],
    demo: "https://fit-log-app-teal.vercel.app",
    sources: [
      { label: "GitHub Code", href: "https://github.com/mohammadroni0187-arch/fit-log-app" },
    ],
    color: "#17b978",
  },
  {
    number: "06",
    title: "Dev Stack",
    category: "Responsive Frontend Website",
    description:
      "Created a personal website to showcase web development work and projects, with a focus on clean layout and user-friendly design.",
    highlights: [],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "React Toastify", "Responsive Design"],
    demo: "https://dev-stack-roni.netlify.app/",
    sources: [
      { label: "GitHub Code", href: "https://github.com/mohammadroni0187-arch/Fast-Project" },
    ],
    color: "#7b5cff",
  },
  {
    number: "07",
    title: "DevConf",
    category: "Responsive Frontend Website",
    description:
      "A conference website featuring a navigation menu, speaker section and event-focused layout, built as an HTML and CSS project.",
    highlights: [],
    technologies: ["HTML5", "CSS3", "Responsive Design"],
    demo: "https://mohammadroni0187-arch.github.io/Assignment/",
    sources: [
      { label: "GitHub Code", href: "https://github.com/mohammadroni0187-arch/Assignment" },
    ],
    color: "#1598ff",
  },
];

export const MAX_VISIBLE_TECH = 6;
