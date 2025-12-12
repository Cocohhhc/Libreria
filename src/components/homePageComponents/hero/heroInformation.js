"use client";
import CtaButton from "@/components/ui/button/ctabutton/ctaButton";

import { useEffect, useState } from "react";


export default function Heroinformation() {
    const [featured, setFeatured] = useState(null);

    useEffect(() => {
        async function load() {
            const res = await fetch("/api/featured");
            const data = await res.json();
            setFeatured(data);
        }
        load();
    }, []);

    if (!featured) return null;

    return (
        <section className="relative w-full h-screen overflow-hidden mt-16">
            <div className="absolute inset-0">
                <img
                    src={featured.image}
                    alt={featured.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-r from-black via-black/80 to-transparent"></div>
                <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent"></div>
            </div>

            <div className="relative h-full max-w-7xl mx-auto px-4 flex items-center">
                <div className="max-w-2xl">
                    <span className="inline-block px-4 py-2 bg-orange-500/20 border border-orange-500 rounded-full text-orange-500 text-sm font-semibold mb-4">
                        ⭐ {featured.rating} • {featured.volumes} Volúmenes
                    </span>

                    <h1 className="text-7xl font-bold text-white mb-6">
                        {featured.title}
                    </h1>

                    <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                        {featured.description.length > 150
                            ? featured.description.slice(0, 150) + "..."
                            : featured.description}
                    </p>

                    <div className="flex gap-4">
                        <CtaButton text="Comprar Ahora" />
                        <button className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-lg">
                            Más Información
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
