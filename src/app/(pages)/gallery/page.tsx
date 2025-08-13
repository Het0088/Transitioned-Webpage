"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FiSearch, FiX } from "react-icons/fi";

// Animation variants
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.05,
      duration: 0.5,
      ease: "easeOut"
    }
  })
};

// Project categories
const categories = [
  "All",
  "E-commerce",
  "Corporate",
  "Portfolio",
  "Blog",
  "Landing Page"
];

// Project items - in a real scenario, this would come from a CMS or API
const projectItems = [
  {
    id: 1,
    title: "TechStore E-commerce",
    category: "E-commerce",
    image: "/placeholder-image.jpg", // Replace with actual image
    description: "A modern e-commerce platform for tech gadgets with smooth animations and intuitive UI.",
    link: "#"
  },
  {
    id: 2,
    title: "CorporateX Website",
    category: "Corporate",
    image: "/placeholder-image.jpg",
    description: "Professional corporate website with sleek design and interactive elements.",
    link: "#"
  },
  {
    id: 3,
    title: "ArtistPortfolio",
    category: "Portfolio",
    image: "/placeholder-image.jpg",
    description: "Creative portfolio showcasing an artist's work with impressive visual effects.",
    link: "#"
  },
  {
    id: 4,
    title: "TravelBlog",
    category: "Blog",
    image: "/placeholder-image.jpg",
    description: "An immersive travel blog with parallax scrolling and stunning photography.",
    link: "#"
  },
  {
    id: 5,
    title: "AppLaunch Landing",
    category: "Landing Page",
    image: "/placeholder-image.jpg",
    description: "High-converting landing page for a mobile app with engaging animations.",
    link: "#"
  },
  {
    id: 6,
    title: "FashionStore",
    category: "E-commerce",
    image: "/placeholder-image.jpg",
    description: "Elegant fashion store with advanced filtering and smooth transitions.",
    link: "#"
  },
  {
    id: 7,
    title: "FinTech Solutions",
    category: "Corporate",
    image: "/placeholder-image.jpg",
    description: "Financial technology company website with data visualizations and modern UI.",
    link: "#"
  },
  {
    id: 8,
    title: "PhotographyPortfolio",
    category: "Portfolio",
    image: "/placeholder-image.jpg",
    description: "Stunning photography portfolio with gallery lightbox and custom transitions.",
    link: "#"
  },
  {
    id: 9,
    title: "FoodieJournal",
    category: "Blog",
    image: "/placeholder-image.jpg",
    description: "Food blog with recipe filtering and animated cooking instructions.",
    link: "#"
  },
  {
    id: 10,
    title: "SaaS Product Landing",
    category: "Landing Page",
    image: "/placeholder-image.jpg",
    description: "Feature-rich landing page for a SaaS product with interactive demos.",
    link: "#"
  },
  {
    id: 11,
    title: "BookStore",
    category: "E-commerce",
    image: "/placeholder-image.jpg",
    description: "Online bookstore with reading recommendations and smooth page transitions.",
    link: "#"
  },
  {
    id: 12,
    title: "AgencyWebsite",
    category: "Corporate",
    image: "/placeholder-image.jpg",
    description: "Creative agency website with case studies and team showcases.",
    link: "#"
  }
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState<null | typeof projectItems[0]>(null);

  // Filter projects based on active category and search query
  const filteredProjects = projectItems.filter((project) => {
    const matchesCategory = activeCategory === "All" || project.category === activeCategory;
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          project.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-24 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Our <span className="text-gradient">Gallery</span>
            </h1>
            <p className="text-foreground/70 text-lg md:text-xl mb-8">
              Explore our portfolio of stunning, animated websites that showcase 
              our creativity, technical expertise, and attention to detail.
            </p>
          </motion.div>
        </div>

        {/* Search & Filter */}
        <div className="container mx-auto px-4 mt-8">
          <div className="max-w-3xl mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Search projects..."
                className="w-full px-4 py-3 pl-12 rounded-lg bg-input/30 border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder:text-foreground/50"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <FiSearch className="absolute left-4 top-3.5 text-foreground/50" size={20} />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-3.5 text-foreground/50 hover:text-foreground transition-colors"
                >
                  <FiX size={20} />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
      
      {/* Categories Filter */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            {categories.map((category, i) => (
              <motion.button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-card hover:bg-primary/10 text-foreground/70"
                }`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.3 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>
      
      {/* Gallery Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <AnimatePresence>
                {filteredProjects.map((project, i) => (
                  <motion.div
                    key={project.id}
                    layoutId={`project-${project.id}`}
                    custom={i}
                    variants={fadeIn}
                    initial="hidden"
                    animate="visible"
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="bg-card rounded-xl overflow-hidden shadow-lg border border-border/50 hover:border-primary/50 transition-all group"
                    onClick={() => setSelectedProject(project)}
                  >
                    <div className="relative h-60 overflow-hidden">
                      {/* Placeholder for actual image */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-secondary/30 z-10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      <div className="w-full h-full bg-gray-300 flex items-center justify-center">
                        <p className="text-gray-500">Project Image</p>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="text-xl font-bold">{project.title}</h3>
                        <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full">
                          {project.category}
                        </span>
                      </div>
                      <p className="text-foreground/70 text-sm line-clamp-2 mb-4">
                        {project.description}
                      </p>
                      <button
                        className="text-primary font-medium hover:underline flex items-center gap-1 text-sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          window.open(project.link, "_blank");
                        }}
                      >
                        View Project <span className="text-xs">→</span>
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <h3 className="text-2xl font-bold mb-2">No projects found</h3>
              <p className="text-foreground/70">
                Try adjusting your search or filter criteria.
              </p>
              <button
                onClick={() => {
                  setActiveCategory("All");
                  setSearchQuery("");
                }}
                className="mt-4 px-5 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium"
              >
                Reset Filters
              </button>
            </motion.div>
          )}
        </div>
      </section>
      
      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              layoutId={`project-${selectedProject.id}`}
              onClick={(e) => e.stopPropagation()}
              className="bg-card rounded-xl overflow-hidden shadow-xl border border-border/50 max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="relative h-80 overflow-hidden">
                <div className="w-full h-full bg-gray-300 flex items-center justify-center">
                  <p className="text-gray-500">Project Image (Full Size)</p>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 bg-background/50 backdrop-blur-sm text-foreground p-2 rounded-full"
                >
                  <FiX size={20} />
                </button>
              </div>
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-2xl font-bold">{selectedProject.title}</h2>
                  <span className="text-sm px-3 py-1 bg-primary/10 text-primary rounded-full">
                    {selectedProject.category}
                  </span>
                </div>
                <p className="text-foreground/70 mb-6">
                  {selectedProject.description}
                </p>
                <div className="flex flex-wrap gap-4 mb-6">
                  <div className="flex-1 min-w-[200px]">
                    <h4 className="text-sm font-bold mb-2">Technologies Used</h4>
                    <ul className="text-foreground/70 text-sm space-y-1">
                      <li>React.js</li>
                      <li>Next.js</li>
                      <li>Framer Motion</li>
                      <li>Tailwind CSS</li>
                      <li>Responsive Design</li>
                    </ul>
                  </div>
                  <div className="flex-1 min-w-[200px]">
                    <h4 className="text-sm font-bold mb-2">Project Details</h4>
                    <ul className="text-foreground/70 text-sm space-y-1">
                      <li><span className="text-foreground/90">Client:</span> {selectedProject.category} Client</li>
                      <li><span className="text-foreground/90">Date:</span> 2023</li>
                      <li><span className="text-foreground/90">Duration:</span> 6 weeks</li>
                    </ul>
                  </div>
                </div>
                <a
                  href={selectedProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-6 py-3 rounded-lg transition-colors"
                >
                  Visit Live Website <span className="text-xs">↗</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
} 