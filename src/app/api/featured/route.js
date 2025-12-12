// app/api/featured/route.js
import { getFeaturedMangaData } from "@/services/auth";

export async function GET() {
    try {
        const data = await getFeaturedMangaData();
        if (!data) return new Response(JSON.stringify({ error: "not found" }), { status: 404 });
        return new Response(JSON.stringify(data), {
            status: 200,
            headers: { "Content-Type": "application/json", "Cache-Control": "public, s-maxage=60" }
        });
    } catch (err) {
        console.error(err);
        return new Response(JSON.stringify({ error: "failed" }), { status: 500 });
    }
}
