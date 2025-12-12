import { getMangas } from "@/services/auth";

export async function GET() {
    const data = await getMangas();
    return Response.json(data);
}
