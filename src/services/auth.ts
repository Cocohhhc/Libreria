// NO lleva "use server"
// Esto es solo lógica normal, NO server actions

export async function getCarouselItems() {
    return new Promise((resolve) => {
        const data = Array.from({ length: 12 }, (_, i) => ({
            id: i + 1,
            title: `Manga Title ${i + 1}`,
            cover: `https://images.unsplash.com/photo-1618519764620-7403abdbdfe9?w=400&h=600&fit=crop&q=80&sig=${i}`,
            price: (15 + Math.random() * 20).toFixed(2),
        }));

        setTimeout(() => resolve(data), 300);
    });
}

export async function getFeaturedManga() {
    return new Promise((resolve) => {
        const data = {
            title: "One Piece",
            description:
                "Sigue las aventuras de Monkey D. Luffy y su tripulación en su búsqueda del tesoro más grande: el One Piece. Una épica historia de piratas, amistad y aventuras sin límites.",
            image:
                "https://images.unsplash.com/photo-1612178537253-bccd437b730e?w=1920&h=1080&fit=crop",
            rating: 9.5,
            volumes: 106,
        };

        setTimeout(() => resolve(data), 300);
    });
}

export async function getMangas() {
    return new Promise((resolve) => {
        const data = Array.from({ length: 18 }, (_, i) => ({
            id: i + 1,
            title: `Manga Series ${i + 1}`,
            cover: `https://images.unsplash.com/photo-1618519764620-7403abdbdfe9?w=200&h=300&fit=crop&q=80&sig=${i + 20}`,
            synopsis:
                "Una historia épica llena de acción, aventura y personajes inolvidables.",
            price: (12 + Math.random() * 25).toFixed(2),
            rating: (4 + Math.random()).toFixed(1),
        }));

        setTimeout(() => resolve(data), 300);
    });
}
