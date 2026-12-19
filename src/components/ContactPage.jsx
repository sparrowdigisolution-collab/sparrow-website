import React, { useState, useEffect, useRef } from 'react';
import HCaptcha from '@hcaptcha/react-hcaptcha';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Loader2 } from 'lucide-react';

// Web3Forms' free hCaptcha site key: Web3Forms verifies the token server-side.
const HCAPTCHA_SITE_KEY = '50b2fe65-b00b-4b9e-ad62-3ba471098be2';
import confetti from 'canvas-confetti';
import { PolicyModal } from './Footer';
import { WEB3FORMS_KEY } from '../config/forms';

export default function ContactPage({ isOpen, onClose, initialService = '', footer = null }) {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    jobTitle: initialService || 'Meta & Google Ads Strategy',
    email: '',
    phoneNumber: '',
    captchaVerified: false,
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [captchaToken, setCaptchaToken] = useState('');
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [errorDetail, setErrorDetail] = useState('');
  const captchaRef = useRef(null);

  useEffect(() => {
    if (initialService) {
      setFormData(prev => ({ ...prev, jobTitle: initialService }));
    }
  }, [initialService]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : name === 'phoneNumber' ? value.replace(/[^\d\s]/g, '').slice(0, 12) : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.companyName.trim()) newErrors.companyName = 'Company name is required';
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    const phoneDigits = formData.phoneNumber.replace(/\D/g, '');
    if (!phoneDigits) {
      newErrors.phoneNumber = 'Phone number is required';
    } else if (!/^[6-9]\d{9}$/.test(phoneDigits)) {
      newErrors.phoneNumber = 'Please enter a valid 10-digit mobile number';
    }

    if (!captchaToken) {
      newErrors.captchaVerified = 'Please complete the "I am human" check';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setStatus('loading');

    // Build Structured Email Body Format for sparrowdigisolution@gmail.com
    const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

    const formattedMessage = `
==================================================
  SPARROW IT & DIGITAL SOLUTIONS - NEW LEAD INQUIRY
==================================================

📋 CLIENT CONTACT DETAILS:
--------------------------------------------------
• Full Name:     ${formData.fullName}
• Company Name:  ${formData.companyName}
• Email Address: ${formData.email}
• Phone Number:  +91 ${formData.phoneNumber}

🎯 SELECTED SERVICE REQUIREMENT:
--------------------------------------------------
• Service Needed: ${formData.jobTitle}

📅 SUBMISSION INFO:
--------------------------------------------------
• Received Date & Time: ${timestamp} (IST)

==================================================
  Dispatched automatically from Sparrow Website
==================================================
    `.trim();

    try {
      // Send formatted payload via Web3Forms API
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          to_email: 'sparrowdigisolution@gmail.com',
          subject: `🚨 New Lead: ${formData.fullName} - ${formData.jobTitle}`,
          from_name: 'Sparrow IT & Digital Solutions Website',
          name: formData.fullName,
          email: formData.email,
          message: formattedMessage,
          'h-captcha-response': captchaToken,
        }),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok || result.success !== true) {
        throw new Error(result.message || `Request failed (${res.status})`);
      }
    } catch (err) {
      // Never show success for a lead that was not delivered.
      console.error('Contact form delivery failed:', err);
      setErrorDetail(err && err.message ? String(err.message).slice(0, 200) : 'Network error');
      setStatus('error');
      // A token is single-use: require a fresh check before retrying.
      captchaRef.current?.resetCaptcha();
      setCaptchaToken('');
      return;
    }

    setStatus('success');
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#c9973a', '#c9973a', '#c9973a', '#1a110a'],
      });
    } catch (err) {
      console.log('Confetti trigger');
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      companyName: '',
      jobTitle: 'Meta & Google Ads Strategy',
      email: '',
      phoneNumber: '',
      captchaVerified: false,
    });
    setStatus('idle');
    setErrors({});
    setCaptchaToken('');
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-40 pt-24 bg-[#f6efe2] text-slate-900 overflow-y-auto w-full"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 15 }}
        transition={{ duration: 0.25, ease: 'easeInOut' }}
      >


        {/* Content Container */}
        <main className="max-w-5xl mx-auto w-full px-4 sm:px-6 pt-6 sm:pt-10 pb-16 sm:pb-20">
          {status === 'success' ? (
            <motion.div
              className="bg-white p-6 sm:p-12 rounded-3xl shadow-xl border border-blue-100 text-center max-w-lg mx-auto space-y-6 my-6"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <div className="w-16 h-16 rounded-full bg-blue-50 text-[#c9973a] border border-blue-200 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <h4 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Thank You!</h4>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  Your structured inquiry report has been dispatched automatically to <span className="font-bold text-slate-900">sparrowdigisolution@gmail.com</span>. Our team will contact you shortly, <span className="font-bold text-slate-900">{formData.fullName}</span>.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100 text-left space-y-1.5 text-xs text-slate-700">
                <div><span className="text-slate-500">Contact Email:</span> <span className="font-semibold text-slate-900">{formData.email}</span></div>
                <div><span className="text-slate-500">Phone Number:</span> <span className="font-semibold text-slate-900">+91 {formData.phoneNumber}</span></div>
                <div><span className="text-slate-500">Requirement:</span> <span className="font-semibold text-slate-900">{formData.jobTitle}</span></div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  onClick={handleReset}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-slate-100 border border-slate-300 text-slate-700 hover:text-slate-950 font-semibold text-xs transition-all cursor-pointer"
                >
                  Submit Another Request
                </button>
                <button
                  onClick={onClose}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#c9973a] hover:bg-[#c9973a] text-[#1a110a] font-bold text-xs transition-all shadow-md cursor-pointer"
                >
                  Return to Website
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
              {/* Left Column */}
              <div className="lg:col-span-5 space-y-3 sm:space-y-4 pt-2 text-left">
                <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.08]">
                  We want to hear from you
                </h2>

                <p className="text-slate-600 text-sm sm:text-lg leading-relaxed font-normal">
                  Please fill out the form below, and we will get back to you as soon as possible.
                </p>
              </div>

              {/* Right Column Form */}
              <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-4 text-left">
                {/* Full name * */}
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1.5">
                    Full name <span className="text-blue-600">*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-white border rounded-xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-xs cursor-text ${
                      errors.fullName ? 'border-red-500' : 'border-blue-200'
                    }`}
                  />
                  {errors.fullName && <p className="text-red-500 text-xs mt-1 font-semibold">{errors.fullName}</p>}
                </div>

                {/* Company name * */}
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1.5">
                    Company name <span className="text-blue-600">*</span>
                  </label>
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-white border rounded-xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-xs cursor-text ${
                      errors.companyName ? 'border-red-500' : 'border-blue-200'
                    }`}
                  />
                  {errors.companyName && <p className="text-red-500 text-xs mt-1 font-semibold">{errors.companyName}</p>}
                </div>

                {/* Job title / Requirement * */}
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1.5">
                    Job title / Requirement <span className="text-blue-600">*</span>
                  </label>
                  <select
                    name="jobTitle"
                    value={formData.jobTitle}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-blue-200 rounded-xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-xs cursor-pointer"
                  >
                    <option value="Meta Ads (Facebook & Instagram Ads)">Meta Ads (Facebook &amp; Instagram Ads)</option>
                    <option value="Google Ads & PPC Marketing">Google Ads &amp; PPC Marketing</option>
                    <option value="Custom Web Application Development">Custom Web Application Development</option>
                    <option value="Mobile App Development (Android & iOS)">Mobile App Development (Android &amp; iOS)</option>
                    <option value="Custom Software & Enterprise Apps">Custom Software &amp; Enterprise Apps</option>
                    <option value="Full Digital Marketing Strategy">Full Digital Marketing Strategy</option>
                  </select>
                </div>

                {/* Email * */}
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1.5">
                    Email <span className="text-blue-600">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-white border rounded-xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-xs cursor-text ${
                      errors.email ? 'border-red-500' : 'border-blue-200'
                    }`}
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1 font-semibold">{errors.email}</p>}
                </div>

                {/* Phone number * */}
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1.5">
                    Phone number <span className="text-blue-600">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <div className="absolute left-3 flex items-center gap-1 text-xs text-slate-700 font-semibold pointer-events-none border-r border-slate-300 pr-2">
                      <span className="text-sm">🇮🇳</span>
                      <span>+91</span>
                    </div>
                    <input
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleChange}
                      placeholder="84214 77238"
                      className={`w-full pl-20 pr-4 py-3 bg-white border rounded-xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-xs cursor-text ${
                        errors.phoneNumber ? 'border-red-500' : 'border-blue-200'
                      }`}
                    />
                  </div>
                  {errors.phoneNumber && <p className="text-red-500 text-xs mt-1 font-semibold">{errors.phoneNumber}</p>}
                </div>

                {/* Please verify your request. * */}
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1.5">
                    Please verify you are human <span className="text-blue-600">*</span>
                  </label>
                  <HCaptcha
                    ref={captchaRef}
                    sitekey={HCAPTCHA_SITE_KEY}
                    reCaptchaCompat={false}
                    onVerify={(token) => {
                      setCaptchaToken(token);
                      setErrors((prev) => ({ ...prev, captchaVerified: '' }));
                    }}
                    onExpire={() => setCaptchaToken('')}
                    onError={() => setCaptchaToken('')}
                  />
                  {errors.captchaVerified && (
                    <p className="text-red-500 text-xs mt-1 font-semibold">{errors.captchaVerified}</p>
                  )}
                </div>

                {/* Privacy Disclaimer */}
                <p className="text-[11px] text-slate-500 leading-relaxed pt-1">
                  Sparrow needs the contact information you provide to us to contact you about our products and services. To learn more, review our <button type="button" onClick={() => setShowPrivacy(true)} className="text-[#9a6b17] underline underline-offset-2 font-semibold hover:text-[#1a110a] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b8862b]/50 rounded">Privacy Policy</button>.
                </p>

                {status === 'error' && (
                  <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                    <p className="font-semibold">Sorry, your message could not be sent.</p>
                    <p className="mt-1 text-red-700">
                      Please try again, or reach us directly on{' '}
                      <a href="https://wa.me/918421477238" target="_blank" rel="noopener noreferrer" className="underline font-semibold">WhatsApp / call 8421477238</a>{' '}
                      or <a href="mailto:sparrowdigisolution@gmail.com" className="underline font-semibold">sparrowdigisolution@gmail.com</a>.
                    </p>
                    {errorDetail && (
                      <p className="mt-2 text-xs text-red-600/80 break-words">Reason: {errorDetail}</p>
                    )}
                  </div>
                )}

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#c9973a] hover:bg-[#c9973a] text-[#1a110a] font-bold text-sm tracking-wide shadow-md shadow-blue-500/20 transition-all disabled:opacity-70 cursor-pointer"
                  >
                    {status === 'loading' ? (
                      <span className="flex items-center justify-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending Message...</span>
                      </span>
                    ) : (
                      'Submit'
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}
        </main>

        {/* Full site footer */}
        {footer}
        <PolicyModal policy={showPrivacy ? 'privacy' : null} onClose={() => setShowPrivacy(false)} />
      </motion.div>
    </AnimatePresence>
  );
}
