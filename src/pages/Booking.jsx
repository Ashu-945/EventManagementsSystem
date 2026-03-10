import React from 'react';
import { useSearchParams } from 'react-router-dom';
import BookingForm from '../components/BookingForm';
import { motion } from 'framer-motion';

const Booking = () => {
    const [searchParams] = useSearchParams();
    const preselectedService = searchParams.get('service') || '';

    return (
        <div className="pt-24 pb-20 px-4 min-h-screen bg-slate-50 relative overflow-hidden">

            {/* Background Decorative Elements */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-amber-200 rounded-full mix-blend-multiply filter blur-[100px] opacity-50 z-0"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-orange-200 rounded-full mix-blend-multiply filter blur-[100px] opacity-50 z-0"></div>

            <div className="relative z-10 max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold text-gray-800 font-serif mb-4"
                    >
                        Book Your <span className="text-amber-500">Event</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-gray-600 max-w-2xl mx-auto"
                    >
                        Let us help you to create the perfect atmosphere for your special day. Fill out the form below and we will get back to you shortly.
                    </motion.p>
                </div>

                <BookingForm preselectedService={preselectedService} />
            </div>
        </div>
    );
};

export default Booking;
