import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * A reusable Button component to fix the Base44 AI missing file error.
 * Uses tailwind-merge to handle the custom colors in your project.
 */
export function Button({ className, variant = 'default', size = 'default', ...props }) {
  const baseStyles = "inline-flex items-center justify-center rounded-full font-semibold transition-all duration-300 active:scale-95 disabled:opacity-50";
  
  const variants = {
    default: "bg-[#0FB9B1] text-white hover:bg-[#0FB9B1]/90 hover:shadow-[0_0_30px_rgba(15,185,177,0.3)]",
    outline: "border border-white/20 text-white hover:bg-white/10",
    ghost: "text-white hover:bg-white/5"
  };

  const sizes = {
    default: "px-6 py-3",
    lg: "px-8 py-4 text-lg",
    sm: "px-4 py-2 text-sm"
  };

  return (
    <motion.button
      whileHover={{ y: -2 }}
      className={twMerge(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}