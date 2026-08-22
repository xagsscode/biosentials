import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, CheckCircle, AlertCircle, Send } from 'lucide-react';
import { submitContactForm } from '../firebase/firestore';
import PageHero from '../components/PageHero';

const ENQUIRY_TYPES = [
  'Technology Development',
  'Clean Planting Materials',
  'Biological Solutions',
  'Food & Nutrition',
  'Biofactory',
  'Strategic Partnerships',
  'Programme Development',
  'Institutional Services',
  'Other',
];

const initialForm = {
  fullName: '',
  organisation: '',
  email: '',
  phone: '',
  enquiryType: '',
  message: '',
};

export default function ContactPage() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errors, setErrors] = useState({});

  function validate() {
    const errs = {};
    if (!form.fullName.trim()) errs.fullName = 'Full name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email address';
    if (!form.enquiryType) errs.enquiryType = 'Please select an enquiry type';
    if (!form.message.trim()) errs.message = 'Please include a message';
    return errs;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus('loading');
    try {
      await submitContactForm({
        ...form,
        submittedAt: new Date().toISOString(),
      });
      setStatus('success');
      setForm(initialForm);
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  }

  const field = (name, label, type = 'text', required = false) => (
    <div>
      <label htmlFor={name} className="block text-sm font-semibold text-gray-700 mb-1.5">
        {label}{required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <input
        id={name}
        type={type}
        value={form[name]}
        onChange={(e) => setForm((f) => ({ ...f, [name]: e.target.value }))}
        className={`w-full px-4 py-3 bg-white border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] transition-colors ${
          errors[name] ? 'border-red-400 bg-red-50' : 'border-gray-200'
        }`}
        aria-describedby={errors[name] ? `${name}-error` : undefined}
      />
      {errors[name] && (
        <p id={`${name}-error`} className="text-red-500 text-xs mt-1">{errors[name]}</p>
      )}
    </div>
  );

  return (
    <>
      <PageHero
        badge="Contact Us"
        title="Let's work together."
        description="Have a scientific, technological or commercial challenge? Talk to Biosentials about technology development, clean planting materials, biological solutions, food and nutrition innovation, Biofactory development or strategic partnerships."
      />

      <section className="py-20 bg-[#f8f6f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Contact info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-1 space-y-6"
            >
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <h3 className="font-display text-lg font-bold text-[#0f3d24] mb-5">
                  Biosentials Global Services Ltd
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-[#e8f5ee] rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                      <MapPin size={16} className="text-[#1a5c38]" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Address</p>
                      <p className="text-gray-700 text-sm leading-relaxed">
                        No. 254 Danhassan Street<br />
                        Off Zaria Road<br />
                        Kano, Kano State<br />
                        Nigeria
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-[#e8f5ee] rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Mail size={16} className="text-[#1a5c38]" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Email</p>
                      <a
                        href="mailto:biosentials@gmail.com"
                        className="text-[#1a5c38] text-sm font-medium hover:underline"
                      >
                        biosentials@gmail.com
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-5 border-t border-gray-100">
                  <p className="text-xs text-gray-500">
                    <span className="font-semibold">CAC Reg. No.:</span> 1303133
                  </p>
                </div>
              </div>

              {/* Enquiry types */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <h3 className="font-semibold text-[#0f3d24] mb-4 text-sm">We can help with:</h3>
                <ul className="space-y-2">
                  {ENQUIRY_TYPES.filter((t) => t !== 'Other').map((type) => (
                    <li key={type} className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1a5c38] flex-shrink-0" />
                      {type}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
                <h2 className="font-display text-2xl font-bold text-[#0f3d24] mb-2">
                  Partnership & Enquiry Form
                </h2>
                <p className="text-gray-500 text-sm mb-8">
                  All enquiries are reviewed by the Biosentials team. We aim to respond within 3 working days.
                </p>

                {status === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center"
                  >
                    <div className="w-16 h-16 bg-[#e8f5ee] rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle size={32} className="text-[#1a5c38]" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#0f3d24] mb-2">
                      Thank you for reaching out.
                    </h3>
                    <p className="text-gray-600 text-sm max-w-sm mx-auto">
                      Your enquiry has been received. The Biosentials team will review it and be
                      in touch within 3 working days.
                    </p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="mt-6 text-[#1a5c38] text-sm font-semibold hover:underline"
                    >
                      Send another enquiry
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      {field('fullName', 'Full Name', 'text', true)}
                      {field('organisation', 'Organisation / Company', 'text')}
                    </div>
                    <div className="grid sm:grid-cols-2 gap-5">
                      {field('email', 'Email Address', 'email', true)}
                      {field('phone', 'Phone Number', 'tel')}
                    </div>

                    {/* Enquiry type */}
                    <div>
                      <label htmlFor="enquiryType" className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Enquiry Type <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="enquiryType"
                        value={form.enquiryType}
                        onChange={(e) => setForm((f) => ({ ...f, enquiryType: e.target.value }))}
                        className={`w-full px-4 py-3 bg-white border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] transition-colors appearance-none ${
                          errors.enquiryType ? 'border-red-400 bg-red-50' : 'border-gray-200'
                        }`}
                      >
                        <option value="">Select enquiry type…</option>
                        {ENQUIRY_TYPES.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                      {errors.enquiryType && (
                        <p className="text-red-500 text-xs mt-1">{errors.enquiryType}</p>
                      )}
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Message <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        id="message"
                        rows={5}
                        value={form.message}
                        onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                        placeholder="Tell us about your project, challenge or partnership interest…"
                        className={`w-full px-4 py-3 bg-white border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] transition-colors resize-none ${
                          errors.message ? 'border-red-400 bg-red-50' : 'border-gray-200'
                        }`}
                      />
                      {errors.message && (
                        <p className="text-red-500 text-xs mt-1">{errors.message}</p>
                      )}
                    </div>

                    {status === 'error' && (
                      <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl">
                        <AlertCircle size={16} className="text-red-500 flex-shrink-0" />
                        <p className="text-red-700 text-sm">
                          Something went wrong. Please try again or email us directly at biosentials@gmail.com.
                        </p>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#1a5c38] text-white font-semibold rounded-full hover:bg-[#0f3d24] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {status === 'loading' ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Sending…
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          Send Enquiry
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
