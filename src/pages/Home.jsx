import React from 'react';
import HeroSection from '../components/HeroSection';
import ServiceCards from '../components/ServiceCards';
import GalleryGrid from '../components/GalleryGrid';
import { servicesData } from '../utils/data';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="relative">
            <HeroSection />

            <section className="py-12 sm:py-16 px-4 max-w-7xl mx-auto">
                <div className="text-center mb-10">
                    <motion.h2
                        initial={{ opacity: 0, y: 30, scale: 0.95 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-pink-500 to-rose-400 mb-3 drop-shadow-sm pb-1"
                    >
                        Signature Decor Packages
                    </motion.h2>
                    <p className="text-zinc-600 max-w-2xl mx-auto mb-4">
                        Handpicked party decoration themes designed for high visual impact and memorable guest experience.
                    </p>
                    <div className="w-24 h-1 bg-rose-600 mx-auto rounded-full"></div>
                </div>

                <ServiceCards services={servicesData} limit={4} />
            </section>

            {/* Decoration by Type */}
            <section className="py-12 sm:py-16 px-4 max-w-7xl mx-auto">
                <div className="text-center mb-10">
                    <motion.h2
                        initial={{ opacity: 0, y: 30, scale: 0.95 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-pink-500 to-rose-400 mb-3 drop-shadow-sm pb-1"
                    >
                        Decoration By Event Type
                    </motion.h2>
                    <div className="w-24 h-1 bg-rose-600 mx-auto rounded-full"></div>
                </div>

                <ServiceCards services={[...servicesData].reverse()} limit={3} />

                <div className="text-center mt-10">
                    <Link to="/services" className="inline-block cta-btn px-8 py-3">
                        View All Categories
                    </Link>
                </div>
            </section>

            <section className="py-10 sm:py-12 px-4 max-w-6xl mx-auto border border-rose-100 my-10 rounded-2xl glass-panel">
                <div className="text-center mb-10">
                    <motion.h2
                        initial={{ opacity: 0, y: 30, scale: 0.95 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-pink-500 to-rose-400 mb-3 drop-shadow-sm pb-1"
                    >
                        Available In Major Cities
                    </motion.h2>
                </div>

                <div className="flex flex-wrap justify-center gap-8 md:gap-16">
                    {[
                        { name: "Panvel", icon: "🏛️" },
                        { name: "New Panvel", icon: "🏢" },
                        { name: "Khandacolony", icon: "🕌" },
                        { name: "Kalamboli", icon: "🌉" },
                        { name: "Kharghar", icon: "🏰" },
                        { name: "Navi Mumbai", icon: "🌊" }
                    ].map((city, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ y: -5 }}
                            className="flex flex-col items-center cursor-pointer group"
                        >
                            <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-full bg-white border border-rose-100 flex items-center justify-center text-3xl mb-3 group-hover:border-rose-500 group-hover:bg-rose-50 transition-colors shadow-sm">
                                {city.icon}
                            </div>
                            <span className="text-sm font-medium text-zinc-700 group-hover:text-rose-600 transition-colors">{city.name}</span>
                        </motion.div>
                    ))}
                </div>
            </section>

            <section className="py-8 px-4 max-w-5xl mx-auto text-center mb-10">
                <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
                    We create complete event decoration experiences for birthdays, anniversaries, baby showers, surprise celebrations and intimate party events with balloons, flowers, props and themed lighting.
                </p>
                <button className="text-rose-600 text-sm font-medium mt-2 hover:underline">Read More...</button>
            </section>

        </div>
    );
};

export default Home;
