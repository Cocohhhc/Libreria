'use client';

import { useState, useRef, useEffect } from "react";
import CarouselButton from '@/components/ui/button/carruselButton/carruselButton';
import CarouselItem from '@/components/homePageComponents/carrusel/carrouselItem';
import { motion, AnimatePresence } from "framer-motion";

export default function Carousel() {
    const scrollRef = useRef(null);

    const [mangas, setMangas] = useState([]);
    const [showLeftButton, setShowLeftButton] = useState(false);
    const [showRightButton, setShowRightButton] = useState(true);

    // Fetch
    useEffect(() => {
        async function load() {
            try {
                const res = await fetch("/api/carousel");
                if (!res.ok) {
                    console.error("API Error:", res.status);
                    return setMangas([]);
                }

                const text = await res.text();
                try {
                    const json = JSON.parse(text);
                    setMangas(json);
                } catch (err) {
                    console.error("JSON inválido:", err, text);
                    setMangas([]);
                }
            } catch (err) {
                console.error("Network fail:", err);
                setMangas([]);
            }
        }

        load();
    }, []);

    // Control de botones
    const handleScroll = () => {
        if (!scrollRef.current) return;

        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;

        setShowLeftButton(scrollLeft > 0);
        setShowRightButton(scrollLeft < scrollWidth - clientWidth - 10);
    };

    // Scroll animado
    const scroll = (direction) => {
        if (!scrollRef.current) return;

        const amount = 300;
        const newPos =
            direction === "left"
                ? scrollRef.current.scrollLeft - amount
                : scrollRef.current.scrollLeft + amount;

        scrollRef.current.scrollTo({ left: newPos, behavior: "smooth" });
    };

    return (
        <div className="relative py-8">

            {/* Left Button */}
            <AnimatePresence>
                {showLeftButton && (
                    <CarouselButton
                        direction="left"
                        visible={true}
                        onClick={() => scroll("left")}
                    />
                )}
            </AnimatePresence>

            {/* Items */}
            <div
                ref={scrollRef}
                onScroll={handleScroll}
                className="flex gap-6 overflow-x-auto scrollbar-hide px-4"
            >
                {mangas.map((item) => (
                    <CarouselItem key={item.mal_id} item={item} />
                ))}
            </div>

            {/* Right Button */}
            <AnimatePresence>
                {showRightButton && (
                    <CarouselButton
                        direction="right"
                        visible={true}
                        onClick={() => scroll("right")}
                    />
                )}
            </AnimatePresence>

        </div>
    );
}
