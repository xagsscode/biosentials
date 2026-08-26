import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, AlertCircle, Send } from 'lucide-react';
import { submitContactForm } from '../firebase/firestore';
import PageHero from '../components/PageHero';

const ENQUIRY_TYPES = [
  'General Enquiry',
  'Technology Development',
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
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('idle');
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
    if (Object.keys(errs).length) { setErrors(errs); return; }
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

      <section className="py-20 bg-[#f8f6f0]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
          >
            <div className="bg-[#0f3d24] px-8 py-8">
              <h2 className="font-display text-2xl font-bold text-white mb-2">
                Send Us an Enquiry
              </h2>
              <p className="text-green-200 text-sm leading-relaxed">
                All enquiries are reviewed by the Biosentials team. We aim to respond within 3 working days.
              </p>
            </div>

            <div className="p-8">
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
                      <input id="fullName" type="text" value={form.fullName}
                        onChange={e => setForm(f => ({ ...f, fullName: e.target.value }))}
                        className={inputClass('fullName')} />
                      {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
                    </div>
                    <div>
                      <label htmlFor="organisation" className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Organisation
                      </label>
                      <input id="organisation" type="text" value={form.organisation}
                        onChange={e => setForm(f => ({ ...f, organisation: e.target.value }))}
                        className={inputClass('organisation')} />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input id="email" type="email" value={form.email}
                        onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                        className={inputClass('email')} />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Phone Number
                      </label>
                      <input id="phone" type="tel" value={form.phone}
                        onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                        className={inputClass('phone')} />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="enquiryType" className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Enquiry Type <span className="text-red-500">*</span>
                    </label>
                    <select id="enquiryType" value={form.enquiryType}
                      onChange={e => setForm(f => ({ ...f, enquiryType: e.target.value }))}
                      className={inputClass('enquiryType')}>
                      <option value="">Select enquiry type…</option>
                      {ENQUIRY_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                    {errors.enquiryType && <p className="text-red-500 text-xs mt-1">{errors.enquiryType}</p>}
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
                    <textarea id="message" rows={6} value={form.message}
                      onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                      placeholder="Tell us about your project, challenge or partnership interest…"
                      className={`${inputClass('message')} resize-none`} />
                    {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                  </div>

                  {status === 'error' && (
                    <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl">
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
