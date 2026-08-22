import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save, Globe, Mail, MapPin, Phone, RefreshCw } from 'lucide-react';
import { getSiteSettings, setDocument } from '../../firebase/firestore';

const defaultSettings = {
  companyName: 'Biosentials Global Services Ltd',
  tagline: 'Solutions in Science & Technology',
  email: 'biosentials@gmail.com',
  phone: '',
  address: 'No. 254 Danhassan Street, Off Zaria Road, Kano, Kano State, Nigeria',
  cacNumber: '1303133',
  website: 'https://biosentials.ng',
  seoTitle: 'Biosentials Global Services Ltd | Solutions in Science & Technology',
  seoDescription: 'Biosentials Global Services Ltd translates bioscience, biotechnology and applied technology into practical products, services and enterprise solutions for agriculture, food, nutrition and sustainable development.',
  footerText: 'Science-led agrifood biotechnology for a more productive, resilient and circular Africa.',
  twitterUrl: '',
  linkedinUrl: '',
  facebookUrl: '',
};

function Section({ title, children }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
        <h3 className="font-semibold text-gray-800 text-sm">{title}</h3>
      </div>
      <div className="p-6 space-y-4">{children}</div>
    </div>
  );
}

function Field({ label, hint, children }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-1.5">{label}</label>
      {hint && <p className="text-xs text-gray-400 mb-1.5">{hint}</p>}
      {children}
    </div>
  );
}

export default function AdminSettings() {
  const [settings, setSettings] = useState(defaultSettings);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    getSiteSettings()
      .then((data) => { if (data) setSettings((s) => ({ ...s, ...data })); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  function showToast(msg, type = 'success') {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  }

  function handleChange(field, value) {
    setSettings((s) => ({ ...s, [field]: value }));
  }

  async function handleSave() {
    setSaving(true);
    try {
      await setDocument('siteSettings', 'main', settings);
      showToast('Settings saved successfully.');
    } catch (err) {
      showToast('Failed to save settings.', 'error');
    } finally {
      setSaving(false);
    }
  }

  const input = (field, placeholder = '', type = 'text') => (
    <input
      type={type}
      value={settings[field] || ''}
      onChange={(e) => handleChange(field, e.target.value)}
      placeholder={placeholder}
      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38]"
    />
  );

  const textarea = (field, placeholder = '', rows = 3) => (
    <textarea
      rows={rows}
      value={settings[field] || ''}
      onChange={(e) => handleChange(field, e.target.value)}
      placeholder={placeholder}
      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] resize-none"
    />
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <RefreshCw size={24} className="text-[#1a5c38] animate-spin" />
      </div>
    );
  }

  return (
    <div>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`fixed top-6 right-6 z-50 px-5 py-3 rounded-xl shadow-lg text-sm font-semibold text-white ${
            toast.type === 'error' ? 'bg-red-500' : 'bg-[#1a5c38]'
          }`}
        >
          {toast.msg}
        </motion.div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-800">Site Settings</h1>
          <p className="text-gray-500 text-sm">Manage global site configuration</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1a5c38] text-white text-sm font-semibold rounded-full hover:bg-[#0f3d24] transition-colors disabled:opacity-60"
        >
          {saving
            ? <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            : <Save size={15} />
          }
          {saving ? 'Saving…' : 'Save Settings'}
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Company info */}
        <Section title="Company Information">
          <Field label="Company Name">
            {input('companyName', 'Biosentials Global Services Ltd')}
          </Field>
          <Field label="Tagline">
            {input('tagline', 'Solutions in Science & Technology')}
          </Field>
          <Field label="CAC Registration Number">
            {input('cacNumber', '1303133')}
          </Field>
          <Field label="Website URL">
            {input('website', 'https://biosentials.ng', 'url')}
          </Field>
        </Section>

        {/* Contact info */}
        <Section title="Contact Information">
          <Field label="Email Address">
            {input('email', 'biosentials@gmail.com', 'email')}
          </Field>
          <Field label="Phone Number">
            {input('phone', '+234…', 'tel')}
          </Field>
          <Field label="Address">
            {textarea('address', 'Company address', 3)}
          </Field>
        </Section>

        {/* SEO */}
        <Section title="SEO & Meta Defaults">
          <Field label="Default SEO Title" hint="Used when no page-specific title is set">
            {input('seoTitle', 'Page title for search engines')}
            <p className="text-xs text-gray-400 mt-1">{(settings.seoTitle || '').length}/60</p>
          </Field>
          <Field label="Default Meta Description">
            {textarea('seoDescription', 'Default description for search engines', 4)}
            <p className="text-xs text-gray-400 mt-1">{(settings.seoDescription || '').length}/160</p>
          </Field>
        </Section>

        {/* Footer & social */}
        <Section title="Footer & Social Media">
          <Field label="Footer Tagline">
            {textarea('footerText', 'Science-led agrifood biotechnology…', 2)}
          </Field>
          <Field label="Twitter / X URL">
            {input('twitterUrl', 'https://twitter.com/biosentials', 'url')}
          </Field>
          <Field label="LinkedIn URL">
            {input('linkedinUrl', 'https://linkedin.com/company/biosentials', 'url')}
          </Field>
          <Field label="Facebook URL">
            {input('facebookUrl', 'https://facebook.com/biosentials', 'url')}
          </Field>
        </Section>
      </div>

      {/* Admin setup guide */}
      <div className="mt-6 bg-[#0f3d24] rounded-2xl p-6 text-white">
        <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
          <Globe size={16} className="text-[#c9860a]" /> Firebase Setup Guide
        </h3>
        <div className="grid sm:grid-cols-2 gap-4 text-sm text-green-200">
          {[
            ['1. Create Firebase Project', 'Go to console.firebase.google.com and create a new project named biosentials-ng'],
            ['2. Enable Authentication', 'In Firebase console → Authentication → Sign-in method → Enable Email/Password'],
            ['3. Create Admin User', 'Authentication → Users → Add user with your admin email & password'],
            ['4. Add Admin to Firestore', 'Firestore → admins collection → document ID = your UID → set { role: "admin" }'],
            ['5. Configure Environment', 'Copy your Firebase config into .env file using .env.example as template'],
            ['6. Deploy Rules', 'Run: firebase deploy --only firestore:rules,storage'],
          ].map(([step, detail]) => (
            <div key={step} className="bg-white/10 rounded-xl p-4">
              <p className="font-semibold text-white text-xs mb-1">{step}</p>
              <p className="text-green-300 text-xs leading-relaxed">{detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
