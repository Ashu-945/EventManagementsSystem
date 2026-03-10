import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const DEFAULT_GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSc6w2HMJL5rF6AerYTrS0Ogf1DXzUZUwkEhMwJ5Vys3gpMtcw/viewform?usp=sharing&ouid=111472598880582280922';
const DEFAULT_GOOGLE_FORM_FIELDS = {
    name: 'entry.1955058819',
    phone: 'entry.2144579547',
    email: 'entry.2131123977',
    eventType: 'entry.842408484',
    date: 'entry.1400419178',
    location: 'entry.1592317694',
    message: 'entry.680763528'
};

const getGoogleFormFieldId = (envKey, fallbackKey) => {
    return import.meta?.env?.[envKey] || DEFAULT_GOOGLE_FORM_FIELDS[fallbackKey] || '';
};

const normalizePhoneNumber = (value) => {
    const digits = String(value || '').replace(/\D/g, '');
    return digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
};

const buildPrefilledGoogleFormUrl = (baseUrl, data) => {
    if (!baseUrl) return '';

    const url = new URL(baseUrl);
    const fieldMap = [
        [getGoogleFormFieldId('VITE_GOOGLE_FORM_ENTRY_NAME', 'name'), data.name],
        [getGoogleFormFieldId('VITE_GOOGLE_FORM_ENTRY_PHONE', 'phone'), normalizePhoneNumber(data.phone)],
        [getGoogleFormFieldId('VITE_GOOGLE_FORM_ENTRY_EMAIL', 'email'), data.email],
        [getGoogleFormFieldId('VITE_GOOGLE_FORM_ENTRY_EVENT_TYPE', 'eventType'), data.eventType],
        [getGoogleFormFieldId('VITE_GOOGLE_FORM_ENTRY_LOCATION', 'location'), data.location],
        [getGoogleFormFieldId('VITE_GOOGLE_FORM_ENTRY_MESSAGE', 'message'), data.message]
    ];

    fieldMap.forEach(([entryId, value]) => {
        if (entryId && value) {
            url.searchParams.set(entryId, value);
        }
    });

    const dateEntryId = getGoogleFormFieldId('VITE_GOOGLE_FORM_ENTRY_DATE', 'date');
    if (dateEntryId && data.date) {
        url.searchParams.set(dateEntryId, data.date);
    } else if (data.date) {
        const [year, month, day] = data.date.split('-');
        const yearEntryId = import.meta?.env?.VITE_GOOGLE_FORM_ENTRY_DATE_YEAR;
        const monthEntryId = import.meta?.env?.VITE_GOOGLE_FORM_ENTRY_DATE_MONTH;
        const dayEntryId = import.meta?.env?.VITE_GOOGLE_FORM_ENTRY_DATE_DAY;

        if (yearEntryId && year) url.searchParams.set(yearEntryId, year);
        if (monthEntryId && month) url.searchParams.set(monthEntryId, String(Number(month)));
        if (dayEntryId && day) url.searchParams.set(dayEntryId, String(Number(day)));
    }

    return url.toString();
};

const buildGoogleFormPayload = (data) => {
    const payload = [];
    const fieldMap = [
        [getGoogleFormFieldId('VITE_GOOGLE_FORM_ENTRY_NAME', 'name'), data.name],
        [getGoogleFormFieldId('VITE_GOOGLE_FORM_ENTRY_PHONE', 'phone'), normalizePhoneNumber(data.phone)],
        [getGoogleFormFieldId('VITE_GOOGLE_FORM_ENTRY_EMAIL', 'email'), data.email],
        [getGoogleFormFieldId('VITE_GOOGLE_FORM_ENTRY_EVENT_TYPE', 'eventType'), data.eventType],
        [getGoogleFormFieldId('VITE_GOOGLE_FORM_ENTRY_LOCATION', 'location'), data.location],
        [getGoogleFormFieldId('VITE_GOOGLE_FORM_ENTRY_MESSAGE', 'message'), data.message]
    ];

    fieldMap.forEach(([entryId, value]) => {
        if (entryId && value) {
            payload.push([entryId, value]);
        }
    });

    const dateEntryId = getGoogleFormFieldId('VITE_GOOGLE_FORM_ENTRY_DATE', 'date');
    if (dateEntryId && data.date) {
        payload.push([dateEntryId, data.date]);
    } else if (data.date) {
        const [year, month, day] = data.date.split('-');
        const yearEntryId = import.meta?.env?.VITE_GOOGLE_FORM_ENTRY_DATE_YEAR;
        const monthEntryId = import.meta?.env?.VITE_GOOGLE_FORM_ENTRY_DATE_MONTH;
        const dayEntryId = import.meta?.env?.VITE_GOOGLE_FORM_ENTRY_DATE_DAY;

        if (yearEntryId && year) payload.push([yearEntryId, year]);
        if (monthEntryId && month) payload.push([monthEntryId, String(Number(month))]);
        if (dayEntryId && day) payload.push([dayEntryId, String(Number(day))]);
    }

    return payload;
};

