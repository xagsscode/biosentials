import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Upload, CheckCircle,
  AlertCircle, Plus, Trash2, ArrowRight, X,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import { StaggerGroup, StaggerItem } from '../components/MotionPrimitives';
import { EASE_OUT_EXPO, VIEWPORT_ONCE } from '../components/motion-constants';
import { addDocument } from '../firebase/firestore';
import { uploadFile } from '../firebase/storage';

const EXPERTISE_OPTIONS = [
  'Biotechnology', 'Plant Biotechnology', 'Tissue Culture', 'Microbiology',
  'Molecular Biology', 'Agronomy', 'Agriculture', 'Soil Science', 'Food Science',
  'Nutrition', 'Animal Science', 'Veterinary Science', 'Climate-Smart Agriculture',
  'Biological Inputs', 'Feed & Biomass', 'Circular Bioeconomy', 'Environmental Science',
  'Engineering', 'Technology', 'Software & Data', 'Research & Development',
  'Product Development', 'Technology Commercialisation', 'Business Development',
  'Entrepreneurship', 'Training & Capacity Development', 'Programme Management',
  'Monitoring & Evaluation', 'Finance & Administration', 'Communications', 'Policy', 'Other',
];

const QUALIFICATION_OPTIONS = [
  'PhD / Doctorate', "MSc / Master's Degree", "BSc / Bachelor's Degree",
  'HND / Higher National Diploma', 'Professional Certificate', 'Postdoctoral', 'Other',
];

const YEARS_EXP_OPTIONS = [
  'Less than 1 year', '1–3 years', '3–5 years', '5–10 years', '10–15 years', '15–20 years', '20+ years',
];

const AVAILABILITY_OPTIONS = [
  'Full-time', 'Part-time', 'Short-term Consultancy', 'Project-based', 'Contract', 'Remote', 'On-site', 'Hybrid',
];

const ENGAGEMENT_OPTIONS = [
  'Research', 'Consultancy', 'Training', 'Technical Assignment',
  'Programme Implementation', 'Product Development', 'Commercialisation', 'Partnership', 'Other',
];

const expertiseCategories = [
  { icon: '🔬', label: 'Biotechnology specialists' },
  { icon: '🌿', label: 'Plant scientists & agronomists' },
  { icon: '🧬', label: 'Molecular & microbiologists' },
  { icon: '🍎', label: 'Food scientists & nutritionists' },
  { icon: '🐄', label: 'Animal & veterinary scientists' },
  { icon: '🌍', label: 'Environmental & soil scientists' },
  { icon: '💻', label: 'Data scientists & engineers' },
  { icon: '📈', label: 'Business development & commercialisation' },
  { icon: '🎓', label: 'Trainers & capacity development experts' },
  { icon: '🔎', label: 'M&E & programme specialists' },
  { icon: '💼', label: 'Researchers, consultants & project managers' },
  { icon: '🏦', label: 'Finance & administrative specialists' },
];

const emptyQualification = { degree: '', institution: '', field: '', year: '' };

const initialForm = {
  fullName: '', email: '', phone: '', country: '', city: '',
  professionalTitle: '', primaryExpertise: '', secondaryExpertise: '',
  yearsExperience: '', organisation: '', currentPosition: '',
  qualifications: [{ ...emptyQualification }],
  professionalSummary: '', keySkills: '',
  availability: [], preferredEngagement: [],
  linkedin: '', website: '', googleScholar: '', orcid: '',
  consent: false,
  primaryExpertiseOther: '', secondaryExpertiseOther: '',
};

