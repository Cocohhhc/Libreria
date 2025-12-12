// src/app/mangas/page.jsx
"use client";

import { useEffect, useState } from "react";
import { getMangas } from "@/lib/mangaApi";

export default function MangaPage() {
    const [mangas, setMangas] = useState([]);

    useEffect(() => {
        async function load() {
            const data = await getMangas();
            setMangas(data);
        }
        load();
    }, []);

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-4">Mangas</h1>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {mangas.map((manga) => (
                    <div key={manga.mal_id} className="bg-white p-4 rounded-lg shadow">
                        <img
                            src={manga.images.jpg.image_url}
                            alt={manga.title}
                            className="rounded-md mb-2"
                        />
                        <h3 className="font-semibold">{manga.title}</h3>
                    </div>
                ))}
            </div>
        </div>
    );
}
