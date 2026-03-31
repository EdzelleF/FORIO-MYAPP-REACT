import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
import Testimonials from "./components/Testimonials";
import Events from "./components/Events";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const services = [
  {
    title: "Web Development",
    description:
      "Custom websites built with modern frameworks like React and modern frontend tools for strong performance and user experience.",
    cta: "View Packages →",
    image: "/images/card-icon-web-development.webp",
  },
  {
    title: "UI/UX Design",
    description:
      "Clean and conversion-focused interfaces designed to improve usability, clarity, and customer interaction.",
    cta: "See Portfolio →",
    image: "/images/card-icon-ui-ux-design.webp",
  },
  {
    title: "SEO Optimization",
    description:
      "Improve visibility and search performance with well-structured content, metadata, and technical optimization.",
    cta: "Get Audit →",
    image: "/images/card-icon-seo-optimization.webp",
  },
];

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Marketing Director, TechCorp",
    quote:
      "The team delivered our project ahead of schedule with exceptional quality. Our online sales increased significantly within just a few months.",
    image: "/images/testimonials-1.webp",
  },
  {
    name: "Michael Chen",
    role: "CEO, StartupHub",
    quote:
      "From design to deployment, their attention to detail was impressive. They became a valuable partner in our digital growth.",
    image: "/images/testimonials-2.webp",
  },
  {
    name: "Emma Rodriguez",
    role: "CMO, GrowthSolutions",
    quote:
      "Their SEO strategy helped improve our traffic and lead quality. The results were clear and measurable.",
    image: "/images/testimonials-3.webp",
  },
];

const eventData = {
  upcoming: [
    {
      title: "Digital Transformation Webinar – March 15, 2026",
      description:
        "Learn the latest strategies in digital transformation for businesses of all sizes.",
    },
    {
      title: "UI/UX Workshop – April 10, 2026",
      description: "Hands-on training for building user-friendly interfaces.",
    },
    {
      title: "SEO Strategy Bootcamp – May 5, 2026",
      description:
        "Practical strategies for improving online visibility and organic reach.",
    },
  ],
  past: [
    {
      title: "StartupHub Launch Event – January 2026",
      description:
        "A showcase of successful client projects, process highlights, and digital product demos.",
    },
    {
      title: "TechCorp Annual Meetup – February 2026",
      description:
        "A session focused on business growth, design systems, and web strategy.",
    },
    {
      title: "SEO Optimization Seminar – December 2025",
      description:
        "An educational seminar on improving rankings and overall site health.",
    },
  ],
  features: [
    {
      title: "AI-Powered Analytics Webinar – March 2026",
      description:
        "A featured session on using AI tools to improve decision-making and reporting.",
    },
    {
      title: "Client Success Spotlight – January 2026",
      description:
        "A featured presentation of business growth through design and optimization.",
    },
  ],
};

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState("upcoming");
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    const shouldUseDark =
      storedTheme === "dark" ||
      (!storedTheme &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);

    setDarkMode(shouldUseDark);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const currentTestimonial = useMemo(() => {
    return testimonials[activeSlide];
  }, [activeSlide]);

  return (
    <div className="bg-white text-black/80 dark:bg-gray-900 dark:text-white/80">
      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      <main>
        <Hero />
        <Services services={services} />
        <About />
        <Testimonials
          testimonials={testimonials}
          currentTestimonial={currentTestimonial}
          activeSlide={activeSlide}
          setActiveSlide={setActiveSlide}
        />
        <Events
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          eventData={eventData}
        />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;