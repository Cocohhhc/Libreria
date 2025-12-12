'use client'
import { motion } from "framer-motion";


export default function CtaButton({ text = "Ver Ahora", onClick }) {
    return (
        <motion.button
            className="relative px-8 py-4 bg-orange-500 text-white font-bold rounded-lg overflow-hidden group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClick}
        >
            <span className="relative z-10">{text}</span>
            <motion.div
                className="absolute inset-0 bg-orange-600"
                initial={{ x: '-100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
            />
        </motion.button>
    );
};