'use client'
import { motion } from "framer-motion";
import { Search, Menu, X, ShoppingCart, Heart, ChevronLeft, ChevronRight, Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export default function Logo() {
    return (
        <motion.div
            className="flex items-center gap-2 cursor-pointer"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
        >
            <div className="w-10 h-10 bg-linear-to-br from-orange-500 to-orange-700 rounded-lg flex items-center justify-center font-bold text-xl">
                L
            </div>
            <span className="text-2xl font-bold text-white">Librería</span>
        </motion.div>
    );
};