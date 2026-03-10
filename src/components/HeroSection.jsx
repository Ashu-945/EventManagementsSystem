import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import heroBg from '../assets/aja.jpg';

const HeroSection = () => {
    const reduced = useReducedMotion();
    const { scrollY } = useScroll();
    const bgY = useTransform(scrollY, [0, 500], [0, 70]);

    return (
        <div className="relative min-h-[84vh] sm:min-h-[88vh] flex items-center justify-center overflow-hidden">
            {/* Background Image with Overlay */}
            <motion.div
                className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: `url(${heroBg})`,
                    y: reduced ? 0 : bgY,
                    scale: reduced ? 1 : 1.05,
                }}
            >
                <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/55 to-rose-950/65" />
            </motion.div>

            {/* Badges moved to content block to prevent overlap */}

            {/* Content */}
            <div className="relative z-10 text-center px-4 md:px-6 lg:px-8 max-w-5xl mx-auto pt-24 sm:pt-32 pb-10 flex flex-col items-center justify-center">
                <motion.div
                    className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-6 mb-6 md:mb-8"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="bg-white/10 backdrop-blur-md border border-white/30 rounded-full px-4 sm:px-5 py-2 float-soft shadow-[0_0_15px_rgba(251,113,133,0.3)] group hover:bg-white/20 transition-all duration-300">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-200 via-white to-pink-200 text-[10px] sm:text-xs md:text-sm lg:text-base font-extrabold uppercase tracking-wider drop-shadow-sm group-hover:from-rose-100 group-hover:to-pink-100">
                            Premium Balloon & Floral Concepts
                        </span>
                    </div>

                    <div className="bg-gradient-to-r from-amber-500/20 to-yellow-400/20 backdrop-blur-md border border-yellow-400/50 rounded-full px-5 sm:px-6 py-2 float-soft shadow-[0_0_15px_rgba(245,158,11,0.3)] group hover:bg-gradient-to-r hover:from-amber-400/30 hover:to-yellow-300/30 transition-all duration-300" style={{ animationDelay: '0.5s' }}>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-amber-200 to-yellow-400 text-[10px] sm:text-xs md:text-sm lg:text-base font-extrabold uppercase tracking-widest drop-shadow-sm group-hover:brightness-110">
                            ✨ Same Day Setup Available ✨
                        </span>
                    </div>
                </motion.div>
                <motion.h1
                    className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-4 sm:mb-5 leading-tight drop-shadow-2xl text-transparent bg-clip-text bg-gradient-to-r from-rose-100 via-white to-pink-200 px-2"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-pink-500">Sara Events | </span> <br className="block sm:hidden" /> We make your <br className="hidden md:block" /> moment <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-amber-500">magical</span>
                </motion.h1>

                <motion.p
                    className="hidden md:inline-block font-black text-lg md:text-2xl lg:text-3xl mb-5 -mt-1 px-5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-[0_12px_40px_rgba(0,0,0,0.22)] animated-gradient-text animated-gradient-underline"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.12 }}
                >
                    Navi Mumbai&apos;s Best Event Manager - Sara Events
                </motion.p>

                <motion.p
                    className="text-base sm:text-lg md:text-xl lg:text-2xl text-rose-50/90 mb-6 sm:mb-8 max-w-[90%] sm:max-w-xl md:max-w-3xl mx-auto font-medium drop-shadow-md pb-2 sm:pb-4"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    Premium birthday setups, baby showers, anniversaries, and custom stage decor that looks stunning in photos and real life.
                </motion.p>

                <motion.div
                    className="flex flex-col sm:flex-row gap-4 sm:gap-5 justify-center w-full px-4 sm:px-0"
                    initial={{ opacity: 0, y: 30, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                >
                    <Link
                        to="/services"
                        className="cta-btn btn-ripple btn-shine px-6 sm:px-8 py-3.5 sm:py-4 text-base sm:text-lg shadow-rose-500/50 hover:shadow-rose-500/80 w-full sm:w-auto"
                    >
                        <span className="btn-content">Explore Decorations</span>
                    </Link>
                    <Link
                        to="/booking"
                        className="btn-ripple btn-shine px-6 sm:px-8 py-3.5 sm:py-4 bg-white/20 text-white rounded-full border-[2px] border-white/50 font-bold text-base sm:text-lg hover:bg-white/30 backdrop-blur-md transition-all shadow-lg hover:shadow-xl w-full sm:w-auto"
                    >
                        <span className="btn-content">Plan My Event</span>
                    </Link>
                </motion.div>

                <motion.div
                    className="mt-10 sm:mt-16 inline-block bg-black/40 backdrop-blur-md border border-white/20 rounded-2xl p-4 sm:px-8 sm:py-5 shadow-2xl w-full max-w-[95%] sm:max-w-auto"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    <h3 className="text-rose-300 font-bold mb-3 sm:mb-2 text-[11px] sm:text-sm md:text-base tracking-widest uppercase">Get in Touch Directly</h3>
                    <div className="flex flex-col md:flex-row justify-center items-center gap-3 sm:gap-6 text-white font-medium text-xs sm:text-sm md:text-lg">
                        <div className="flex items-center gap-2">
                            <span className="text-lg sm:text-xl">📞</span> Yash: <a href="tel:8454063120" className="hover:text-rose-300 transition-colors">8454063120</a> <span className="text-white/30 hidden sm:inline">|</span> <a href="tel:9405533609" className="hover:text-rose-300 transition-colors hidden sm:inline">9405533609</a>
                        </div>
                        {/* Show 2nd Phone number properly on mobile */}
                        <div className="sm:hidden flex items-center gap-2">
                            <span className="text-lg sm:text-xl">📞</span> Yash: <a href="tel:9405533609" className="hover:text-rose-300 transition-colors">9405533609</a>
                        </div>

                        <div className="hidden md:block w-px h-6 bg-white/20"></div>
                        <div className="w-full h-px bg-white/20 md:hidden opacity-50 my-1"></div>

                        <div className="flex items-center gap-2">
                            <span className="text-lg sm:text-xl">✉️</span> <a href="mailto:info@saraevents.com" className="hover:text-rose-300 transition-colors break-all">info@saraevents.com</a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default HeroSection;
