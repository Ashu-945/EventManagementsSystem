import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const ServiceCards = ({ services, limit }) => {
    const displayServices = limit ? services.slice(0, limit) : services;
    const reduced = useReducedMotion();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
    };

    return (
        <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
        >
            {displayServices.map((service, index) => (
                <motion.div
                    key={index}
                    className="bg-white/90 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-rose-100 group flex flex-col spotlight-card"
                    variants={cardVariants}
                    whileHover={reduced ? undefined : { y: -6, rotate: -0.25 }}
                    whileTap={reduced ? undefined : { scale: 0.985 }}
                    transition={{ type: "spring", stiffness: 260, damping: 22 }}
                >
                    <div className="relative h-52 sm:h-56 overflow-hidden">
                        <img
                            src={service.image}
                            alt={service.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            loading="lazy"
                            onError={(e) => {
                                if (service.fallbackImage && e.currentTarget.src !== service.fallbackImage) {
                                    e.currentTarget.src = service.fallbackImage;
                                }
                            }}
                        />
                        {service.category && (
                            <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-xs font-bold text-zinc-700 px-3 py-1 rounded-full shadow-sm">
                                {service.category}
                            </div>
                        )}
                    </div>

                    <div className="p-4 sm:p-6 pb-6 sm:pb-8 flex flex-col flex-grow">
                        <h3 className="text-base font-semibold text-zinc-800 mb-1 line-clamp-2">{service.title}</h3>
                        <div className="flex items-center gap-2 mb-3">
                            <span className="text-lg font-bold text-rose-700">{service.price}</span>
                        </div>

                        <p className="text-sm text-gray-500 mb-4 line-clamp-2 flex-grow">
                            {service.description}
                        </p>

                        <Link
                            to="/booking"
                            className="block w-full text-center py-2.5 sm:py-3 bg-rose-50 hover:bg-rose-600 text-rose-600 hover:text-white font-semibold rounded-xl border border-rose-100 hover:border-transparent transition-all duration-300 shadow-sm hover:shadow-md mt-4 sm:mt-5"
                        >
                            Book Now
                        </Link>
                    </div>
                </motion.div>
            ))}
        </motion.div>
    );
};

export default ServiceCards;
