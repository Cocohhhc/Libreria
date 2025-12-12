'use client'
import { motion } from "framer-motion";

import Logo from '@/components/ui/logoTitle/logo';
import NavLinks from '@/components/ui/navLinks/navLinks';
import SearchBar from '@/components/ui/searchBar/searchBar';



export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-gray-800">
            <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
                <Logo />
                <NavLinks />
                <SearchBar />
            </div>
        </nav>
    );
};