'use client'
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Heart, ShoppingCart } from 'lucide-react';

export default function NavLinks() {
    const [isOpen, setIsOpen] = useState(false);
    const links = ['Inicio', 'Manga', 'Novedades', 'Ofertas', 'Contacto'];

    return (
        <>
            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-8">
                {links.map((link, index) => (
                    <motion.a
                        key={index}
                        href="#"
                        className="text-white hover:text-orange-500 transition-colors font-medium relative group"
                        whileHover={{ y: -2 }}
                    >
                        {link}
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-500 group-hover:w-full transition-all duration-300"></span>
                    </motion.a>
                ))}
                <Heart className="w-6 h-6 text-white hover:text-orange-500 cursor-pointer transition-colors" />
                <ShoppingCart className="w-6 h-6 text-white hover:text-orange-500 cursor-pointer transition-colors" />
            </div>

            {/* Mobile Menu Button */}
            <button
                className="md:hidden text-white"
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="absolute top-full left-0 w-full bg-black border-t border-gray-800 md:hidden"
                    >
                        <div className="flex flex-col p-4 gap-4">
                            {links.map((link, index) => (
                                <a key={index} href="#" className="text-white hover:text-orange-500 transition-colors">
                                    {link}
                                </a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};