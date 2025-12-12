'use client'
import { useState } from "react";
import { motion } from "framer-motion";
import { Search } from 'lucide-react';


export default function SearchBar() {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div className="hidden md:flex items-center">
            <motion.div
                className="relative"
                animate={{ width: isExpanded ? 300 : 40 }}
                transition={{ duration: 0.3 }}
            >
                <input
                    type="text"
                    placeholder="Buscar manga..."
                    className="w-full bg-gray-900 text-white px-4 py-2 rounded-full outline-none focus:ring-2 focus:ring-orange-500"
                    onFocus={() => setIsExpanded(true)}
                    onBlur={() => setIsExpanded(false)}
                />
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            </motion.div>
        </div>
    );
};