export default function JoinExpertsPage() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [cvFile, setCvFile] = useState(null);
  const [cvError, setCvError] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef(null);

  function setField(name, value) {
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(e => ({ ...e, [name]: '' }));
  }

  function toggleMulti(field, value) {
    setForm(f => ({
      ...f,
      [field]: f[field].includes(value)
        ? f[field].filter(v => v !== value)
        : [...f[field], value],
    }));
  }

  function addQualification() {
    setForm(f => ({ ...f, qualifications: [...f.qualifications, { ...emptyQualification }] }));
  }

  function removeQualification(idx) {
    setForm(f => ({ ...f, qualifications: f.qualifications.filter((_, i) => i !== idx) }));
  }

  function updateQualification(idx, key, value) {
    setForm(f => {
      const updated = [...f.qualifications];
      updated[idx] = { ...updated[idx], [key]: value };
      return { ...f, qualifications: updated };
    });
    if (idx === 0 && key === 'degree' && errors.highestQualification) {
      setErrors(e => ({ ...e, highestQualification: '' }));
    }
  }

  function processCvFile(file) {
    if (!file) return;
    const allowed = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ];
    const hasAllowedExt = /\.(pdf|doc|docx)$/i.test(file.name);
    if (!allowed.includes(file.type) && !hasAllowedExt) {
      setCvError('Please upload a PDF, DOC, or DOCX file.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setCvError('File must be 5 MB or smaller.');
      return;
    }
    setCvError('');
    setCvFile(file);
  }

  function handleCvChange(e) {
    processCvFile(e.target.files?.[0]);
  }

  function handleDrop(e) {
    e.preventDefault();
    setIsDragging(false);
    processCvFile(e.dataTransfer.files?.[0]);
  }

  function validate() {
    const errs = {};
    if (!form.fullName.trim()) errs.fullName = 'Full name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errs.email = 'Enter a valid email address';
    if (!form.country.trim()) errs.country = 'Country is required';
    if (!form.yearsExperience) errs.yearsExperience = 'Please select years of experience';
    if (!form.primaryExpertise) errs.primaryExpertise = 'Please select your primary area of expertise';
    if (!form.qualifications[0]?.degree) errs.highestQualification = 'Please select your highest qualification';
    if (!form.consent) errs.consent = 'You must provide consent to submit';
    return errs;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      const firstErrorId = Object.keys(errs)[0];
      const el = document.getElementById(firstErrorId);
      el?.focus();
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    setErrors({});
    setStatus('loading');

    let cvUrl = '';
    let cvFileName = '';
    try {
      if (cvFile) {
        const path = `experts/cvs/${Date.now()}_${cvFile.name.replace(/\s+/g, '_')}`;
        cvUrl = await uploadFile(cvFile, path, setUploadProgress);
        cvFileName = cvFile.name;
      }

      const primaryExp = form.primaryExpertise === 'Other'
        ? form.primaryExpertiseOther.trim() || 'Other'
        : form.primaryExpertise;
      const secondaryExp = form.secondaryExpertise === 'Other'
        ? form.secondaryExpertiseOther.trim() || 'Other'
        : form.secondaryExpertise;

      await addDocument('experts', {
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        country: form.country.trim(),
        city: form.city.trim(),
        professionalTitle: form.professionalTitle.trim(),
        primaryExpertise: primaryExp,
        secondaryExpertise: secondaryExp,
        yearsExperience: form.yearsExperience,
        highestQualification: form.qualifications[0]?.degree || '',
        organisation: form.organisation.trim(),
        currentPosition: form.currentPosition.trim(),
        qualifications: form.qualifications,
        professionalSummary: form.professionalSummary.trim(),
        keySkills: form.keySkills.trim(),
        availability: form.availability,
        preferredEngagement: form.preferredEngagement,
        linkedin: form.linkedin.trim(),
        website: form.website.trim(),
        googleScholar: form.googleScholar.trim(),
        orcid: form.orcid.trim(),
        cvUrl,
        cvFileName,
        status: 'New',
        submittedAt: new Date().toISOString(),
      });
      setForm(initialForm);
      setCvFile(null);
      setUploadProgress(0);
      if (fileInputRef.current) fileInputRef.current.value = '';
      setStatus('success');
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  }

  const inputClass = (name) =>
    `w-full px-4 py-3 bg-white border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] transition-colors ${
      errors[name] ? 'border-red-400 bg-red-50' : 'border-gray-200'
    }`;

  const sectionHead = (title, subtitle) => (
    <div className="mb-6">
      <h3 className="font-display text-lg font-bold text-[#0f3d24]">{title}</h3>
      {subtitle && <p className="text-gray-500 text-sm mt-1">{subtitle}</p>}
    </div>
  );

  return (
    <>
      <PageHero
        badge="Join Our Experts"
        title="Bring Your Expertise to Technology Development and Transfer"
        description="Contribute scientific expertise to opportunity assessment, technology development, validation, know-how transfer and implementation. We welcome professionals who can strengthen operator readiness, quality capability and independently operated African enterprises."
      />

      {/* Who We're Looking For */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="text-center mb-14"
          >
            <span className="inline-block px-4 py-1.5 bg-[#1a5c38]/10 text-[#1a5c38] font-mono text-xs font-semibold rounded-full tracking-wider uppercase mb-4">
              Who We Are Looking For
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0f3d24] mb-4">
              Experts across the science and innovation spectrum.
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We are not limited to any single discipline. If your expertise intersects with our work in
              biotechnology, agrifood, technology development, commercialisation or sustainable development,
              we want to hear from you.
            </p>
          </motion.div>

          <StaggerGroup staggerDelay={0.04} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {expertiseCategories.map((cat) => (
              <StaggerItem
                key={cat.label}
                className="flex items-center gap-3 p-4 bg-[#f8f6f0] rounded-xl border border-gray-100 hover:border-[#1a5c38]/30 hover:shadow-sm transition-all"
              >
                <span className="text-xl" aria-hidden="true">{cat.icon}</span>
                <p className="text-gray-700 text-sm font-medium">{cat.label}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
          <p className="text-center text-gray-500 text-sm mt-6">
            This list is not exhaustive. All relevant professionals are welcome to register.
          </p>
        </div>
      </section>

      {/* Registration Form */}
      <section className="py-20 bg-[#f8f6f0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
          >
            <div className="bg-[#0f3d24] px-6 sm:px-8 py-8">
              <h2 className="font-display text-2xl font-bold text-white mb-2">
                Register as a Biosentials Expert
              </h2>
              <p className="text-green-200 text-sm leading-relaxed">
                Complete the form below to submit your professional profile for consideration for relevant
                projects, programmes, research activities, technical assignments and partnerships.
              </p>
            </div>

            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                role="status"
                className="py-16 px-8 text-center"
              >
                <div className="w-16 h-16 bg-[#e8f5ee] rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={32} className="text-[#1a5c38]" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#0f3d24] mb-2">
                  Thank you for registering.
                </h3>
                <p className="text-gray-600 text-sm max-w-sm mx-auto">
                  Your professional profile has been received. Our team will review it and reach out
                  when relevant opportunities arise.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="mt-6 text-[#1a5c38] text-sm font-semibold hover:underline"
                >
                  Submit another expert profile
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8 space-y-10">

                {/* ── Personal Information ── */}
                <div>
                  {sectionHead('Personal Information')}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="fullName" className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        autoComplete="name"
                        required
                        aria-invalid={!!errors.fullName}
                        aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                        value={form.fullName}
                        onChange={e => setField('fullName', e.target.value)}
                        className={inputClass('fullName')}
                        placeholder="Dr. Aisha Mohammed"
                      />
                      {errors.fullName && <p id="fullName-error" role="alert" className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        required
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        value={form.email}
                        onChange={e => setField('email', e.target.value)}
                        className={inputClass('email')}
                        placeholder="you@example.com"
                      />
                      {errors.email && <p id="email-error" role="alert" className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-1.5">Phone Number</label>
                      <input
                        id="phone"
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={e => setField('phone', e.target.value)}
                        className={inputClass('phone')}
                        placeholder="+234 800 000 0000"
                      />
                    </div>
                    <div>
                      <label htmlFor="country" className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Country <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="country"
                        type="text"
                        autoComplete="country-name"
                        required
                        aria-invalid={!!errors.country}
                        aria-describedby={errors.country ? 'country-error' : undefined}
                        value={form.country}
                        onChange={e => setField('country', e.target.value)}
                        className={inputClass('country')}
                        placeholder="Nigeria"
                      />
                      {errors.country && <p id="country-error" role="alert" className="text-red-500 text-xs mt-1">{errors.country}</p>}
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="city" className="block text-sm font-semibold text-gray-700 mb-1.5">City / Location</label>
                      <input
                        id="city"
                        type="text"
                        value={form.city}
                        onChange={e => setField('city', e.target.value)}
                        className={inputClass('city')}
                        placeholder="Kano"
                      />
                    </div>
                  </div>
                </div>

                {/* ── Professional Information ── */}
                <div className="border-t border-gray-100 pt-10">
                  {sectionHead('Professional Information')}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="professionalTitle" className="block text-sm font-semibold text-gray-700 mb-1.5">Professional Title</label>
                      <input
                        id="professionalTitle"
                        type="text"
                        value={form.professionalTitle}
                        onChange={e => setField('professionalTitle', e.target.value)}
                        className={inputClass('professionalTitle')}
                        placeholder="Senior Research Scientist"
                      />
                    </div>
                    <div>
                      <label htmlFor="yearsExperience" className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Years of Experience <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="yearsExperience"
                        required
                        aria-invalid={!!errors.yearsExperience}
                        aria-describedby={errors.yearsExperience ? 'yearsExperience-error' : undefined}
                        value={form.yearsExperience}
                        onChange={e => setField('yearsExperience', e.target.value)}
                        className={inputClass('yearsExperience')}
                      >
                        <option value="">Select…</option>
                        {YEARS_EXP_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                      {errors.yearsExperience && <p id="yearsExperience-error" role="alert" className="text-red-500 text-xs mt-1">{errors.yearsExperience}</p>}
                    </div>
                    <div>
                      <label htmlFor="primaryExpertise" className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Primary Area of Expertise <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="primaryExpertise"
                        required
                        aria-invalid={!!errors.primaryExpertise}
                        aria-describedby={errors.primaryExpertise ? 'primaryExpertise-error' : undefined}
                        value={form.primaryExpertise}
                        onChange={e => setField('primaryExpertise', e.target.value)}
                        className={inputClass('primaryExpertise')}
                      >
                        <option value="">Select…</option>
                        {EXPERTISE_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                      {errors.primaryExpertise && <p id="primaryExpertise-error" role="alert" className="text-red-500 text-xs mt-1">{errors.primaryExpertise}</p>}
                    </div>
                    {form.primaryExpertise === 'Other' && (
                      <div>
                        <label htmlFor="primaryExpertiseOther" className="block text-sm font-semibold text-gray-700 mb-1.5">Specify Primary Expertise</label>
                        <input
                          id="primaryExpertiseOther"
                          type="text"
                          value={form.primaryExpertiseOther}
                          onChange={e => setField('primaryExpertiseOther', e.target.value)}
                          className={inputClass('primaryExpertiseOther')}
                          placeholder="Please specify…"
                        />
                      </div>
                    )}
                    <div>
                      <label htmlFor="secondaryExpertise" className="block text-sm font-semibold text-gray-700 mb-1.5">Secondary Area of Expertise</label>
                      <select
                        id="secondaryExpertise"
                        value={form.secondaryExpertise}
                        onChange={e => setField('secondaryExpertise', e.target.value)}
                        className={inputClass('secondaryExpertise')}
                      >
                        <option value="">Select (optional)…</option>
                        {EXPERTISE_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                    </div>
                    {form.secondaryExpertise === 'Other' && (
                      <div>
                        <label htmlFor="secondaryExpertiseOther" className="block text-sm font-semibold text-gray-700 mb-1.5">Specify Secondary Expertise</label>
                        <input
                          id="secondaryExpertiseOther"
                          type="text"
                          value={form.secondaryExpertiseOther}
                          onChange={e => setField('secondaryExpertiseOther', e.target.value)}
                          className={inputClass('secondaryExpertiseOther')}
                          placeholder="Please specify…"
                        />
                      </div>
                    )}
                    <div>
                      <label htmlFor="organisation" className="block text-sm font-semibold text-gray-700 mb-1.5">Current Organisation</label>
                      <input
                        id="organisation"
                        type="text"
                        value={form.organisation}
                        onChange={e => setField('organisation', e.target.value)}
                        className={inputClass('organisation')}
                        placeholder="University / Company / NGO"
                      />
                    </div>
                    <div>
                      <label htmlFor="currentPosition" className="block text-sm font-semibold text-gray-700 mb-1.5">Current Position</label>
                      <input
                        id="currentPosition"
                        type="text"
                        value={form.currentPosition}
                        onChange={e => setField('currentPosition', e.target.value)}
                        className={inputClass('currentPosition')}
                        placeholder="Associate Professor"
                      />
                    </div>
                  </div>
                </div>

                {/* ── Qualifications ── */}
                <div className="border-t border-gray-100 pt-10">
                  {sectionHead('Qualifications', 'You may add multiple qualifications.')}
                  <div className="space-y-5">
                    {form.qualifications.map((q, idx) => (
                      <div key={idx} className="p-5 bg-[#f8f6f0] rounded-xl border border-gray-100">
                        <div className="flex justify-between items-center mb-4">
                          <p className="text-sm font-semibold text-gray-700">Qualification {idx + 1}</p>
                          {idx > 0 && (
                            <button
                              type="button"
                              onClick={() => removeQualification(idx)}
                              aria-label={`Remove qualification ${idx + 1}`}
                              className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"
                            >
                              <Trash2 size={15} />
                            </button>
                          )}
                        </div>
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <label htmlFor={idx === 0 ? 'highestQualification' : `qual-degree-${idx}`} className="block text-xs font-semibold text-gray-600 mb-1">
                              Degree / Qualification{idx === 0 && <span className="text-red-500 ml-1">*</span>}
                            </label>
                            <select
                              id={idx === 0 ? 'highestQualification' : `qual-degree-${idx}`}
                              required={idx === 0}
                              aria-invalid={idx === 0 ? !!errors.highestQualification : undefined}
                              aria-describedby={idx === 0 && errors.highestQualification ? 'highestQualification-error' : undefined}
                              value={q.degree}
                              onChange={e => updateQualification(idx, 'degree', e.target.value)}
                              className={`w-full px-3 py-2.5 bg-white border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] ${
                                idx === 0 && errors.highestQualification ? 'border-red-400 bg-red-50' : 'border-gray-200'
                              }`}
                            >
                              <option value="">Select…</option>
                              {QUALIFICATION_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                            </select>
                            {idx === 0 && errors.highestQualification && (
                              <p id="highestQualification-error" role="alert" className="text-red-500 text-xs mt-1">{errors.highestQualification}</p>
                            )}
                          </div>
                          <div>
                            <label htmlFor={`qual-inst-${idx}`} className="block text-xs font-semibold text-gray-600 mb-1">Institution</label>
                            <input
                              id={`qual-inst-${idx}`}
                              type="text"
                              value={q.institution}
                              onChange={e => updateQualification(idx, 'institution', e.target.value)}
                              className="w-full px-3 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38]"
                              placeholder="University / College"
                            />
                          </div>
                          <div>
                            <label htmlFor={`qual-field-${idx}`} className="block text-xs font-semibold text-gray-600 mb-1">Field of Study</label>
                            <input
                              id={`qual-field-${idx}`}
                              type="text"
                              value={q.field}
                              onChange={e => updateQualification(idx, 'field', e.target.value)}
                              className="w-full px-3 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38]"
                              placeholder="Plant Biotechnology"
                            />
                          </div>
                          <div>
                            <label htmlFor={`qual-year-${idx}`} className="block text-xs font-semibold text-gray-600 mb-1">Graduation Year</label>
                            <input
                              id={`qual-year-${idx}`}
                              type="number"
                              value={q.year}
                              onChange={e => updateQualification(idx, 'year', e.target.value)}
                              min="1960"
                              max="2035"
                              className="w-full px-3 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38]"
                              placeholder="2018"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={addQualification}
                      className="inline-flex items-center gap-2 px-4 py-2.5 border-2 border-dashed border-[#1a5c38]/30 text-[#1a5c38] text-sm font-semibold rounded-xl hover:border-[#1a5c38] hover:bg-[#e8f5ee] transition-all"
                    >
                      <Plus size={15} /> Add Another Qualification
                    </button>
                  </div>
                </div>

                {/* ── Professional Experience ── */}
                <div className="border-t border-gray-100 pt-10">
                  {sectionHead('Professional Experience')}
                  <div className="space-y-5">
                    <div>
                      <label htmlFor="professionalSummary" className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Professional Summary / Biography
                      </label>
                      <textarea
                        id="professionalSummary"
                        rows={5}
                        value={form.professionalSummary}
                        onChange={e => setField('professionalSummary', e.target.value)}
                        placeholder="Briefly describe your professional experience, technical expertise, key achievements and areas in which you can contribute."
                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] transition-colors resize-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="keySkills" className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Key Skills
                        <span className="text-gray-400 font-normal ml-1 text-xs">(comma-separated)</span>
                      </label>
                      <input
                        id="keySkills"
                        type="text"
                        value={form.keySkills}
                        onChange={e => setField('keySkills', e.target.value)}
                        placeholder="Tissue Culture, R&D, Training, Product Development"
                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* ── Availability ── */}
                <div className="border-t border-gray-100 pt-10">
                  {sectionHead('Availability & Engagement', 'Select all that apply.')}
                  <div className="space-y-6">
                    <div>
                      <p className="block text-sm font-semibold text-gray-700 mb-3">Availability</p>
                      <div className="flex flex-wrap gap-2">
                        {AVAILABILITY_OPTIONS.map(opt => (
                          <button
                            key={opt}
                            type="button"
                            aria-pressed={form.availability.includes(opt)}
                            onClick={() => toggleMulti('availability', opt)}
                            className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                              form.availability.includes(opt)
                                ? 'bg-[#1a5c38] text-white border-[#1a5c38]'
                                : 'bg-white text-gray-600 border-gray-200 hover:border-[#1a5c38]'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="block text-sm font-semibold text-gray-700 mb-3">Preferred Engagement</p>
                      <div className="flex flex-wrap gap-2">
                        {ENGAGEMENT_OPTIONS.map(opt => (
                          <button
                            key={opt}
                            type="button"
                            aria-pressed={form.preferredEngagement.includes(opt)}
                            onClick={() => toggleMulti('preferredEngagement', opt)}
                            className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                              form.preferredEngagement.includes(opt)
                                ? 'bg-[#c9860a] text-white border-[#c9860a]'
                                : 'bg-white text-gray-600 border-gray-200 hover:border-[#c9860a]'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* ── CV Upload ── */}
                <div className="border-t border-gray-100 pt-10">
                  {sectionHead('CV / Professional Profile', 'PDF, DOC or DOCX — maximum 5 MB.')}
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => fileInputRef.current?.click()}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        fileInputRef.current?.click();
                      }
                    }}
                    onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
                      cvFile
                        ? 'border-[#1a5c38] bg-[#e8f5ee]'
                        : isDragging
                          ? 'border-[#1a5c38] bg-[#e8f5ee]/60'
                          : 'border-gray-200 hover:border-[#1a5c38] hover:bg-[#f8f6f0]'
                    }`}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                      onChange={handleCvChange}
                      className="hidden"
                    />
                    {cvFile ? (
                      <div className="flex items-center justify-center gap-3">
                        <CheckCircle size={20} className="text-[#1a5c38]" />
                        <div className="text-left">
                          <p className="text-[#1a5c38] font-semibold text-sm">{cvFile.name}</p>
                          <p className="text-gray-500 text-xs">{(cvFile.size / 1024).toFixed(0)} KB</p>
                        </div>
                        <button
                          type="button"
                          aria-label="Remove uploaded CV"
                          onClick={e => {
                            e.stopPropagation();
                            setCvFile(null);
                            if (fileInputRef.current) fileInputRef.current.value = '';
                          }}
                          className="ml-2 p-1 rounded-full hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <X size={15} />
                        </button>
                      </div>
                    ) : (
                      <>
                        <Upload size={28} className="text-gray-400 mx-auto mb-2" />
                        <p className="text-gray-600 text-sm font-medium">Click or drag &amp; drop to upload your CV or professional profile</p>
                        <p className="text-gray-400 text-xs mt-1">PDF, DOC, DOCX — max 5 MB</p>
                      </>
                    )}
                  </div>
                  {cvError && <p role="alert" className="text-red-500 text-xs mt-2">{cvError}</p>}
                  {status === 'loading' && cvFile && uploadProgress > 0 && uploadProgress < 100 && (
                    <div className="mt-3">
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-[#1a5c38] transition-all" style={{ width: `${uploadProgress}%` }} />
                      </div>
                      <p className="text-xs text-gray-500 mt-1">Uploading… {uploadProgress}%</p>
                    </div>
                  )}
                </div>

                {/* ── Professional Links ── */}
                <div className="border-t border-gray-100 pt-10">
                  {sectionHead('Professional Links', 'All optional.')}
                  <div className="grid sm:grid-cols-2 gap-5">
                    {[
                      { name: 'linkedin', label: 'LinkedIn Profile', placeholder: 'https://linkedin.com/in/yourprofile' },
                      { name: 'website', label: 'Personal Website', placeholder: 'https://yourwebsite.com' },
                      { name: 'googleScholar', label: 'Google Scholar / Research Profile', placeholder: 'https://scholar.google.com/…' },
                      { name: 'orcid', label: 'ORCID', placeholder: 'https://orcid.org/0000-0000-0000-0000' },
                    ].map(f => (
                      <div key={f.name}>
                        <label htmlFor={f.name} className="block text-sm font-semibold text-gray-700 mb-1.5">{f.label}</label>
                        <input
                          id={f.name}
                          type="url"
                          value={form[f.name]}
                          onChange={e => setField(f.name, e.target.value)}
                          placeholder={f.placeholder}
                          className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] transition-colors"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* ── Consent ── */}
                <div className="border-t border-gray-100 pt-10">
                  <label className={`flex items-start gap-3 cursor-pointer group ${errors.consent ? 'p-4 border border-red-200 bg-red-50 rounded-xl' : ''}`}>
                    <input
                      id="consent"
                      type="checkbox"
                      checked={form.consent}
                      aria-invalid={!!errors.consent}
                      aria-describedby={errors.consent ? 'consent-error' : undefined}
                      onChange={e => setField('consent', e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-gray-300 text-[#1a5c38] focus:ring-[#1a5c38] flex-shrink-0"
                    />
                    <span className="text-sm text-gray-700 leading-relaxed">
                      I consent to Biosentials Global Services Ltd storing and reviewing the information
                      submitted in this form for the purpose of assessing my professional profile for
                      relevant projects, programmes, partnerships and expert opportunities. <span className="text-red-500">*</span>
                    </span>
                  </label>
                  {errors.consent && <p id="consent-error" role="alert" className="text-red-500 text-xs mt-2">{errors.consent}</p>}
                </div>

                {status === 'error' && (
                  <div role="alert" className="flex items-start gap-2 p-4 bg-red-50 border border-red-200 rounded-xl">
                    <AlertCircle size={16} className="text-red-500 mt-0.5 flex-shrink-0" />
                    <p className="text-red-700 text-sm">
                      Something went wrong while submitting your profile. Please try again. If the
                      problem persists, contact us directly at{' '}
                      <a href="mailto:biosentials@biosentials.com.ng" className="underline">biosentials@biosentials.com.ng</a>.
                    </p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-10 py-4 bg-[#1a5c38] text-white font-semibold rounded-full hover:bg-[#0f3d24] transition-all disabled:opacity-60 disabled:cursor-not-allowed text-base"
                >
                  {status === 'loading' ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Submitting…
                    </>
                  ) : (
                    <>
                      Submit Expert Profile
                      <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </>
  );
}
