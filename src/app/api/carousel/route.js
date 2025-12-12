import { getCarouselItems } from "@/services/auth";

export async function GET() {
    const data = await getCarouselItems();
    return Response.json(data);
}
