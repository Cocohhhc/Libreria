// src/lib/mangaApi.js

const BASE_URL = "https://api.jikan.moe/v4";

// 🔹 Obtener mangas paginados (página + límite)
export async function getMangas(page = 1, limit = 24) {
    try {
        const res = await fetch(`${BASE_URL}/manga?page=${page}&limit=${limit}`);

        if (!res.ok) {
            throw new Error(`Error al obtener mangas (status ${res.status})`);
        }

        const data = await res.json();
        return data.data ?? [];
    } catch (err) {
        console.error("❌ Error getMangas:", err);
        return [];
    }
}

// 🔹 Buscar mangas por nombre
export async function searchManga(query) {
    try {
        const res = await fetch(`${BASE_URL}/manga?q=${query}`);

        if (!res.ok) {
            throw new Error(`Error al buscar mangas (status ${res.status})`);
        }

        const data = await res.json();
        return data.data ?? [];
    } catch (err) {
        console.error("❌ Error searchManga:", err);
        return [];
    }
}

// 🔹 Obtener manga por ID (mal_id)
export async function getMangaById(id) {
    try {
        const res = await fetch(`${BASE_URL}/manga/${id}`);

        if (!res.ok) {
            throw new Error(`Error al obtener manga (status ${res.status})`);
        }

        const data = await res.json();
        return data.data ?? null;
    } catch (err) {
        console.error("❌ Error getMangaById:", err);
        return null;
    }
}
