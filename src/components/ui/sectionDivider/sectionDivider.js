'use client'
import { motion } from "framer-motion";

export default function SectionDivider({ title }) {
    return (
        <div className="max-w-7xl mx-auto  px-4 py-16">
            <motion.div
                className="flex items-center gap-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <h2 className="text-4xl font-bold text-white whitespace-nowrap">{title}</h2>
                <div className="flex-1 h-1 bg-linear-to-r from-orange-500 to-transparent rounded-full"></div>
            </motion.div>
        </div>
    );
};