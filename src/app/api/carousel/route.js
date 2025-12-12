// app/api/carousel/route.js
import { getCarouselItems } from "@/services/auth";

export async function GET() {
    try {
        const data = await getCarouselItems();
        return new Response(JSON.stringify(data), {
            status: 200,
            headers: {
                "Content-Type": "application/json",
                "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120"
            }
        });
    } catch (err) {
        console.error(err);
        return new Response(JSON.stringify({ error: "failed" }), { status: 500 });
    }
}

