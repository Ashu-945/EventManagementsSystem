import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const GalleryGrid = ({ images }) => {
    const [filter, setFilter] = useState('All');

    const categories = ['All', ...Array.from(new Set(images.map((img) => img.category).filter(Boolean)))];

    const filteredImages = filter === 'All'
        ? images
        : images.filter(img => img.category === filter);

    return (
        <div>
            {/* Filters */}
            <div className="mobile-pill-scroll justify-start sm:justify-center gap-2 sm:gap-3 mb-6 sm:mb-10 pb-2 px-1">
                {categories.map((category) => (
                    <button
                        key={category}
                        onClick={() => setFilter(category)}
                        className={`px-5 py-2 rounded-full text-sm font-bold transition-all duration-300 shrink-0 ${filter === category
                            ? 'bg-rose-600 text-white shadow-md'
                            : 'bg-white text-gray-600 hover:bg-rose-50 border border-rose-100 hover:border-rose-300'
                            }`}
                    >
                        {category}
                    </button>
                ))}
            </div>

            {/* Grid */}
            <motion.div
                layout
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 px-2 sm:px-0"
            >
                <AnimatePresence>
                    {filteredImages.map((image, idx) => (
                        <motion.div
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.3 }}
                            key={image.id}
                            className="relative aspect-square overflow-hidden rounded-2xl group cursor-pointer shadow-sm hover:shadow-lg transition-shadow spotlight-card"
                        >
                            <img
                                src={image.src}
                                alt={image.alt}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                loading={idx < 8 ? "eager" : "lazy"}
                                decoding="async"
                                fetchPriority={idx < 2 ? "high" : "auto"}
                                onError={(e) => {
                                    if (image.fallbackImage && e.currentTarget.src !== image.fallbackImage) {
                                        e.currentTarget.src = image.fallbackImage;
                                    }
                                }}
                            />
                            {/* Overlay */}
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                                <span className="text-white font-medium text-lg translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    {image.category}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>

            {filteredImages.length === 0 && (
                <div className="text-center py-20 text-gray-500">
                    No images found for this category.
                </div>
            )}
        </div>
    );
};

export default GalleryGrid;
