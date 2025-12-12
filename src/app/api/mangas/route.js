// app/api/mangas/route.js
import { getMangas } from "@/lib/mangaApi";

export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const page = parseInt(searchParams.get("page") || "1");
        const limit = parseInt(searchParams.get("limit") || "18");

        const raw = await getMangas(page, limit);

        // 🔥 TRANSFORMACIÓN CRUCIAL
        const data = raw.map(manga => ({
            mal_id: manga.mal_id,
            title: manga.title,
            synopsis: manga.synopsis,
            cover: manga.images?.jpg?.image_url ?? "",
            rating: manga.score ?? 0,
            price: (manga.score || 5) * 2, // inventamos un precio por ahora
        }));

        return new Response(JSON.stringify(data), {
            status: 200,
            headers: { "Content-Type": "application/json" },
        });
    } catch (err) {
        console.error(err);
        return new Response(JSON.stringify({ error: "failed" }), { status: 500 });
    }
}
