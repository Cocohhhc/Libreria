'use client';
import { motion } from "framer-motion";
import MangaCard from "@/components/homePageComponents/gridManga/mangaCard";

export default function CatalogGrid({ mangas }) {
    return (
        <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            {mangas.map((manga) => (
                <MangaCard key={manga.id} manga={manga} />

            ))}
        </motion.div>
    );
}
