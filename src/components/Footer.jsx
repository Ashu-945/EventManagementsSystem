import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import iconaImg from '../assets/icona.jpg';

const Footer = () => {
    return (
        <footer className="bg-zinc-900 text-zinc-200 border-t border-rose-900/40 relative overflow-hidden pb-24 sm:pb-0">
            <div className="absolute -top-24 -left-24 w-64 h-64 rounded-full bg-rose-600/15 blur-3xl" />
            <div className="absolute -bottom-28 -right-24 w-72 h-72 rounded-full bg-amber-400/15 blur-3xl" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <div className="py-12 sm:py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                    {/* Brand */}
                    <div className="text-center md:text-left">
                        <div className="flex items-center justify-center md:justify-start gap-3">
                            <div className="w-12 h-12 rounded-full overflow-hidden border border-white/15 bg-white/5">
                                <img src={iconaImg} alt="Sara Events" className="w-full h-full object-cover" />
                            </div>
                            <div>
                                <p className="text-lg font-extrabold text-white">Sara Events</p>
                                <p className="text-[11px] font-bold text-zinc-400 tracking-widest uppercase">Party Decoration</p>
                            </div>
                        </div>

                        <p className="mt-4 text-sm text-zinc-400 leading-relaxed max-w-sm mx-auto md:mx-0">
                            Premium balloon & floral decor for birthdays, baby showers, anniversaries and surprise celebrations.
                        </p>

                        <div className="mt-5 flex items-center justify-center md:justify-start gap-3">
                            <a
                                className="btn-ripple btn-shine inline-flex items-center gap-2 rounded-full bg-rose-600 px-4 py-2 text-sm font-bold text-white hover:bg-rose-700 transition-colors"
                                href="tel:8454063120"
                            >
                                <span className="btn-content inline-flex items-center gap-2">
                                    <Phone size={16} /> Call Now
                                </span>
                            </a>
                            <a
                                className="btn-ripple btn-shine inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-white hover:bg-white/15 transition-colors border border-white/10"
                                href="https://wa.me/918454063120?text=Hi!%20I%20want%20to%20book%20decoration%20for%20my%20event."
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <span className="btn-content inline-flex items-center gap-2">
                                    <ArrowRight size={16} /> WhatsApp
                                </span>
                            </a>
                        </div>
                    </div>

                    {/* Quick links */}
                    <div className="text-center md:text-left">
                        <h4 className="text-xs tracking-widest uppercase text-zinc-400 font-extrabold">Quick Links</h4>
                        <ul className="mt-4 space-y-3 text-sm">
                            <li><Link to="/services" className="hover:text-rose-300 transition-colors">Services</Link></li>
                            <li><Link to="/gallery" className="hover:text-rose-300 transition-colors">Gallery</Link></li>
                            <li><Link to="/booking" className="hover:text-rose-300 transition-colors">Booking</Link></li>
                            <li><Link to="/contact" className="hover:text-rose-300 transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Service areas */}
                    <div className="text-center md:text-left">
                        <h4 className="text-xs tracking-widest uppercase text-zinc-400 font-extrabold">Service Areas</h4>
                        <ul className="mt-4 space-y-3 text-sm text-zinc-400">
                            <li>Panvel</li>
                            <li>New Panvel</li>
                            <li>Kharghar</li>
                            <li>Kalamboli</li>
                            <li>Navi Mumbai</li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="text-center md:text-left">
                        <h4 className="text-xs tracking-widest uppercase text-zinc-400 font-extrabold">Contact</h4>
                        <div className="mt-4 space-y-4 text-sm text-zinc-300">
                            <div className="flex items-start justify-center md:justify-start gap-3">
                                <Phone className="mt-0.5 text-rose-300" size={18} />
                                <div className="text-zinc-400">
                                    <a className="hover:text-rose-300 transition-colors" href="tel:8454063120">+91 84540 63120</a>
                                    <div>
                                        <a className="hover:text-rose-300 transition-colors" href="tel:9405533609">+91 94055 33609</a>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-start justify-center md:justify-start gap-3">
                                <Mail className="mt-0.5 text-rose-300" size={18} />
                                <a className="text-zinc-400 hover:text-rose-300 transition-colors break-all" href="mailto:info@saraevents.com">
                                    info@saraevents.com
                                </a>
                            </div>
                            <div className="flex items-start justify-center md:justify-start gap-3">
                                <MapPin className="mt-0.5 text-rose-300" size={18} />
                                <div className="text-zinc-400">
                                    Navi Mumbai, Maharashtra
                                </div>
                            </div>
                            <div className="pt-2 flex items-center justify-center md:justify-start gap-4">
                                <a
                                    href="https://www.instagram.com/saraevents13/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-zinc-400 hover:text-rose-300 transition-colors"
                                    aria-label="Instagram"
                                >
                                    <Instagram size={18} /> <span className="text-sm font-semibold">Instagram</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 py-6 text-center text-xs sm:text-sm text-zinc-500">
                    <p className="font-semibold text-zinc-300">Sara Events | We make your moment magical</p>
                    <p className="mt-1">© {new Date().getFullYear()} Sara Events. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
