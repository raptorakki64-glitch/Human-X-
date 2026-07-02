"use client";
// Button component and utilities inlined for local use
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// Utility to merge Tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Button style variants (updated for red theme)
const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-semibold ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 font-sans tracking-wide",
  {
    variants: {
      variant: {
        default: "bg-red-700 text-white hover:bg-red-800 border border-red-800",
        secondary:
          "bg-black/70 text-red-300 border border-red-700 hover:bg-red-900/80 hover:text-white",
        outline:
          "border border-red-700 bg-transparent text-red-300 hover:bg-red-900/60 hover:text-white",
      },
      size: {
        default: "h-10 px-6 py-2",
        sm: "h-9 rounded-md px-4 text-sm",
        lg: "h-12 rounded-md px-10 text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MoveRight, PhoneCall } from "lucide-react";

// DarkProjectHero: Main hero section for Golla Aakash Venkat
function DarkProjectHero() {
  // Animated headline state
  const [titleNumber, setTitleNumber] = useState(0);
  const titles = useMemo(
    () => ["discipline", "positioning", "execution", "limitless"],
    []
  );

  // Cycle through animated headline words
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (titleNumber === titles.length - 1) {
        setTitleNumber(0);
      } else {
        setTitleNumber(titleNumber + 1);
      }
    }, 2000);
    return () => clearTimeout(timeoutId);
  }, [titleNumber, titles]);

  return (
    <div className="relative w-full min-h-[90vh] flex flex-col items-center justify-center font-sans overflow-hidden py-24 px-12 text-center" id="overview">
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover z-0"
        src="https://videos.pexels.com/video-files/18526841/uhd_30fps.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
      {/* Overlay for readability - with slightly warmer/darker vibe */}
      <div className="absolute inset-0 bg-black/85 z-10" />
      
      {/* Subtle orange/red radial glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none filter blur-[120px] z-10 opacity-30"
        style={{
          background: "radial-gradient(circle, rgba(239, 68, 68, 0.15) 0%, rgba(249, 115, 22, 0.05) 50%, rgba(0, 0, 0, 0) 100%)"
        }}
      />

      <div className="relative z-20 flex flex-col items-center justify-center w-full max-w-4xl mx-auto space-y-8">
        
        {/* Top Button / Status badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Button variant="secondary" size="sm" className="gap-4 shadow-md shadow-red-950/40 bg-black/80 border-red-500/30 text-red-400">
            Active Consultancy: Human X <MoveRight className="w-4 h-4 text-orange-400" />
          </Button>
        </motion.div>

        {/* Animated Headline and Description */}
        <div className="flex gap-4 flex-col w-full">
          <motion.h1 
            className="text-4xl sm:text-6xl md:text-7xl tracking-tight text-center font-black text-white drop-shadow-[0_2px_16px_rgba(255,0,0,0.4)]"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="block text-red-500 font-black uppercase text-xs tracking-widest mb-3">Professional Cricketer & Brand Architect</span>
            Golla Aakash Venkat
            <span className="relative flex w-full justify-center overflow-hidden text-center h-[1.2em] md:pb-4 md:pt-1 mt-2">
              &nbsp;
              {/* Animated words */}
              {titles.map((title, index) => (
                <motion.span
                  key={index}
                  className="absolute font-extrabold text-orange-400 drop-shadow-[0_2px_16px_rgba(255,80,0,0.6)] font-sans uppercase tracking-tight"
                  initial={{ opacity: 0, y: -60 }}
                  transition={{ type: "spring", stiffness: 70 }}
                  animate={
                    titleNumber === index
                      ? {
                          y: 0,
                          opacity: 1,
                        }
                      : {
                          y: titleNumber > index ? -80 : 80,
                          opacity: 0,
                        }
                  }
                >
                  {title}
                </motion.span>
              ))}
            </span>
          </motion.h1>

          {/* Description paragraph */}
          <motion.p 
            className="text-base sm:text-lg md:text-xl leading-relaxed tracking-tight text-slate-300 max-w-2xl mx-auto drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Building high-performance brands with the same uncompromising discipline, precision, and focus I bring to competing on the cricket pitch.
          </motion.p>
        </div>

        {/* Call-to-action Button */}
        <motion.div 
          className="flex flex-row gap-3"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <a href="#contact" className="inline-block">
            <Button size="lg" variant="outline" className="gap-4 shadow-md shadow-red-900/40 border-red-500/40 text-red-200 hover:bg-red-950/40">
              Request a Consultation <PhoneCall className="w-4 h-4 text-orange-400" />
            </Button>
          </a>
        </motion.div>

      </div>
    </div>
  );
}

// Export the renamed component
export { DarkProjectHero };
