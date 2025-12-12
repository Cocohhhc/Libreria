'use client'
import { motion } from "framer-motion";

export default function MangaCard({ manga }) {
    return (
        <motion.div
            className="flex gap-4 bg-gray-900 rounded-lg overflow-hidden hover:bg-gray-800 transition-colors"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
        >
            <div className="w-32 h-48 shrink-0">
                <img
                    src={manga.cover}
                    alt={manga.title}
                    className="w-full h-full object-cover"
                />
            </div>
            <div className="flex-1 p-4 flex flex-col justify-center">
                <h3 className="text-xl font-bold text-white mb-2">{manga.title}</h3>
                <p className="text-gray-400 text-sm line-clamp-3 mb-3">{manga.synopsis}</p>
                <div className="flex items-center gap-4">
                    <span className="text-orange-500 font-bold text-lg">${manga.price}</span>
                    <span className="text-gray-500 text-sm">⭐ {manga.rating}</span>
                </div>
            </div>
        </motion.div>
    );
};