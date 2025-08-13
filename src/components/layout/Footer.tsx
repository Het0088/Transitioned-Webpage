"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiInstagram, FiTwitter, FiFacebook, FiLinkedin, FiSend } from "react-icons/fi";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  
  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      // Here you would typically send the email to your backend or newsletter service
      // For demo purposes, we'll just set isSubscribed to true
      setIsSubscribed(true);
      setEmail("");
      
      // Reset subscription state after 3 seconds
      setTimeout(() => {
        setIsSubscribed(false);
      }, 3000);
    }
  };
  
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-background border-t border-border/40">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Brand and Description */}
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Link href="/" className="text-2xl font-bold font-heading text-gradient">
                StunningWeb
              </Link>
              <p className="mt-4 text-foreground/70 max-w-sm">
                Creating stunning, animated, responsive websites with smooth transitions and
                modern aesthetics.
              </p>
            </motion.div>
            
            {/* Social Links */}
            <motion.div 
              className="flex items-center space-x-4 pt-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Link href="https://instagram.com" target="_blank" rel="noopener noreferrer" 
                className="text-foreground/60 hover:text-primary transition-colors"
                aria-label="Instagram"
              >
                <FiInstagram size={20} />
              </Link>
              <Link href="https://twitter.com" target="_blank" rel="noopener noreferrer" 
                className="text-foreground/60 hover:text-primary transition-colors"
                aria-label="Twitter"
              >
                <FiTwitter size={20} />
              </Link>
              <Link href="https://facebook.com" target="_blank" rel="noopener noreferrer" 
                className="text-foreground/60 hover:text-primary transition-colors"
                aria-label="Facebook"
              >
                <FiFacebook size={20} />
              </Link>
              <Link href="https://linkedin.com" target="_blank" rel="noopener noreferrer" 
                className="text-foreground/60 hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <FiLinkedin size={20} />
              </Link>
            </motion.div>
          </div>
          
          {/* Quick Links */}
          <motion.div 
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-lg font-bold font-heading">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-foreground/70 hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-foreground/70 hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-foreground/70 hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-foreground/70 hover:text-primary transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-foreground/70 hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </motion.div>
          
          {/* Contact Info */}
          <motion.div 
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-lg font-bold font-heading">Contact</h3>
            <ul className="space-y-2">
              <li className="text-foreground/70">
                123 Animation Street, Web City
              </li>
              <li>
                <a href="tel:+123456789" className="text-foreground/70 hover:text-primary transition-colors">
                  +1 (234) 567-890
                </a>
              </li>
              <li>
                <a href="mailto:info@stunningweb.com" className="text-foreground/70 hover:text-primary transition-colors">
                  info@stunningweb.com
                </a>
              </li>
            </ul>
          </motion.div>
          
          {/* Newsletter */}
          <motion.div 
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="text-lg font-bold font-heading">Newsletter</h3>
            <p className="text-foreground/70">
              Subscribe to our newsletter for updates.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col space-y-2">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full px-4 py-2 rounded-lg bg-input/30 border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder:text-foreground/50"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 bg-primary text-primary-foreground p-2 rounded-md hover:bg-primary/80 transition-colors"
                  aria-label="Subscribe"
                >
                  <FiSend size={16} />
                </button>
              </div>
              {isSubscribed && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="text-sm text-green-500"
                >
                  Thanks for subscribing!
                </motion.p>
              )}
            </form>
          </motion.div>
        </div>
        
        {/* Copyright */}
        <div className="border-t border-border/40 mt-8 pt-8 text-center text-foreground/60 text-sm">
          <p>© {currentYear} StunningWeb. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
} 