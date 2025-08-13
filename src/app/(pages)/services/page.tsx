"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight, FiCheck, FiCode, FiLayout, FiSmartphone, FiGlobe, FiBarChart, FiLifeBuoy } from "react-icons/fi";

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

const servicesList = [
  {
    icon: <FiLayout className="text-primary text-3xl" />,
    title: "Web Design",
    description: "Beautiful, modern, and responsive web designs that captivate your audience and represent your brand perfectly.",
    features: [
      "Custom Design Creation",
      "Responsive Layouts",
      "User Experience Optimization",
      "Visual Branding Integration",
      "Wireframing & Prototyping"
    ]
  },
  {
    icon: <FiCode className="text-primary text-3xl" />,
    title: "Web Development",
    description: "High-performance websites with clean code, built using the latest technologies for optimal functionality.",
    features: [
      "Frontend Development",
      "Backend Integration",
      "API Development",
      "Database Design",
      "E-commerce Functionality"
    ]
  },
  {
    icon: <FiSmartphone className="text-primary text-3xl" />,
    title: "Mobile-First Design",
    description: "Optimized experiences for all devices, ensuring your website looks and functions perfectly on mobile.",
    features: [
      "Responsive Framework",
      "Touch-Friendly Navigation",
      "Performance Optimization",
      "Cross-Device Testing",
      "Progressive Web Apps"
    ]
  },
  {
    icon: <FiGlobe className="text-primary text-3xl" />,
    title: "SEO Optimization",
    description: "Improve your search engine rankings with our comprehensive SEO strategies and implementation.",
    features: [
      "Keyword Research",
      "On-Page Optimization",
      "Technical SEO",
      "Content Strategy",
      "Performance Monitoring"
    ]
  },
  {
    icon: <FiBarChart className="text-primary text-3xl" />,
    title: "Analytics & Reporting",
    description: "Understand your website's performance with detailed analytics and actionable insights.",
    features: [
      "Google Analytics Setup",
      "User Behavior Tracking",
      "Conversion Monitoring",
      "Monthly Performance Reports",
      "Data-Driven Recommendations"
    ]
  },
  {
    icon: <FiLifeBuoy className="text-primary text-3xl" />,
    title: "Maintenance & Support",
    description: "Keep your website running smoothly with our ongoing maintenance and technical support services.",
    features: [
      "Regular Updates & Backups",
      "Security Monitoring",
      "Bug Fixes & Troubleshooting",
      "Content Updates",
      "24/7 Technical Support"
    ]
  }
];

const pricingPlans = [
  {
    name: "Basic",
    price: "$999",
    description: "Perfect for small businesses just getting started online.",
    features: [
      "Responsive Website (Up to 5 pages)",
      "Basic Animations",
      "Contact Form",
      "Mobile Optimization",
      "Basic SEO Setup"
    ],
    popular: false,
    buttonText: "Choose Basic"
  },
  {
    name: "Premium",
    price: "$2,499",
    description: "Our most popular choice for growing businesses.",
    features: [
      "Responsive Website (Up to 10 pages)",
      "Advanced Animations",
      "Interactive Elements",
      "Blog/News Section",
      "E-commerce Integration",
      "Advanced SEO Setup",
      "Social Media Integration",
      "3 Months Support"
    ],
    popular: true,
    buttonText: "Choose Premium"
  },
  {
    name: "Enterprise",
    price: "$4,999",
    description: "Comprehensive solution for established businesses.",
    features: [
      "Custom Website Design",
      "Unlimited Pages",
      "Premium Animations",
      "Custom Functionality",
      "E-commerce Advanced Features",
      "CMS Integration",
      "Full SEO Package",
      "Analytics Dashboard",
      "1 Year Support & Maintenance"
    ],
    popular: false,
    buttonText: "Choose Enterprise"
  }
];

