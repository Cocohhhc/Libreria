import { MangaCard } from "../gridManga";
import { motion } from "framer-motion";

export const MangaGrid = ({ mangas }) => {
    return (
        <div className="manga-grid">
            {mangas.map(manga => <MangaCard key={manga.id} manga={manga} />)}
        </div>
    );
};