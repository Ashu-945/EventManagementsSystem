import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import iconaImg from '../assets/icona.jpg';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const reduced = useReducedMotion();

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Birthday', path: '/services?category=Birthday' },
        { name: 'Decorations', path: '/services' },
        { name: 'Kids Activities', path: '/services?category=Kids' },
        { name: 'Occasions', path: '/gallery' },
    ];

    const isActive = (path) => {
        if (path === '/') return location.pathname === '/';
        return (location.pathname + location.search) === path;
    };

    useEffect(() => {
        setIsOpen(false);
    }, [location.pathname, location.search]);

    return (
        <nav className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-rose-100 shadow-sm">
            <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
                <div className="flex justify-between h-[72px] md:h-20 items-center">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link to="/" className="flex items-center group">
                            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden bg-white flex items-center justify-center border-[3px] border-rose-300 shadow-lg group-hover:shadow-rose-200/50 group-hover:border-rose-500 transform group-hover:scale-105 transition-all duration-300">
                                <img
                                    src={iconaImg}
                                    alt="Sara Events Logo"
                                    className="w-full h-full object-cover saturate-150"
                                    onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.src = "https://ui-avatars.com/api/?name=Sara+Events&background=ffe4e6&color=be123c&rounded=true&bold=true";
                                    }}
                                />
                            </div>
                            <div className="ml-3 hidden sm:block">
                                <p className="text-xl md:text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-pink-500 tracking-tight leading-tight transition-all duration-300 group-hover:scale-105 origin-left">Sara Events</p>
                                <p className="text-[11px] md:text-xs font-bold text-zinc-500 tracking-widest uppercase mt-0.5">Party Decoration</p>
                            </div>
                        </Link>
                    </div>

                    {/* Mobile Tagline (uses the empty space) */}
                    <div className="flex-1 px-3 sm:px-6 lg:hidden">
                        <p className="text-[11px] sm:text-xs font-extrabold leading-tight text-center animated-gradient-text animated-gradient-underline">
                            Navi Mumbai&apos;s Best Event Manager - Sara Events
                        </p>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden lg:flex space-x-2 items-center">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`transition-all duration-300 font-medium px-4 py-2 rounded-full ${isActive(link.path)
                                    ? 'bg-pink-600 text-white shadow-md'
                                    : 'text-gray-700 hover:bg-pink-50 hover:text-pink-600'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link
                            to="/booking"
                            className="bg-transparent border-2 border-rose-600 text-rose-600 px-6 py-2 rounded-full font-semibold hover:bg-rose-50 transition-colors ml-2"
                        >
                            Request Callback
                        </Link>
                    </div>

                    {/* Mobile Quick Actions & Menu Button */}
                    <div className="lg:hidden flex items-center gap-3">
                        <a
                            href="tel:8454063120"
                            className="flex items-center gap-1.5 bg-rose-100 text-rose-700 hover:bg-rose-200 px-4 py-1.5 rounded-full text-sm font-bold transition-colors shadow-sm"
                        >
                            <Phone size={14} className="animate-pulse" /> Call
                        </a>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-700 hover:text-rose-600 focus:outline-none bg-rose-50 rounded-full p-2"
                            aria-label="Toggle menu"
                        >
                            {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="lg:hidden glass-panel border-t border-rose-100 shadow-lg absolute w-full left-0 overflow-hidden"
                        initial={reduced ? false : { height: 0, opacity: 0 }}
                        animate={reduced ? {} : { height: "auto", opacity: 1 }}
                        exit={reduced ? {} : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <motion.div
                            className="px-4 py-4 space-y-2"
                            initial={reduced ? false : "hidden"}
                            animate={reduced ? "visible" : "visible"}
                            variants={{
                                hidden: { opacity: 0 },
                                visible: {
                                    opacity: 1,
                                    transition: { staggerChildren: 0.06, delayChildren: 0.02 },
                                },
                            }}
                        >
                            {navLinks.map((link) => (
                                <motion.div
                                    key={link.name}
                                    variants={{
                                        hidden: { opacity: 0, y: -6 },
                                        visible: { opacity: 1, y: 0 },
                                    }}
                                >
                                    <Link
                                        to={link.path}
                                        onClick={() => setIsOpen(false)}
                                        className={`block px-4 py-3 rounded-lg font-medium transition-colors ${isActive(link.path)
                                            ? 'text-pink-700 bg-pink-50 border-l-4 border-pink-600'
                                            : 'text-gray-700 hover:text-pink-600 hover:bg-pink-50 border-l-4 border-transparent'
                                            }`}
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}
                            <motion.div
                                variants={{
                                    hidden: { opacity: 0, y: -6 },
                                    visible: { opacity: 1, y: 0 },
                                }}
                            >
                                <Link
                                    to="/booking"
                                    onClick={() => setIsOpen(false)}
                                    className="block flex items-center justify-center mt-6 text-center bg-rose-600 text-white px-4 py-3 rounded-lg font-bold hover:bg-rose-700 shadow-md transition-colors pulse-soft"
                                >
                                    Request Callback
                                </Link>
                            </motion.div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
