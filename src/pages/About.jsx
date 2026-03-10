import React from 'react';
import Reveal from '../components/motion/Reveal';

const About = () => {
    return (
        <div className="pt-24 pb-16 sm:pb-20 px-4 max-w-7xl mx-auto min-h-[calc(100vh-80px)]">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 items-center">

                <Reveal
                    variants={{
                        hidden: { opacity: 0, x: -38, filter: "blur(6px)" },
                        visible: { opacity: 1, x: 0, filter: "blur(0px)" },
                    }}
                >
                    <img
                        src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop"
                        alt="About Elegance Events"
                        className="rounded-2xl shadow-2xl object-cover h-[350px] sm:h-[500px] lg:h-[600px] w-full"
                    />
                </Reveal>

                <Reveal
                    delay={0.05}
                    variants={{
                        hidden: { opacity: 0, x: 38, filter: "blur(6px)" },
                        visible: { opacity: 1, x: 0, filter: "blur(0px)" },
                    }}
                >
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 font-serif mb-4 sm:mb-6 text-center lg:text-left">
                        Our <span className="text-red-600">Story</span>
                    </h1>

                    <div className="space-y-4 sm:space-y-6 text-gray-600 text-base sm:text-lg leading-relaxed content-div text-center lg:text-left">
                        <p>
                            Founded with a passion for celebrations, Elegance Events has become a leading name in premium decoration services. We specialize in making your special moments truly extraordinary.
                        </p>
                        <p>
                            From custom balloon arrangements for birthdays to elegant floral setups for anniversaries, our team is dedicated to bringing your vision to life with creativity and precision.
                        </p>
                    </div>

                    <div className="mt-8 sm:mt-12 grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
                        <div className="text-center p-3 sm:p-4 bg-red-50 rounded-xl border border-red-100 shadow-sm hover:shadow-md transition-shadow">
                            <h3 className="text-2xl sm:text-3xl font-bold text-red-600 mb-1 sm:mb-2">10k+</h3>
                            <p className="text-xs sm:text-sm text-gray-600 font-medium">Smiles Delivered</p>
                        </div>
                        <div className="text-center p-3 sm:p-4 bg-red-50 rounded-xl border border-red-100 shadow-sm hover:shadow-md transition-shadow">
                            <h3 className="text-2xl sm:text-3xl font-bold text-red-600 mb-1 sm:mb-2">5+</h3>
                            <p className="text-xs sm:text-sm text-gray-600 font-medium">Cities Served</p>
                        </div>
                        <div className="text-center p-3 sm:p-4 bg-red-50 rounded-xl sm:col-span-1 col-span-2 border border-red-100 shadow-sm hover:shadow-md transition-shadow">
                            <h3 className="text-2xl sm:text-3xl font-bold text-red-600 mb-1 sm:mb-2">100%</h3>
                            <p className="text-xs sm:text-sm text-gray-600 font-medium">Safe & Secure</p>
                        </div>
                    </div>
                </Reveal>

            </div>
        </div>
    );
};

export default About;
