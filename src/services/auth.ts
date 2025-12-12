// src/services/auth.js

import {
    getMangas,
    searchManga,
    getMangaById
} from "../lib/mangaApi";

// 🔸 Carrusel = mangas recientes (usamos página 1)
export async function getCarouselItems() {
    try {
        return await getMangas(1);
    } catch (e) {
        console.error(e);
        return [];
    }
}

// 🔸 Featured = un manga específico escogido por ID (tú eliges cuál)
export async function getFeaturedMangaData() {
    try {
        const manga = await getMangaById(1);
        if (!manga) return null;

        return {
            id: manga.mal_id,
            title: manga.title,
            image: manga.images?.jpg?.large_image_url || manga.images?.jpg?.image_url,
            description: manga.synopsis,
            rating: manga.score,
            volumes: manga.volumes ?? "N/A"
        };
    } catch (e) {
        console.error("❌ Error en getFeaturedMangaData:", e);
        return null;
    }
}

// 🔸 Lista general paginada
export async function getMangaList(page = 1) {
    try {
        return await getMangas(page);
    } catch (e) {
        console.error(e);
        return [];
    }
}
