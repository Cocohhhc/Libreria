"use client";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function CarouselButton({ direction, visible, onClick }) {
    if (!visible) return null;

    return (
        <motion.button
            initial={{ opacity: 0, x: direction === "left" ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction === "left" ? 20 : -20 }}
            onClick={onClick}
            className={`absolute ${direction === "left" ? "left-4" : "right-4"}
                top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-orange-500 
                rounded-full flex items-center justify-center shadow-lg 
                hover:bg-orange-600 transition-colors`}
        >
            {direction === "left" ? (
                <ChevronLeft className="w-6 h-6 text-white" />
            ) : (
                <ChevronRight className="w-6 h-6 text-white" />
            )}
        </motion.button>
    );
}
