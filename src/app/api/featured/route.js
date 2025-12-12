import { getFeaturedManga } from "@/services/auth";

export async function GET() {
    const data = await getFeaturedManga();
    return Response.json(data);
}
