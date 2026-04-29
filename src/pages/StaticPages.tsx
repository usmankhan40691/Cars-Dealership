import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaClock, FaCheckCircle } from 'react-icons/fa';
import { contactService, type ContactData } from '../services/contact.service';
import { toast } from 'react-toastify';

export function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-950 px-4 py-16">
      <div className="mx-auto max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-extrabold text-white">About Elite Motors</h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-400">
            Welcome to Elite Motors — your trusted destination for premium vehicles. We connect people with the perfect cars that match their lifestyle, needs, and budget.
          </p>
          <p className="mt-4 text-slate-400">
            We specialize in a wide range of vehicles from reliable everyday cars to premium luxury models. Whether you're buying, exploring, or booking a test drive, our platform makes it simple.
          </p>
          <h2 className="mt-10 text-2xl font-bold text-white">Why Choose Us?</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {[
              'Wide selection of quality vehicles',
              'Competitive and transparent pricing',
              'Detailed car information and specs',
              'Easy browsing and user-friendly experience',
              'JWT-secured accounts and data',
              'Trusted service and customer support',
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-xl border border-white/10 bg-slate-900 px-4 py-3">
                <FaCheckCircle className="shrink-0 text-emerald-400" size={16} />
                <span className="text-sm text-slate-300">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export function ContactPage() {
  const [form, setForm] = useState<ContactData>({ name: '', email: '', phone: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Partial<ContactData>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const set = (key: keyof ContactData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const validate = () => {
    const e: Partial<ContactData> = {};
    if (!form.name.trim()) e.name = 'Name is required.';
    if (!form.email.trim()) e.email = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email.';
    if (!form.subject.trim()) e.subject = 'Subject is required.';
    if (!form.message.trim() || form.message.length < 10) e.message = 'Message must be at least 10 characters.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);
    try {
      await contactService.submitMessage(form);
      setSuccess(true);
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
      toast.success('Message sent successfully!');
    } catch { toast.error('Failed to send message. Please try again.'); }
    finally { setIsLoading(false); }
  };

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-extrabold text-white">Contact Us</h1>
          <p className="mt-3 text-slate-400">Have a question? Our team will get back to you shortly.</p>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {/* Form */}
            <div className="rounded-2xl border border-white/10 bg-slate-900 p-8">
              <h2 className="mb-6 text-xl font-bold text-white">Send a Message</h2>
              {success ? (
                <div className="flex flex-col items-center py-8 text-center">
                  <FaCheckCircle size={48} className="mb-4 text-emerald-400" />
                  <p className="text-lg font-semibold text-white">Message Sent!</p>
                  <p className="mt-2 text-sm text-slate-400">We'll get back to you within 24 hours.</p>
                  <button onClick={() => setSuccess(false)} className="mt-4 text-sm text-blue-400 hover:underline">
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {[
                    { key: 'name', label: 'Full Name', type: 'text', placeholder: 'Usman' },
                    { key: 'email', label: 'Email Address', type: 'email', placeholder: 'usman@example.com' },
                    { key: 'phone', label: 'Phone (optional)', type: 'tel', placeholder: '+92-341122566' },
                    { key: 'subject', label: 'Subject', type: 'text', placeholder: 'Inquiry about...' },
                  ].map(({ key, label, type, placeholder }) => (
                    <div key={key}>
                      <label className="mb-1 block text-xs text-slate-400">{label}</label>
                      <input type={type} placeholder={placeholder}
                        value={(form as any)[key]} onChange={set(key as keyof ContactData)}
                        className={`w-full rounded-xl border px-3 py-2 text-sm text-white placeholder-slate-500 outline-none bg-white/5 ${
                          (errors as any)[key] ? 'border-red-500' : 'border-white/10 focus:border-blue-500'
                        }`}
                      />
                      {(errors as any)[key] && <p className="mt-1 text-xs text-red-400">{(errors as any)[key]}</p>}
                    </div>
                  ))}
                  <div>
                    <label className="mb-1 block text-xs text-slate-400">Message</label>
                    <textarea rows={5} placeholder="Your message..."
                      value={form.message} onChange={set('message')}
                      className={`w-full resize-none rounded-xl border px-3 py-2 text-sm text-white placeholder-slate-500 outline-none bg-white/5 ${
                        errors.message ? 'border-red-500' : 'border-white/10 focus:border-blue-500'
                      }`}
                    />
                    {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message}</p>}
                  </div>
                  <button type="submit" disabled={isLoading}
                    className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 py-3 text-sm font-bold text-white shadow-lg disabled:opacity-60">
                    {isLoading ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>

            {/* Info */}
            <div className="space-y-4">
              {[
                { icon: FaEnvelope, label: 'Email', value: 'support@elitemotors.com' },
                { icon: FaPhone, label: 'Phone', value: '+92-341122566' },
                { icon: FaMapMarkerAlt, label: 'Address', value: '210 Auto Plaza, Pakistan' },
                { icon: FaClock, label: 'Hours', value: 'Mon–Sat 9:00 AM – 8:00 PM\nSunday 10:00 AM – 6:00 PM' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-4 rounded-2xl border border-white/10 bg-slate-900 p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10">
                    <Icon size={16} className="text-blue-400" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</p>
                    <p className="mt-1 whitespace-pre-line text-sm text-slate-300">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-4 text-center">
      <p className="text-8xl font-extrabold text-slate-800">404</p>
      <h1 className="mt-4 text-3xl font-bold text-white">Page Not Found</h1>
      <p className="mt-2 text-slate-400">The page you're looking for doesn't exist.</p>
      <Link to="/" className="mt-6 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-8 py-3 text-sm font-bold text-white">
        Go Home
      </Link>
    </div>
  );
}
