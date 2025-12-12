import { MangaInfo } from "./mangainfo";
import { motion } from "framer-motion";

export const MangaCard = ({ manga }) => {
    return (
        <div className="manga-card">
            <img src={manga.cover} alt={manga.title} />
            <MangaInfo manga={manga} />
        </div>
    );
};