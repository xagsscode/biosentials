import { useSearchParams } from 'react-router-dom';
import { COMPANY_ADDRESS } from '../site';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, AlertCircle, Send } from 'lucide-react';
import { submitContactForm } from '../firebase/firestore';
import PageHero from '../components/PageHero';

const ENQUIRY_TYPES = [
  'General Enquiry',
  'Technology Development',
  'Brazil–Africa Technology Gateway',
  'Biotechnology',
  'Clean Planting Materials',
  'Biological Solutions',
  'Food & Nutrition',
  'Biofactory',
  'Training & Human Capital Development',
  'Programme Development',
  'Strategic Partnership',
  'Institutional Services',
  'Other',
];

const initialForm = {
  fullName: '',
  organisation: '',
  email: '',
  phone: '',
  enquiryType: '',
  subject: '',
  message: '',
};

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState(() => {
    const gateway = searchParams.get('gateway');
    if (!['opportunities', 'technology-request'].includes(gateway)) return initialForm;
    return {
      ...initialForm,
      enquiryType: 'Brazil–Africa Technology Gateway',
      subject: gateway === 'technology-request'
        ? 'Brazil–Africa Gateway: Technology request'
        : 'Brazil–Africa Gateway: Explore opportunities',
    };
  });
  const [status, setStatus] = useState('idle');
  const [errors, setErrors] = useState({});

  function validate() {
    const errs = {};
    if (!form.fullName.trim()) errs.fullName = 'Full name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errs.email = 'Enter a valid email address';
    if (!form.enquiryType) errs.enquiryType = 'Please select an enquiry type';
    if (!form.message.trim()) errs.message = 'Please include a message';
    return errs;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      document.getElementById(Object.keys(errs)[0])?.focus();
      return;
    }
    setErrors({});
    setStatus('loading');
    try {
      await submitContactForm({ ...form, submittedAt: new Date().toISOString() });
      setStatus('success');
      setForm(initialForm);
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  }

  const inputClass = (name) =>
    `w-full px-4 py-3 bg-white border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] transition-colors ${
      errors[name] ? 'border-red-400 bg-red-50' : 'border-gray-200'
    }`;

  return (
    <>
      <PageHero
        badge="Contact Us"
        title="Let's Work Together."
        description="Have a scientific, technological, commercial or partnership challenge? Tell us about it and our team will get back to you."
      />

      <section className="py-14 sm:py-20 bg-[#f8f6f0]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <div className="rounded-2xl border border-green-900/10 bg-white p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-[#0f3d24] mb-2">Find us in Kano</h2>
            <address className="not-italic text-gray-600 leading-relaxed">{COMPANY_ADDRESS}</address>
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(COMPANY_ADDRESS)}`} target="_blank" rel="noreferrer" className="inline-flex mt-4 text-sm font-semibold text-[#1a5c38] underline underline-offset-4">View location on Google Maps</a>
          </div>
        </div>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
          >
            <div className="bg-[#0f3d24] px-5 sm:px-8 py-8">
              <h2 className="font-display text-2xl font-bold text-white mb-2">
                Send Us an Enquiry
              </h2>
              <p className="text-green-200 text-sm leading-relaxed">
                All enquiries are reviewed by the Biosentials team. We aim to respond within 3 working days.
              </p>
            </div>

            <div className="p-5 sm:p-8">
              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  role="status" className="py-12 text-center"
                >
                  <div className="w-16 h-16 bg-[#e8f5ee] rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={32} className="text-[#1a5c38]" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#0f3d24] mb-2">
                    Thank you. Your enquiry has been received.
                  </h3>
                  <p className="text-gray-600 text-sm max-w-sm mx-auto">
                    Our team will review your message and get back to you.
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
                    <div>
                      <label htmlFor="fullName" className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input id="fullName" autoComplete="name" required aria-invalid={!!errors.fullName} aria-describedby={errors.fullName ? "fullName-error" : undefined} type="text" value={form.fullName}
                        onChange={e => setForm(f => ({ ...f, fullName: e.target.value }))}
                        className={inputClass('fullName')} />
                      {errors.fullName && <p id="fullName-error" role="alert" className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
                    </div>
                    <div>
                      <label htmlFor="organisation" className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Organisation
                      </label>
                      <input id="organisation" autoComplete="organization" type="text" value={form.organisation}
                        onChange={e => setForm(f => ({ ...f, organisation: e.target.value }))}
                        className={inputClass('organisation')} />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input id="email" autoComplete="email" required aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} type="email" value={form.email}
                        onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                        className={inputClass('email')} />
                      {errors.email && <p id="email-error" role="alert" className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Phone Number
                      </label>
                      <input id="phone" autoComplete="tel" type="tel" value={form.phone}
                        onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                        className={inputClass('phone')} />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="enquiryType" className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Enquiry Type <span className="text-red-500">*</span>
                    </label>
                    <select id="enquiryType" required aria-invalid={!!errors.enquiryType} aria-describedby={errors.enquiryType ? "enquiryType-error" : undefined} value={form.enquiryType}
                      onChange={e => setForm(f => ({ ...f, enquiryType: e.target.value }))}
                      className={inputClass('enquiryType')}>
                      <option value="">Select enquiry type…</option>
                      {ENQUIRY_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                    {errors.enquiryType && <p id="enquiryType-error" role="alert" className="text-red-500 text-xs mt-1">{errors.enquiryType}</p>}
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Subject
                    </label>
                    <input id="subject" type="text" value={form.subject}
                      onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                      placeholder="Brief subject line…"
                      className={inputClass('subject')} />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea id="message" required aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} rows={6} value={form.message}
                      onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                      placeholder="Tell us about your project, challenge or partnership interest…"
                      className={`${inputClass('message')} resize-none`} />
                    {errors.message && <p id="message-error" role="alert" className="text-red-500 text-xs mt-1">{errors.message}</p>}
                  </div>

                  {status === 'error' && (
                    <div role="alert" className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl">
                      <AlertCircle size={16} className="text-red-500 flex-shrink-0" />
                      <p className="text-red-700 text-sm">
                        Something went wrong. Please try again.
                      </p>
                    </div>
                  )}

                  <button type="submit" disabled={status === 'loading'}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#1a5c38] text-white font-semibold rounded-full hover:bg-[#0f3d24] transition-colors disabled:opacity-60 disabled:cursor-not-allowed">
                    {status === 'loading' ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <><Send size={16} /> Send Enquiry</>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
