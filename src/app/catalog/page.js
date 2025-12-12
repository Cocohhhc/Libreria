'use client';
import { useState, useEffect } from "react";

import CatalogGrid from "@/components/mangaPageComponents/catalog/catalogGrid";
import Pagination from "@/components/ui/pagination/pagination";
import LoadingSpinner from "@/components/ui/loadingSpiner/loadingSpiner";

export default function CatalogPage() {
    const [mangas, setMangas] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(true);

    const ITEMS_PER_PAGE = 18;
    const TOTAL_PAGES = 10;

    // useEffect(() => {
    //     const fetchMangas = async () => {
    //         setLoading(true);

    //         try {
    //             const res = await fetch(
    //                 `/api/mangas?page=${currentPage}&limit=${ITEMS_PER_PAGE}`
    //             );
    //             const data = await res.json();

    //             // ELIMINAR DUPLICADOS
    //             const unique = data.filter(
    //                 (item, index, arr) =>
    //                     index === arr.findIndex(
    //                         (m) => m.id === item.id || m.mal_id === item.mal_id
    //                     )
    //             );

    //             setMangas(unique);
    //         } catch (err) {
    //             console.error("Error fetching mangas:", err);
    //         } finally {
    //             setLoading(false);
    //         }
    //     };

    //     fetchMangas();
    //     window.scrollTo({ top: 0, behavior: "smooth" });
    // }, [currentPage]);

    useEffect(() => {
        const fetchMangas = async () => {
            setLoading(true);

            try {
                const res = await fetch(
                    `/api/mangas?page=${currentPage}&limit=${ITEMS_PER_PAGE}`
                );
                const data = await res.json();
                const unique = data.filter(
                    (item, index, arr) =>
                        index === arr.findIndex((m) => m.id === item.id || m.mal_id === item.mal_id)
                );

                setMangas(unique);
                setMangas(data);
            } catch (err) {
                console.error("Error fetching mangas:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchMangas();
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, [currentPage]);

    return (
        <div className="min-h-screen bg-black">
            <br></br><br></br>
            <div className="max-w-7xl mx-auto px-4 py-16">
                <h1 className="text-5xl font-bold text-white mb-4">Directorio</h1>
                <div className="h-1 w-32 bg-linear-to-r from-orange-500 to-transparent rounded-full"></div>
                <p className="text-gray-400 mt-4 text-lg">
                    Explora nuestra colección completa de manga
                </p>

                {loading ? (
                    <LoadingSpinner />
                ) : (
                    <>
                        <CatalogGrid mangas={mangas} />

                        <Pagination
                            currentPage={currentPage}
                            totalPages={TOTAL_PAGES}
                            onPageChange={setCurrentPage}
                        />
                    </>
                )}
            </div>
        </div>
    );
}
