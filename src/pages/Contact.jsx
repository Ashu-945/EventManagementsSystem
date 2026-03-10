import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import Reveal from '../components/motion/Reveal';

const Contact = () => {
    return (
        <div className="pt-24 pb-20 px-4 max-w-7xl mx-auto min-h-screen">
            <div className="text-center mb-16">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-2 sm:mb-3"
                >
                    Contact <span className="text-pink-600">Us</span>
                </motion.h1>
                <div className="w-24 h-1 bg-pink-600 mx-auto rounded-full mb-6"></div>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-2"
                >
                    Have a question or want to discuss your upcoming event? We'd love to hear from you.
                </motion.p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Contact Information */}
                <Reveal
                    className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 h-full flex flex-col justify-center"
                    variants={{
                        hidden: { opacity: 0, x: -26, filter: "blur(6px)" },
                        visible: { opacity: 1, x: 0, filter: "blur(0px)" },
                    }}
                >
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 sm:mb-8 text-center sm:text-left">Get In Touch</h3>

                    <div className="space-y-6 sm:space-y-8">
                        <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left">
                            <div className="bg-pink-50 p-3 rounded-full sm:mr-4 text-pink-600 shrink-0 mb-3 sm:mb-0">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h4 className="font-semibold text-gray-800 text-base sm:text-lg mb-1">Our Location</h4>
                                <p className="text-gray-600 text-sm sm:text-base">Event District,<br />Navi Mumbai, Maharashtra</p>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left">
                            <div className="bg-pink-50 p-3 rounded-full sm:mr-4 text-pink-600 shrink-0 mb-3 sm:mb-0">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h4 className="font-semibold text-gray-800 text-base sm:text-lg mb-1">Phone Number</h4>
                                <p className="text-gray-600 text-sm sm:text-base">Yash: +91 84540 63120<br />Alt: +91 94055 33609</p>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left">
                            <div className="bg-pink-50 p-3 rounded-full sm:mr-4 text-pink-600 shrink-0 mb-3 sm:mb-0">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h4 className="font-semibold text-gray-800 text-base sm:text-lg mb-1">Email Address</h4>
                                <p className="text-gray-600 text-sm sm:text-base break-all">info@saraevents.com</p>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left">
                            <div className="bg-pink-50 p-3 rounded-full sm:mr-4 text-pink-600 shrink-0 mb-3 sm:mb-0">
                                <Clock size={24} />
                            </div>
                            <div>
                                <h4 className="font-semibold text-gray-800 text-base sm:text-lg mb-1">Business Hours</h4>
                                <p className="text-gray-600 text-sm sm:text-base">Monday - Saturday: 9:00 AM - 8:00 PM<br />Sunday: Closed</p>
                            </div>
                        </div>
                    </div>
                </Reveal>

                {/* Map */}
                <Reveal
                    className="h-[300px] sm:h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-sm border border-gray-100"
                    delay={0.05}
                    variants={{
                        hidden: { opacity: 0, x: 26, filter: "blur(6px)" },
                        visible: { opacity: 1, x: 0, filter: "blur(0px)" },
                    }}
                >
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m3!1d15282225.79979123!2d73.7250245393691!3d20.750301298393563!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30635ff06b92b791%3A0xd78c4fa1854213a6!2sIndia!5e0!3m2!1sen!2sin!4v1709400000000!5m2!1sen!2sin"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Office Location"
                    ></iframe>
                </Reveal>
            </div>
        </div>
    );
};

export default Contact;
