import React from 'react';
import GalleryGrid from '../components/GalleryGrid';
import { galleryData } from '../utils/data';
import Reveal from '../components/motion/Reveal';

const Gallery = () => {
    return (
        <div className="pt-24 pb-20 px-4 max-w-7xl mx-auto min-h-screen">
            <div className="text-center mb-12">
                <Reveal
                    as="h1"
                    className="text-4xl md:text-6xl font-bold text-gray-800 font-serif mb-4"
                    variants={{
                        hidden: { opacity: 0, y: -18, filter: "blur(6px)" },
                        visible: { opacity: 1, y: 0, filter: "blur(0px)" },
                    }}
                    viewport={{ once: true, amount: 0.6 }}
                >
                    Event <span className="text-amber-500">Gallery</span>
                </Reveal>
                <Reveal
                    as="p"
                    delay={0.05}
                    className="text-xl text-gray-600 max-w-2xl mx-auto"
                    variants={{
                        hidden: { opacity: 0, y: 18, filter: "blur(6px)" },
                        visible: { opacity: 1, y: 0, filter: "blur(0px)" },
                    }}
                    viewport={{ once: true, amount: 0.6 }}
                >
                    Browse through our past works and gather inspiration for your upcoming celebration.
                </Reveal>
            </div>

            <GalleryGrid images={galleryData} />
        </div>
    );
};

export default Gallery;
