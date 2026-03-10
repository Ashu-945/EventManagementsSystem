import React, { useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import ServiceCards from '../components/ServiceCards';
import { servicesData } from '../utils/data';
import { motion } from 'framer-motion';

const Services = () => {
    const location = useLocation();

    // Parse category from URL
    const searchParams = new URLSearchParams(location.search);
    const categoryQuery = searchParams.get('category');

    // Filter services based on category, or show all if no category is specified
    const filteredServices = useMemo(() => {
        if (!categoryQuery) return servicesData;
        return servicesData.filter(service =>
            service.category.toLowerCase().includes(categoryQuery.toLowerCase()) ||
            (categoryQuery.toLowerCase() === 'kids' && service.title.toLowerCase().includes('kid'))
        );
    }, [categoryQuery]);

    return (
        <div className="pt-24 pb-20 px-4 max-w-7xl mx-auto min-h-screen">
            <div className="text-center mb-16">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-5xl font-bold text-gray-800 mb-2"
                >
                    {categoryQuery ? (
                        <>
                            <span className="text-pink-600 capitalize">{categoryQuery}</span> Decorations
                        </>
                    ) : (
                        <>
                            All <span className="text-pink-600">Decorations</span>
                        </>
                    )}
                </motion.h1>
                <div className="w-24 h-1 bg-pink-600 mx-auto rounded-full mb-6"></div>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-lg text-gray-600 max-w-3xl mx-auto"
                >
                    {categoryQuery
                        ? `Explore our specialized ${categoryQuery.toLowerCase()} decorations tailored to make your event unforgettable.`
                        : "Explore our wide range of premium decoration services. From birthdays and anniversaries to corporate events, we make every celebration special."
                    }
                </motion.p>
            </div>

            {filteredServices.length > 0 ? (
                <ServiceCards services={filteredServices} />
            ) : (
                <div className="text-center py-20">
                    <h3 className="text-2xl font-semibold text-gray-700 mb-4">No decorations found for this category.</h3>
                    <p className="text-gray-500">Please check back later or explore our other services.</p>
                </div>
            )}
        </div>
    );
};

export default Services;