export default function ServicesPage() {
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
              Our <span className="text-gradient">Services</span>
            </h1>
            <p className="text-foreground/70 text-lg md:text-xl mb-8">
              We offer a comprehensive range of web design and development services
              to help your business thrive online.
            </p>
          </motion.div>
        </div>
        
        <div className="absolute -bottom-10 left-0 right-0 flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="w-20 h-20 rounded-full bg-primary/20 backdrop-blur-sm flex items-center justify-center"
          >
            <FiArrowRight className="text-primary text-2xl animate-bounce" />
          </motion.div>
        </div>
      </section>
      
      {/* Services List */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesList.map((service, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-card rounded-xl overflow-hidden shadow-lg border border-border/50 hover:border-primary/50 transition-all group"
              >
                <div className="p-8">
                  <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                  <p className="text-foreground/70 mb-6">{service.description}</p>
                  
                  <div className="space-y-2">
                    {service.features.map((feature, j) => (
                      <div key={j} className="flex items-start">
                        <FiCheck className="text-primary mt-1 mr-2 flex-shrink-0" />
                        <span className="text-foreground/80">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Process Section */}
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
              Our <span className="text-gradient">Process</span>
            </h2>
            <p className="text-foreground/70 text-lg">
              How we bring your vision to life with our proven methodology
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <div className="relative">
                <div className="w-full h-[500px] rounded-2xl overflow-hidden glass-card">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 z-0"></div>
                  <div className="relative z-10 w-full h-full flex flex-col justify-center items-center">
                    <div className="w-72 h-72 rounded-full border-4 border-dashed border-primary/30 animate-spin-slow flex items-center justify-center">
                      <div className="w-56 h-56 rounded-full border-4 border-dashed border-secondary/30 animate-spin-slow flex items-center justify-center" style={{ animationDirection: 'reverse' }}>
                        <div className="w-40 h-40 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xl font-bold">
                          Our Process
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <div className="space-y-8">
              {[
                {
                  number: "01",
                  title: "Discovery & Strategy",
                  description: "We start by understanding your business goals, target audience, and project requirements to develop a strategic roadmap."
                },
                {
                  number: "02",
                  title: "Design & Prototyping",
                  description: "Our designers create wireframes and visual designs that align with your brand and provide the best user experience."
                },
                {
                  number: "03",
                  title: "Development & Animation",
                  description: "We build your website with clean code and implement stunning animations that bring your design to life."
                },
                {
                  number: "04",
                  title: "Testing & Launch",
                  description: "Rigorous testing across devices ensures everything works perfectly before we launch your website to the world."
                },
                {
                  number: "05",
                  title: "Support & Growth",
                  description: "We provide ongoing support and optimization to help your website evolve and grow with your business."
                }
              ].map((step, i) => (
                <motion.div
                  key={i}
                  custom={i}
                  variants={fadeIn}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="flex"
                >
                  <div className="mr-6">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold">
                      {step.number}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                    <p className="text-foreground/70">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* Pricing Section */}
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
              Simple, Transparent <span className="text-gradient">Pricing</span>
            </h2>
            <p className="text-foreground/70 text-lg">
              Choose the plan that works best for your business needs
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className={`bg-card rounded-xl overflow-hidden shadow-lg border ${
                  plan.popular ? "border-primary" : "border-border/50"
                } relative group hover:border-primary/50 transition-all`}
              >
                {plan.popular && (
                  <div className="absolute top-0 right-0 bg-primary text-primary-foreground py-1 px-4 rounded-bl-lg text-sm font-medium">
                    Most Popular
                  </div>
                )}
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <div className="flex items-end mb-6">
                    <span className="text-4xl font-bold text-gradient">{plan.price}</span>
                    <span className="text-foreground/60 ml-1 mb-1">/ project</span>
                  </div>
                  <p className="text-foreground/70 mb-6">{plan.description}</p>
                  
                  <div className="space-y-3 mb-8">
                    {plan.features.map((feature, j) => (
                      <div key={j} className="flex items-start">
                        <FiCheck className="text-primary mt-1 mr-2 flex-shrink-0" />
                        <span className="text-foreground/80">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Link
                    href="/contact"
                    className={`w-full block text-center py-3 rounded-lg font-medium transition-colors ${
                      plan.popular
                        ? "bg-primary hover:bg-primary/90 text-primary-foreground"
                        : "bg-primary/10 hover:bg-primary/20 text-primary"
                    }`}
                  >
                    {plan.buttonText}
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-center mt-12"
          >
            <p className="text-foreground/70 text-lg">
              Need a custom solution? <Link href="/contact" className="text-primary hover:underline">Contact us</Link> for a personalized quote.
            </p>
          </motion.div>
        </div>
      </section>
      
      {/* FAQ Section */}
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
              Frequently Asked <span className="text-gradient">Questions</span>
            </h2>
            <p className="text-foreground/70 text-lg">
              Find answers to common questions about our services
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                question: "How long does it take to complete a website?",
                answer: "The timeline varies depending on the project scope. A basic website typically takes 2-4 weeks, while more complex projects can take 8-12 weeks or more. We'll provide a detailed timeline during our initial consultation."
              },
              {
                question: "Do you provide website hosting?",
                answer: "Yes, we offer website hosting services that ensure optimal performance, security, and reliability. We can also work with your existing hosting provider if you prefer."
              },
              {
                question: "Can you redesign my existing website?",
                answer: "Absolutely! We specialize in website redesigns that transform outdated sites into modern, high-performing websites while preserving your brand identity and improving user experience."
              },
              {
                question: "Do I own my website after it's completed?",
                answer: "Yes, you have full ownership of your website once the project is completed and final payment is received. We provide all necessary files and documentation."
              },
              {
                question: "Do you provide training on how to update my website?",
                answer: "Yes, we provide comprehensive training on how to update and manage your website content. We also offer ongoing support if you need assistance in the future."
              },
              {
                question: "What payment methods do you accept?",
                answer: "We accept credit cards, bank transfers, and PayPal. Projects typically require a 50% deposit to begin, with the remaining balance due upon completion."
              }
            ].map((faq, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-card p-6 rounded-xl shadow-lg border border-border/50 hover:border-primary/50 transition-colors"
              >
                <h3 className="text-xl font-bold mb-3">{faq.question}</h3>
                <p className="text-foreground/70">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-r from-primary to-secondary text-white p-12 rounded-2xl text-center max-w-4xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Let's discuss how our services can help your business grow with a stunning animated website.
            </p>
            <Link 
              href="/contact" 
              className="inline-flex items-center gap-2 bg-white text-primary hover:bg-white/90 font-medium px-8 py-3 rounded-lg transition-colors"
            >
              Get a Free Consultation <FiArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
} 