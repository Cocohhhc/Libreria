"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import MangaCard from "./mangaCard";

export default function MangaGrid() {
  const [mangas, setMangas] = useState([]);

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/mangas");
      const data = await res.json();
      setMangas(data);
    }
    load();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mangas.map((manga) => (
          <MangaCard key={manga.mal_id} manga={manga} />
        ))}
      </div>
    </div>
  );
}

