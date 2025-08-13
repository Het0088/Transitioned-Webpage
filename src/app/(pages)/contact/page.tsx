"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useFormik } from "formik";
import * as Yup from "yup";
import { FiMail, FiPhone, FiMapPin, FiSend, FiCheck, FiAlertCircle, FiLoader } from "react-icons/fi";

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

// Form validation schema
const contactSchema = Yup.object().shape({
  name: Yup.string()
    .min(2, "Name is too short")
    .max(50, "Name is too long")
    .required("Name is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  subject: Yup.string()
    .min(5, "Subject is too short")
    .max(100, "Subject is too long")
    .required("Subject is required"),
  message: Yup.string()
    .min(10, "Message is too short")
    .max(1000, "Message is too long")
    .required("Message is required")
});

export default function ContactPage() {
  const [formStatus, setFormStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  // Form handling with Formik
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      subject: "",
      message: ""
    },
    validationSchema: contactSchema,
    onSubmit: async (values, { resetForm }) => {
      setFormStatus("loading");
      
      // Simulate form submission
      try {
        // In a real app, you would send the form data to your backend or a service like EmailJS
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Successful submission
        setFormStatus("success");
        resetForm();
        
        // Reset success message after 5 seconds
        setTimeout(() => {
          setFormStatus("idle");
        }, 5000);
      } catch (error) {
        setFormStatus("error");
        
        // Reset error message after 5 seconds
        setTimeout(() => {
          setFormStatus("idle");
        }, 5000);
      }
    },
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
              Get In <span className="text-gradient">Touch</span>
            </h1>
            <p className="text-foreground/70 text-lg md:text-xl mb-8">
              Have a project in mind or want to learn more about our services?
              We'd love to hear from you!
            </p>
          </motion.div>
        </div>
      </section>
      
      {/* Contact Information & Form */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold mb-8">Contact Information</h2>
              
              <div className="space-y-8">
                <motion.div 
                  className="flex items-start gap-4"
                  custom={0}
                  variants={fadeIn}
                  initial="hidden"
                  animate="visible"
                >
                  <div className="mt-1 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                    <FiMail size={20} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Email Us</h3>
                    <p className="text-foreground/70 mb-1">For general inquiries:</p>
                    <a href="mailto:info@stunningweb.com" className="text-primary hover:underline">
                      info@stunningweb.com
                    </a>
                    <p className="text-foreground/70 mt-2 mb-1">For support:</p>
                    <a href="mailto:support@stunningweb.com" className="text-primary hover:underline">
                      support@stunningweb.com
                    </a>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="flex items-start gap-4"
                  custom={1}
                  variants={fadeIn}
                  initial="hidden"
                  animate="visible"
                >
                  <div className="mt-1 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                    <FiPhone size={20} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Call Us</h3>
                    <p className="text-foreground/70 mb-1">Main Office:</p>
                    <a href="tel:+12345678901" className="text-primary hover:underline">
                      +1 (234) 567-8901
                    </a>
                    <p className="text-foreground/70 mt-2 mb-1">Customer Support:</p>
                    <a href="tel:+12345678902" className="text-primary hover:underline">
                      +1 (234) 567-8902
                    </a>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="flex items-start gap-4"
                  custom={2}
                  variants={fadeIn}
                  initial="hidden"
                  animate="visible"
                >
                  <div className="mt-1 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                    <FiMapPin size={20} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Visit Us</h3>
                    <p className="text-foreground/70 mb-1">Headquarters:</p>
                    <p className="text-foreground/90">
                      123 Animation Street<br />
                      Web City, Digital State 98765<br />
                      United States
                    </p>
                    <p className="text-foreground/70 mt-3 mb-1">Working Hours:</p>
                    <p className="text-foreground/90">
                      Monday - Friday: 9:00 AM - 6:00 PM<br />
                      Saturday: 10:00 AM - 3:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </motion.div>
              </div>
              
              {/* Map Placeholder */}
              <motion.div
                custom={3}
                variants={fadeIn}
                initial="hidden"
                animate="visible"
                className="mt-12 rounded-xl overflow-hidden h-60 bg-card border border-border/50"
              >
                <div className="w-full h-full flex items-center justify-center bg-gray-300">
                  <p className="text-gray-500">Map Placeholder</p>
                </div>
              </motion.div>
            </motion.div>
            
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h2 className="text-3xl font-bold mb-8">Send Us a Message</h2>
              
              <form onSubmit={formik.handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-foreground/90 mb-2 font-medium">
                    Your Name
                  </label>
                  <motion.div
                    whileFocus={{ scale: 1.01 }}
                    transition={{ duration: 0.2 }}
                  >
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="John Doe"
                      className={`w-full px-4 py-3 rounded-lg bg-input/30 border ${
                        formik.touched.name && formik.errors.name ? "border-red-500" : "border-border"
                      } focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder:text-foreground/50`}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values.name}
                    />
                  </motion.div>
                  {formik.touched.name && formik.errors.name && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-1 text-sm text-red-500 flex items-center gap-1"
                    >
                      <FiAlertCircle size={14} /> {formik.errors.name}
                    </motion.p>
                  )}
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-foreground/90 mb-2 font-medium">
                    Your Email
                  </label>
                  <motion.div
                    whileFocus={{ scale: 1.01 }}
                    transition={{ duration: 0.2 }}
                  >
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="john@example.com"
                      className={`w-full px-4 py-3 rounded-lg bg-input/30 border ${
                        formik.touched.email && formik.errors.email ? "border-red-500" : "border-border"
                      } focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder:text-foreground/50`}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values.email}
                    />
                  </motion.div>
                  {formik.touched.email && formik.errors.email && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-1 text-sm text-red-500 flex items-center gap-1"
                    >
                      <FiAlertCircle size={14} /> {formik.errors.email}
                    </motion.p>
                  )}
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-foreground/90 mb-2 font-medium">
                    Subject
                  </label>
                  <motion.div
                    whileFocus={{ scale: 1.01 }}
                    transition={{ duration: 0.2 }}
                  >
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      placeholder="Website redesign project"
                      className={`w-full px-4 py-3 rounded-lg bg-input/30 border ${
                        formik.touched.subject && formik.errors.subject ? "border-red-500" : "border-border"
                      } focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder:text-foreground/50`}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values.subject}
                    />
                  </motion.div>
                  {formik.touched.subject && formik.errors.subject && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-1 text-sm text-red-500 flex items-center gap-1"
                    >
                      <FiAlertCircle size={14} /> {formik.errors.subject}
                    </motion.p>
                  )}
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-foreground/90 mb-2 font-medium">
                    Your Message
                  </label>
                  <motion.div
                    whileFocus={{ scale: 1.01 }}
                    transition={{ duration: 0.2 }}
                  >
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      placeholder="Tell us about your project..."
                      className={`w-full px-4 py-3 rounded-lg bg-input/30 border ${
                        formik.touched.message && formik.errors.message ? "border-red-500" : "border-border"
                      } focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder:text-foreground/50`}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values.message}
                    />
                  </motion.div>
                  {formik.touched.message && formik.errors.message && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-1 text-sm text-red-500 flex items-center gap-1"
                    >
                      <FiAlertCircle size={14} /> {formik.errors.message}
                    </motion.p>
                  )}
                </div>
                
                <div className="flex items-center">
                  <motion.button
                    type="submit"
                    className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-primary-foreground ${
                      formStatus === "loading" || !formik.isValid
                        ? "bg-primary/70 cursor-not-allowed"
                        : "bg-primary hover:bg-primary/90"
                    } transition-colors`}
                    disabled={formStatus === "loading" || !formik.isValid}
                    whileHover={formStatus !== "loading" && formik.isValid ? { scale: 1.02 } : {}}
                    whileTap={formStatus !== "loading" && formik.isValid ? { scale: 0.98 } : {}}
                  >
                    {formStatus === "idle" && (
                      <>
                        Send Message <FiSend size={16} />
                      </>
                    )}
                    {formStatus === "loading" && (
                      <>
                        Sending... <FiLoader size={16} className="animate-spin" />
                      </>
                    )}
                    {formStatus === "success" && (
                      <>
                        Message Sent! <FiCheck size={16} />
                      </>
                    )}
                    {formStatus === "error" && (
                      <>
                        Try Again <FiAlertCircle size={16} />
                      </>
                    )}
                  </motion.button>
                  
                  {/* Form Status Messages */}
                  <div className="ml-4">
                    {formStatus === "success" && (
                      <motion.p
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-green-500 flex items-center gap-1"
                      >
                        <FiCheck size={16} /> Message sent successfully!
                      </motion.p>
                    )}
                    {formStatus === "error" && (
                      <motion.p
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-red-500 flex items-center gap-1"
                      >
                        <FiAlertCircle size={16} /> There was an error. Please try again.
                      </motion.p>
                    )}
                  </div>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Let's Create Something <span className="text-gradient">Amazing</span> Together
            </h2>
            <p className="text-foreground/70 text-lg mb-8">
              We're excited to hear about your project and how we can help bring your vision to life.
              Get in touch today, and let's start the conversation!
            </p>
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <FiMail size={20} />
              </div>
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <FiPhone size={20} />
              </div>
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <FiMapPin size={20} />
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
} 