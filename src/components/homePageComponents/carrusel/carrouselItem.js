import { motion } from "framer-motion";

export default function CarouselItem({ item }) {
    return (
        <motion.div
            className="shrink-0 w-64 cursor-pointer group"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
        >
            <div className="relative overflow-hidden rounded-lg">
                <img
                    src={item.cover}
                    alt={item.title}
                    className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                        <h3 className="text-white font-bold text-lg">{item.title}</h3>
                        <p className="text-orange-500 text-sm">${item.price}</p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
