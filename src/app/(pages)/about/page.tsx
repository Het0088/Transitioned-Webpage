"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FiAward, FiUsers, FiTarget } from "react-icons/fi";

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

export default function AboutPage() {
  const teamMembers = [
    {
      name: "Alex Johnson",
      role: "Founder & CEO",
      image: "/images/team/alex.jpg", // You'll need to add these images to public/images/team/
      bio: "Alex has over 15 years of experience in web development and design, leading the vision for StunningWeb."
    },
    {
      name: "Sarah Chen",
      role: "Lead Designer",
      image: "/images/team/sarah.jpg",
      bio: "Sarah brings creative direction and visual excellence to each project, specializing in UI/UX design."
    },
    {
      name: "Michael Rodriguez",
      role: "Senior Developer",
      image: "/images/team/michael.jpg",
      bio: "Michael is our technical expert, implementing cutting-edge animations and interactive features."
    },
    {
      name: "Emma Wilson",
      role: "Project Manager",
      image: "/images/team/emma.jpg",
      bio: "Emma ensures every project is delivered on time and exceeds client expectations with her attention to detail."
    }
  ];

  return (
    <div className="pt-24 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <motion.div
              className="flex-1 text-center lg:text-left"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                About <span className="text-gradient">StunningWeb</span>
              </h1>
              <p className="text-foreground/70 text-lg md:text-xl max-w-2xl mx-auto lg:mx-0 mb-8">
                We are a team of passionate designers and developers creating beautiful, 
                animated, and functional websites that help businesses grow.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">
                {[
                  { icon: <FiUsers />, title: "Passionate Team", value: "15+" },
                  { icon: <FiAward />, title: "Awards Won", value: "25+" },
                  { icon: <FiTarget />, title: "Projects Completed", value: "250+" }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1, duration: 0.3 }}
                    className="flex flex-col items-center lg:items-start"
                  >
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-3">
                      {item.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-gradient">{item.value}</h3>
                    <p className="text-foreground/70">{item.title}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              className="flex-1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="relative w-full h-[400px] rounded-2xl overflow-hidden glass-card">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 z-0"></div>
                {/* Replace with your actual office image */}
                <div className="relative z-10 w-full h-full bg-gray-300 flex items-center justify-center">
                  <p className="text-gray-500">Office Image Placeholder</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Our Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our <span className="text-gradient">Story</span>
            </h2>
            <p className="text-foreground/70 text-lg">
              From humble beginnings to becoming a leading web design agency
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="space-y-6">
                <div className="space-y-3">
                  <h3 className="text-2xl font-bold">How We Started</h3>
                  <p className="text-foreground/70">
                    StunningWeb was founded in 2013 with a simple mission: to create websites that 
                    not only look beautiful but also perform exceptionally well. What started as a 
                    small team of three passionate individuals has grown into a full-service web 
                    design and development agency.
                  </p>
                </div>
                
                <div className="space-y-3">
                  <h3 className="text-2xl font-bold">Our Philosophy</h3>
                  <p className="text-foreground/70">
                    We believe that a great website is more than just aesthetics. It's about creating 
                    meaningful experiences that connect brands with their audience. We combine stunning 
                    visuals with intuitive functionality and smooth animations to create websites that 
                    leave a lasting impression.
                  </p>
                </div>
                
                <div className="space-y-3">
                  <h3 className="text-2xl font-bold">Where We're Headed</h3>
                  <p className="text-foreground/70">
                    As technology evolves, so do we. We're constantly exploring new ways to push the 
                    boundaries of web design and development. Our goal is to stay at the forefront of 
                    digital innovation while continuing to deliver exceptional value to our clients.
                  </p>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="relative">
                <div className="w-full h-[500px] rounded-2xl overflow-hidden glass-card">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 z-0"></div>
                  {/* Timeline visualization - replace with actual implementation */}
                  <div className="relative z-10 w-full h-full p-8 flex flex-col justify-around">
                    {[2013, 2016, 2019, 2023].map((year, i) => (
                      <motion.div
                        key={i}
                        custom={i}
                        variants={fadeIn}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="flex items-center gap-4"
                      >
                        <div className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold">
                          {year}
                        </div>
                        <div className="flex-1 bg-background/50 backdrop-blur-sm p-4 rounded-lg">
                          <h4 className="font-bold">Milestone {i + 1}</h4>
                          <p className="text-sm text-foreground/70">
                            {i === 0 && "Company founded with three team members"}
                            {i === 1 && "Expanded to 10 team members and new office"}
                            {i === 2 && "Won our first major industry award"}
                            {i === 3 && "Celebrating 10 years with 250+ completed projects"}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Team Section */}
      <section className="py-20 bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Meet Our <span className="text-gradient">Team</span>
            </h2>
            <p className="text-foreground/70 text-lg">
              The talented people behind our stunning websites
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-card rounded-xl overflow-hidden shadow-lg border border-border/50 hover:border-primary/50 transition-all group"
              >
                <div className="relative h-64 overflow-hidden">
                  {/* Use actual images in production */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-secondary/30 z-10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="w-full h-full bg-gray-300 flex items-center justify-center">
                    <p className="text-gray-500">{member.name}</p>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                  <p className="text-primary font-medium mb-3">{member.role}</p>
                  <p className="text-foreground/70 text-sm">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Values Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our <span className="text-gradient">Values</span>
            </h2>
            <p className="text-foreground/70 text-lg">
              The principles that guide our work and relationships
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Innovation",
                description: "We constantly push boundaries and explore new technologies to create cutting-edge websites."
              },
              {
                title: "Excellence",
                description: "We're committed to delivering exceptional quality in every aspect of our work."
              },
              {
                title: "Collaboration",
                description: "We work closely with our clients, treating their goals as our own."
              },
              {
                title: "Integrity",
                description: "We operate with honesty, transparency, and respect in all our relationships."
              },
              {
                title: "Creativity",
                description: "We approach each project with fresh ideas and creative solutions."
              },
              {
                title: "Growth",
                description: "We continuously learn and evolve to stay at the forefront of our industry."
              }
            ].map((value, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-card p-6 rounded-xl shadow-lg border border-border/50 hover:border-primary/50 transition-colors"
              >
                <h3 className="text-xl font-bold mb-3 text-gradient">{value.title}</h3>
                <p className="text-foreground/70">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
} 