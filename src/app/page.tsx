"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiArrowRight, FiCheck, FiUsers, FiAward, FiBox, FiTrendingUp } from "react-icons/fi";

// Animation variants
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: "easeOut"
    }
  })
};

export default function Home() {
  // Preloader animation
  useEffect(() => {
    const timer = setTimeout(() => {
      const preloader = document.getElementById("preloader");
      if (preloader) {
        preloader.classList.add("opacity-0");
        setTimeout(() => {
          preloader.style.display = "none";
        }, 500);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // Parallax effect for hero section
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, -100]);
  const y2 = useTransform(scrollY, [0, 500], [0, -50]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0.5]);

  return (
    <>
      {/* Preloader */}
      <div
        id="preloader"
        className="fixed inset-0 bg-background z-[100] flex items-center justify-center transition-opacity duration-500"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold text-gradient"
        >
          StunningWeb
        </motion.div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen pt-24 pb-20 overflow-hidden">
        {/* Background Elements */}
        <motion.div
          style={{ y: y1, opacity }}
          className="absolute inset-0 -z-10"
        >
          <div className="absolute top-20 left-[10%] w-72 h-72 bg-primary/20 rounded-full blur-[100px]" />
          <div className="absolute bottom-20 right-[15%] w-80 h-80 bg-secondary/20 rounded-full blur-[120px]" />
        </motion.div>

        <div className="container mx-auto px-4 pt-16 md:pt-24">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-6">
            {/* Hero Content */}
            <motion.div 
              className="flex-1 text-center lg:text-left space-y-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-gradient">Stunning, Animated</span> <br />
                Websites That <span className="relative">
                  Impress
                  <motion.span 
                    className="absolute bottom-1 left-0 w-full h-1 bg-primary"
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                  />
                </span>
              </h1>
              
              <p className="text-foreground/70 text-lg md:text-xl max-w-2xl mx-auto lg:mx-0">
                Create beautiful, responsive websites with smooth animations and modern design. 
                Stand out from the crowd with stunning visuals and exceptional user experience.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center lg:justify-start">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                >
                  <Link 
                    href="/contact" 
                    className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-6 py-3 rounded-lg transition-colors"
                  >
                    Get Started <FiArrowRight />
                  </Link>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7, duration: 0.5 }}
                >
                  <Link 
                    href="/gallery" 
                    className="inline-flex items-center gap-2 bg-transparent border border-border hover:border-primary text-foreground px-6 py-3 rounded-lg transition-colors"
                  >
                    View Portfolio
                  </Link>
                </motion.div>
              </div>
            </motion.div>
            
            {/* Hero Image */}
            <motion.div 
              className="flex-1 relative"
              style={{ y: y2 }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="w-full max-w-[500px] mx-auto aspect-[4/3] relative bg-gradient-to-br from-primary/80 to-secondary/80 rounded-2xl overflow-hidden glass-card p-2">
                <div className="w-full h-full bg-background/5 backdrop-blur-sm rounded-xl overflow-hidden">
                  <div className="w-full h-[20px] bg-background/10 flex items-center px-2 gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  </div>
                  <div className="p-4 grid grid-cols-4 gap-2 h-[calc(100%-20px)]">
                    <div className="col-span-1 bg-background/10 rounded-lg"></div>
                    <div className="col-span-3 bg-background/10 rounded-lg"></div>
                    <div className="col-span-4 bg-background/10 rounded-lg h-32"></div>
                    <div className="col-span-2 bg-background/10 rounded-lg"></div>
                    <div className="col-span-2 bg-background/10 rounded-lg"></div>
                    <div className="col-span-4 bg-background/10 rounded-lg"></div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Stunning Features & <span className="text-gradient">Animations</span>
            </h2>
            <p className="text-foreground/70 text-lg">
              Our websites come packed with modern features and smooth animations
              that will captivate your audience and elevate your brand.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {[
              {
                icon: <FiUsers className="text-primary text-2xl" />,
                title: "User-Centric Design",
                description: "Intuitive interfaces focused on user experience and engagement."
              },
              {
                icon: <FiAward className="text-primary text-2xl" />,
                title: "Stunning Animations",
                description: "Smooth, elegant animations that bring your website to life."
              },
              {
                icon: <FiBox className="text-primary text-2xl" />,
                title: "Responsive Layout",
                description: "Perfect viewing experience on all devices and screen sizes."
              },
              {
                icon: <FiTrendingUp className="text-primary text-2xl" />,
                title: "Performance Optimized",
                description: "Fast loading times and smooth interactions for better conversions."
              },
              {
                icon: <FiCheck className="text-primary text-2xl" />,
                title: "SEO Friendly",
                description: "Built with search engines in mind to improve your visibility."
              },
              {
                icon: <FiCheck className="text-primary text-2xl" />,
                title: "Modern Technologies",
                description: "Built with the latest web technologies for future-proof websites."
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-card p-6 rounded-xl shadow-lg border border-border/50 hover:border-primary/50 transition-colors"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-foreground/70">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-secondary/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "250+", label: "Projects Completed" },
              { value: "95%", label: "Client Satisfaction" },
              { value: "120+", label: "Happy Clients" },
              { value: "10+", label: "Years Experience" }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">
                  {stat.value}
                </div>
                <p className="text-foreground/70">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Testimonials */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What Our <span className="text-gradient">Clients Say</span>
            </h2>
            <p className="text-foreground/70 text-lg">
              Don't just take our word for it - hear what our clients have to say about our work.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {[
              {
                name: "Sarah Johnson",
                role: "CEO, TechStart",
                message: "StunningWeb transformed our online presence completely. The animations and responsive design have significantly increased our user engagement.",
                rating: 5
              },
              {
                name: "David Chen",
                role: "Marketing Director",
                message: "The team delivered beyond our expectations. Our website is not just beautiful, it's functional and has improved our conversion rates dramatically.",
                rating: 5
              },
              {
                name: "Emily Roberts",
                role: "Small Business Owner",
                message: "Working with StunningWeb was a delight. They understood our vision and created a website that perfectly represents our brand.",
                rating: 5
              }
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-card p-6 rounded-xl shadow-lg border border-border/50 relative"
              >
                <div className="absolute -top-4 -right-4 bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center">
                  "
                </div>
                <p className="text-foreground/80 mb-6">"{testimonial.message}"</p>
                <div className="flex items-center mt-4">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div className="ml-3">
                    <p className="font-medium">{testimonial.name}</p>
                    <p className="text-foreground/60 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Create Your Stunning Website?
            </h2>
            <p className="text-white/80 text-lg mb-8">
              Let's work together to bring your vision to life with animations and modern design.
            </p>
            <Link 
              href="/contact" 
              className="inline-flex items-center gap-2 bg-white text-primary hover:bg-white/90 font-medium px-8 py-3 rounded-lg transition-colors"
            >
              Get Started Today <FiArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>
      
      {/* Back to Top Button */}
      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 right-6 p-3 rounded-full bg-primary text-primary-foreground shadow-lg z-50"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.3 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Back to top"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m18 15-6-6-6 6"/>
        </svg>
      </motion.button>
    </>
  );
}
