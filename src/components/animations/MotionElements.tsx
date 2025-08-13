"use client";

import { ReactNode } from "react";
import { motion, Variants } from "framer-motion";

// Common animation variants
export const fadeIn: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.5,
      ease: "easeOut" 
    }
  }
};

export const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { 
      duration: 0.5,
      ease: "easeOut" 
    }
  }
};

export const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 30 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { 
      duration: 0.5,
      ease: "easeOut" 
    }
  }
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3
    }
  }
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { 
      duration: 0.5,
      ease: "easeOut" 
    }
  }
};

// Reusable animation components
interface MotionProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  onClick?: () => void;
  viewport?: { once: boolean; amount?: number };
}

export const FadeIn = ({ 
  children, 
  delay = 0, 
  className = "", 
  onClick,
  viewport = { once: true }
}: MotionProps) => {
  return (
    <motion.div
      variants={fadeIn}
      initial="hidden"
      animate="visible"
      whileInView="visible"
      viewport={viewport}
      transition={{ delay }}
      className={className}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
};

export const FadeInLeft = ({ 
  children, 
  delay = 0, 
  className = "", 
  onClick,
  viewport = { once: true }
}: MotionProps) => {
  return (
    <motion.div
      variants={fadeInLeft}
      initial="hidden"
      animate="visible"
      whileInView="visible"
      viewport={viewport}
      transition={{ delay }}
      className={className}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
};

export const FadeInRight = ({ 
  children, 
  delay = 0, 
  className = "", 
  onClick,
  viewport = { once: true }
}: MotionProps) => {
  return (
    <motion.div
      variants={fadeInRight}
      initial="hidden"
      animate="visible"
      whileInView="visible"
      viewport={viewport}
      transition={{ delay }}
      className={className}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
};

export const ScaleIn = ({ 
  children, 
  delay = 0, 
  className = "", 
  onClick,
  viewport = { once: true }
}: MotionProps) => {
  return (
    <motion.div
      variants={scaleIn}
      initial="hidden"
      animate="visible"
      whileInView="visible"
      viewport={viewport}
      transition={{ delay }}
      className={className}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
};

export const StaggerContainer = ({ 
  children, 
  className = "", 
  onClick,
  viewport = { once: true }
}: Omit<MotionProps, 'delay'>) => {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      whileInView="visible"
      viewport={viewport}
      className={className}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
};

// Stagger item to be used within a StaggerContainer
export const StaggerItem = ({ 
  children, 
  className = "", 
  onClick,
  viewport = { once: true }
}: Omit<MotionProps, 'delay'>) => {
  return (
    <motion.div
      variants={fadeIn}
      className={className}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
};

// For scrolling animations
interface ScrollAnimationProps extends MotionProps {
  direction?: "up" | "down" | "left" | "right";
  distance?: number;
}

export const ScrollAnimation = ({
  children,
  delay = 0,
  className = "",
  direction = "up",
  distance = 50,
  viewport = { once: true, amount: 0.3 },
  onClick
}: ScrollAnimationProps) => {
  const directionMap = {
    up: { y: distance },
    down: { y: -distance },
    left: { x: distance },
    right: { x: -distance }
  };

  const variants = {
    hidden: {
      opacity: 0,
      ...directionMap[direction]
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: 0.5,
        delay
      }
    }
  };

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      className={className}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
};

// Animated button with hover effect
interface AnimatedButtonProps extends MotionProps {
  whileHover?: { scale?: number } | undefined;
  whileTap?: { scale?: number } | undefined;
  as?: "button" | "a";
  href?: string;
  type?: "button" | "submit" | "reset";
}

export const AnimatedButton = ({
  children,
  className = "",
  whileHover = { scale: 1.05 },
  whileTap = { scale: 0.95 },
  as = "button",
  href,
  type = "button",
  onClick
}: AnimatedButtonProps) => {
  const Component = motion[as];
  
  return (
    <Component
      className={className}
      whileHover={whileHover}
      whileTap={whileTap}
      href={href}
      type={type}
      onClick={onClick}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </Component>
  );
};

// Text animation for headings
interface AnimatedTextProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span";
  delay?: number;
}

export const AnimatedText = ({
  text,
  className = "",
  as = "h2",
  delay = 0
}: AnimatedTextProps) => {
  const Component = motion[as];
  
  const words = text.split(" ");
  
  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: delay * i }
    })
  };
  
  const child = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100
      }
    }
  };
  
  return (
    <Component className={className}>
      <motion.span
        variants={container}
        initial="hidden"
        animate="visible"
        style={{ display: "inline-block" }}
      >
        {words.map((word, index) => (
          <motion.span
            key={index}
            variants={child}
            style={{ display: "inline-block", marginRight: "0.25em" }}
          >
            {word}
          </motion.span>
        ))}
      </motion.span>
    </Component>
  );
};

// For displaying images with hover zoom effect
interface AnimatedImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
}

export const AnimatedImage = ({
  src,
  alt,
  className = "",
  containerClassName = ""
}: AnimatedImageProps) => {
  return (
    <motion.div
      className={`overflow-hidden ${containerClassName}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.img
        src={src}
        alt={alt}
        className={className}
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
};

// Parallax effect component
interface ParallaxProps extends MotionProps {
  speed?: number;
}

export const Parallax = ({
  children,
  className = "",
  speed = 0.5,
  viewport = { once: false },
  onClick
}: ParallaxProps) => {
  return (
    <motion.div
      className={className}
      initial={{ y: 0 }}
      whileInView={{
        y: -30 * speed,
        transition: {
          type: "spring",
          damping: 15,
          stiffness: 55
        }
      }}
      viewport={viewport}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}; 