const submitToGoogleForm = (baseUrl, data) => {
    const formResponseUrl = baseUrl.replace('/viewform', '/formResponse').split('?')[0];
    const payload = buildGoogleFormPayload(data);

    if (!payload.length) {
        throw new Error('Google Form field mapping is missing.');
    }

    const iframeName = `google-form-submit-${Date.now()}`;
    const iframe = document.createElement('iframe');
    iframe.name = iframeName;
    iframe.style.display = 'none';

    const form = document.createElement('form');
    form.method = 'POST';
    form.action = formResponseUrl;
    form.target = iframeName;
    form.style.display = 'none';

    payload.forEach(([name, value]) => {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = name;
        input.value = value;
        form.appendChild(input);
    });

    document.body.appendChild(iframe);
    document.body.appendChild(form);
    form.submit();

    window.setTimeout(() => {
        form.remove();
        iframe.remove();
    }, 2000);
};

const BookingForm = ({ preselectedService = '' }) => {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [submitError, setSubmitError] = useState('');
    const [lastSubmittedUrl, setLastSubmittedUrl] = useState('');
    const googleFormUrl = import.meta?.env?.VITE_GOOGLE_FORM_URL || DEFAULT_GOOGLE_FORM_URL;
    const isDev = import.meta?.env?.DEV;

    const onSubmit = async (data) => {
        try {
            setSubmitError('');

            if (!googleFormUrl) {
                throw new Error('Google Form is not configured (missing VITE_GOOGLE_FORM_URL).');
            }

            const prefilledUrl = buildPrefilledGoogleFormUrl(googleFormUrl, data);
            submitToGoogleForm(googleFormUrl, data);
            setLastSubmittedUrl(prefilledUrl);
            setIsSubmitted(true);
        } catch (err) {
            setSubmitError(err?.message || 'Failed to submit. Please try again.');
        }
    };

    const resetFlow = () => {
        setSubmitError('');
        setIsSubmitted(false);
        setLastSubmittedUrl('');
    };

    if (isSubmitted) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white p-8 rounded-2xl shadow-xl max-w-lg mx-auto text-center"
            >
                <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">Request Sent</h3>
                <p className="text-sm sm:text-base text-gray-600 mb-6 px-2">
                    Your details were sent from this website to Google Form directly. If you want to verify the exact response, you can still open the prefilled Google Form below.
                </p>

                {lastSubmittedUrl && (
                    <a
                        href={lastSubmittedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ripple btn-shine inline-flex items-center justify-center w-full bg-amber-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-amber-700 transition-colors"
                    >
                        <span className="btn-content">Open Prefilled Google Form</span>
                    </a>
                )}

                <button
                    onClick={resetFlow}
                    className="mt-4 w-full bg-zinc-100 text-zinc-800 px-6 py-2.5 rounded-lg font-semibold hover:bg-zinc-200 transition-colors"
                >
                    Fill Another Request
                </button>
            </motion.div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-8 rounded-2xl shadow-xl max-w-2xl mx-auto"
        >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 sm:space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                    {/* Name */}
                    <div>
                        <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Full Name</label>
                        <input
                            {...register("name", { required: "Name is required" })}
                            className="w-full px-4 py-2.5 sm:py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all text-sm sm:text-base"
                            placeholder="John Doe"
                        />
                        {errors.name && <span className="text-red-500 text-xs sm:text-sm mt-1">{errors.name.message}</span>}
                    </div>

                    {/* Phone */}
                    <div>
                        <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Phone Number</label>
                        <input
                            {...register("phone", {
                                required: "Phone number is required",
                                validate: (value) => {
                                    const digits = String(value || '').replace(/\D/g, '');
                                    const normalized = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
                                    return /^[6-9]\d{9}$/.test(normalized) || "Enter a valid Indian mobile number (10 digits)";
                                }
                            })}
                            className="w-full px-4 py-2.5 sm:py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all text-sm sm:text-base"
                            placeholder="8454063120 or +91 8454063120"
                        />
                        {errors.phone && <span className="text-red-500 text-xs sm:text-sm mt-1">{errors.phone.message}</span>}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Email */}
                    <div>
                        <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Email Address</label>
                        <input
                            type="email"
                            {...register("email", {
                                required: "Email is required",
                                pattern: { value: /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i, message: "Enter a valid email address" }
                            })}
                            className="w-full px-4 py-2.5 sm:py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all text-sm sm:text-base"
                            placeholder="john@example.com"
                        />
                        {errors.email && <span className="text-red-500 text-xs sm:text-sm mt-1">{errors.email.message}</span>}
                    </div>

                    {/* Event Type */}
                    <div>
                        <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Event Type</label>
                        <select
                            {...register("eventType", { required: "Please select an event type" })}
                            defaultValue={preselectedService}
                            className="w-full px-4 py-2.5 sm:py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all bg-white text-sm sm:text-base"
                        >
                            <option value="">Select Event Type...</option>
                            <option value="Wedding Decoration">Wedding Decoration</option>
                            <option value="Birthday Party">Birthday Party</option>
                            <option value="Corporate Event">Corporate Event</option>
                            <option value="Baby Shower">Baby Shower</option>
                            <option value="House Party">House Party</option>
                            <option value="Festival Decoration">Festival Decoration</option>
                        </select>
                        {errors.eventType && <span className="text-red-500 text-xs sm:text-sm mt-1">{errors.eventType.message}</span>}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Event Date */}
                    <div>
                        <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Event Date</label>
                        <input
                            type="date"
                            {...register("date", { required: "Date is required" })}
                            className="w-full px-4 py-2.5 sm:py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all text-sm sm:text-base"
                        />
                        {errors.date && <span className="text-red-500 text-xs sm:text-sm mt-1">{errors.date.message}</span>}
                    </div>

                    {/* Location */}
                    <div>
                        <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Event Location/City</label>
                        <input
                            {...register("location", { required: "Location is required" })}
                            className="w-full px-4 py-2.5 sm:py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all text-sm sm:text-base"
                            placeholder="City, Venue Name"
                        />
                        {errors.location && <span className="text-red-500 text-xs sm:text-sm mt-1">{errors.location.message}</span>}
                    </div>
                </div>

                {/* Message */}
                <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Additional Details</label>
                    <textarea
                        {...register("message")}
                        rows="4"
                        className="w-full px-4 py-2.5 sm:py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all resize-none text-sm sm:text-base"
                        placeholder="Tell us about your theme, color preferences, budget, etc."
                    ></textarea>
                </div>

                {submitError && (
                    <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                        {submitError}
                    </div>
                )}

                {isDev && (
                    <div className="text-[11px] text-zinc-500">
                        Debug: VITE_GOOGLE_FORM_URL = {googleFormUrl ? googleFormUrl : '(empty)'} | Prefill enabled = {import.meta?.env?.VITE_GOOGLE_FORM_ENTRY_NAME ? 'yes' : 'partial/no'}
                    </div>
                )}

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full bg-red-600 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:bg-red-700 hover:shadow-lg'
                        }`}
                >
                    {isSubmitting ? 'Submitting...' : 'Continue to Google Form'}
                </button>
            </form>
        </motion.div>
    );
};

export default BookingForm;
