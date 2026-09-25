import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Check, Download, MessageCircle, RefreshCw } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useQuote } from '../hooks/useQuote';
import { openWhatsApp } from '../utils/whatsapp';
import { generateQuotePDF } from '../utils/pdfGenerator';

import { sendQuoteEmail } from '../utils/emailService';
import { useToast } from '../components/ui/Toast';

/* ── Validation schema ─────────────────────────── */
const quoteSchema = z.object({
  name:        z.string().min(2, 'Name must be at least 2 characters'),
  phone:       z.string().min(10, 'Enter a valid 10-digit phone number'),
  email:       z.string().email('Enter a valid email address'),
  eventDate:   z.string().optional(),
  service:     z.string().min(1, 'Please select a service'),
  location:    z.string().min(1, 'Location is required'),
  message:     z.string().min(5, 'Message must be at least 5 characters'),
});
type QuoteFormData = z.infer<typeof quoteSchema>;

/* ── Shared field style — identical to Contact page ── */
const fieldStyle: React.CSSProperties = {
  background: '#0f0f0f',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: '4px',
  padding: '1.25rem',
};

const inputCls  = 'w-full text-sm font-inter text-white placeholder:text-slate-600 focus:outline-none transition-all';
const labelCls  = 'text-[11px] font-outfit font-bold uppercase tracking-[0.2em] text-slate-500';
const errorCls  = 'text-red-400 text-xs mt-1';

/* ═══════════════════════════════════════════════════
   QUOTE PAGE
═══════════════════════════════════════════════════ */
export default function Quote() {
  const { showToast } = useToast();
  const { customerDetails, setCustomerDetails, selectedServices, resetQuote } = useQuote();

  const [isDone, setIsDone]               = useState(false);
  const [selectedSvc, setSelectedSvc]     = useState('');

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } =
    useForm<QuoteFormData>({ resolver: zodResolver(quoteSchema) });

  const onSubmit = async (data: QuoteFormData) => {
    const details = {
      fullName:               data.name,
      phone:                  data.phone,
      whatsapp:               data.phone,
      email:                  data.email,
      eventDate:              data.eventDate || '',
      location:               data.location,
      guestCount:             '',
      additionalRequirements: data.message,
    };
    setCustomerDetails(details);

    try {


      // Send email notification via EmailJS (non-blocking)
      sendQuoteEmail({
        from_name:    data.name,
        phone:        data.phone,
        reply_to:     data.email,
        service_type: data.service,
        location:     data.location,
        event_date:   data.eventDate || '',
        message:      data.message,
      }).catch(err => console.error('EmailJS quote error:', err));

      showToast('Your quote request has been sent!', 'success');
    } catch {
      showToast('Your message has been received.', 'success');
    } finally {
      reset();
      setSelectedSvc('');
      setIsDone(true);
      window.scrollTo(0, 0);
    }
  };

  const handleWhatsApp = () =>
    openWhatsApp({
      customerName:           customerDetails?.fullName || '',
      phone:                  customerDetails?.phone || '',
      whatsapp:               customerDetails?.whatsapp || '',
      email:                  customerDetails?.email || '',
      eventType:              customerDetails?.additionalRequirements || '',
      eventDate:              customerDetails?.eventDate || '',
      location:               customerDetails?.location || '',
      guestCount:             '',
      selectedServices:       selectedServices.map(s => ({ name: s.name })),
      additionalRequirements: customerDetails?.additionalRequirements || '',
    });

  const handleDownloadPDF = () =>
    generateQuotePDF({
      customerName:           customerDetails?.fullName || '',
      phone:                  customerDetails?.phone || '',
      whatsapp:               customerDetails?.whatsapp || '',
      email:                  customerDetails?.email || '',
      eventType:              '',
      eventDate:              customerDetails?.eventDate || '',
      location:               customerDetails?.location || '',
      guestCount:             '',
      selectedServices:       selectedServices.map(s => ({ name: s.name })),
      additionalRequirements: customerDetails?.additionalRequirements || '',
    });

  /* ── Success screen ──────────────────────────── */
  if (isDone) {
    return (
      <main className="w-full bg-black text-white" style={{ paddingTop: '120px', paddingBottom: '8rem' }}>
        <section className="w-full flex justify-center px-4 sm:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-2xl rounded-2xl border border-white/5 bg-white/[0.03] flex flex-col items-center text-center"
            style={{ padding: '4rem 2.5rem' }}
          >
            {/* Check */}
            <div className="w-16 h-16 rounded-full bg-orange-500/10 border border-orange-500/30 flex items-center justify-center mb-6">
              <Check className="w-7 h-7 text-orange-400" />
            </div>

            <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white mb-3">
              Quote Request Sent!
            </h2>
            <p className="text-slate-400 text-sm font-inter leading-relaxed max-w-md mb-10">
              We've received your request and will personally get back to you within 24 hours.
            </p>

            {/* Summary */}
            <div className="w-full text-left rounded-xl border border-white/5 bg-white/[0.02] p-6 mb-8 space-y-3">
              <p className="text-[10px] font-outfit font-black uppercase tracking-[0.2em] text-white/30 mb-4">Your Details</p>
              <div className="grid grid-cols-2 gap-y-4 gap-x-6 text-sm">
                {[
                  { label: 'Name',     value: customerDetails?.fullName },
                  { label: 'Phone',    value: customerDetails?.phone },
                  { label: 'Email',    value: customerDetails?.email },
                  { label: 'Location', value: customerDetails?.location },
                ].map(({ label, value }) => value ? (
                  <div key={label}>
                    <p className="text-[10px] font-outfit font-bold uppercase tracking-wider text-white/25 mb-1">{label}</p>
                    <p className="font-inter text-white/70 break-all">{value}</p>
                  </div>
                ) : null)}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 w-full mb-6">
              <button
                onClick={handleWhatsApp}
                className="flex-1 inline-flex items-center justify-center gap-2 h-12 font-outfit font-bold text-xs uppercase tracking-widest text-white transition-all"
                style={{ background: '#25D366', borderRadius: '4px' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#1eb85a'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#25D366'; }}
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </button>
              <button
                onClick={handleDownloadPDF}
                className="flex-1 inline-flex items-center justify-center gap-2 h-12 font-outfit font-bold text-xs uppercase tracking-widest text-white transition-all"
                style={{ background: '#1a1a1a', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.1)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(249,115,22,0.4)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.1)'; }}
              >
                <Download className="w-4 h-4" /> Download PDF
              </button>
            </div>

            <button
              onClick={() => { resetQuote(); setIsDone(false); }}
              className="flex items-center gap-2 text-xs font-outfit font-bold uppercase tracking-widest text-white/25 hover:text-orange-400 transition-colors"
            >
              <RefreshCw className="w-3 h-3" /> Send Another
            </button>
          </motion.div>
        </section>
      </main>
    );
  }

  /* ── Main form ───────────────────────────────── */
  return (
    <main className="w-full bg-black text-white" style={{ paddingTop: '120px', paddingBottom: '8rem' }}>
      <section className="w-full flex justify-center px-4 sm:px-8 lg:px-16">
        <div className="w-full max-w-5xl rounded-2xl border border-white/5 bg-white/[0.03] flex flex-col items-center" style={{ padding: '3rem 2.5rem' }}>

          {/* ── Page heading ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full text-center"
          >
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-8 h-px bg-orange-500" />
              <span className="text-[11px] font-outfit font-black uppercase tracking-[0.2em] text-orange-400">
                Request a Quote
              </span>
              <div className="w-8 h-px bg-orange-500" />
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-outfit font-semibold text-white leading-tight mb-4">
              Build Your Custom Quote
            </h2>
            <p style={{ textAlign: 'center', color: '#94a3b8', fontSize: '0.9rem', lineHeight: '1.7', maxWidth: '36rem', margin: '0 auto 3rem' }}>
              Fill out the details below and we will personally get back to you within 24 hours.
            </p>
          </motion.div>

          {/* ── FORM ───────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-3xl mx-auto flex flex-col items-center text-center"
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 w-full max-w-2xl" style={{ marginTop: '2rem' }}>

              {/* Name */}
              <div className="flex flex-col gap-2">
                <label className={labelCls}>Your Name</label>
                <input
                  type="text"
                  placeholder="Harsha Naveen"
                  {...register('name')}
                  className={inputCls}
                  style={fieldStyle}
                />
                {errors.name && <p className={errorCls}>{errors.name.message}</p>}
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-2">
                <label className={labelCls}>Phone / WhatsApp</label>
                <input
                  type="text"
                  placeholder="+91 00000 00000"
                  {...register('phone')}
                  className={inputCls}
                  style={fieldStyle}
                />
                {errors.phone && <p className={errorCls}>{errors.phone.message}</p>}
              </div>

              {/* Email */}
              <div className="flex flex-col gap-2">
                <label className={labelCls}>Email Address</label>
                <input
                  type="email"
                  placeholder="you@email.com"
                  {...register('email')}
                  className={inputCls}
                  style={fieldStyle}
                />
                {errors.email && <p className={errorCls}>{errors.email.message}</p>}
              </div>

              {/* Event Date */}
              <div className="flex flex-col gap-2">
                <label className={labelCls}>Event / Project Date (Optional)</label>
                <input
                  type="date"
                  {...register('eventDate')}
                  className={inputCls}
                  style={{ ...fieldStyle, colorScheme: 'dark' } as React.CSSProperties}
                />
              </div>

              {/* Service */}
              <div className="flex flex-col gap-2">
                <label className={labelCls}>Service Needed</label>
                <div className="relative">
                  <select
                    {...register('service')}
                    onChange={e => { register('service').onChange(e); setSelectedSvc(e.target.value); }}
                    className={`${inputCls} cursor-pointer appearance-none pr-10`}
                    style={fieldStyle}
                  >
                    <option value="" className="bg-[#0f0f0f]">Select a category...</option>
                    <option value="Photography & Videography" className="bg-[#0f0f0f] text-white">Photography & Videography</option>
                    <option value="Designing Studio"          className="bg-[#0f0f0f] text-white">Designing Studio</option>
                    <option value="General Enquiry"           className="bg-[#0f0f0f] text-white">General Enquiry</option>
                  </select>
                  {/* chevron */}
                  <svg className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
                {errors.service && <p className={errorCls}>{errors.service.message}</p>}

                {/* Other project extra field */}
                {selectedSvc === 'Other Creative Project' && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex flex-col gap-2 mt-3"
                  >
                    <label className={labelCls}>Describe Your Project</label>
                    <input
                      type="text"
                      placeholder="Tell us about your project..."
                      className={inputCls}
                      style={fieldStyle}
                    />
                  </motion.div>
                )}
              </div>

              {/* Location */}
              <div className="flex flex-col gap-2">
                <label className={labelCls}>Location / City</label>
                <input
                  type="text"
                  placeholder="Ongole, Hyderabad..."
                  {...register('location')}
                  className={inputCls}
                  style={fieldStyle}
                />
                {errors.location && <p className={errorCls}>{errors.location.message}</p>}
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <label className={labelCls}>Message</label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your event, vision, or any questions..."
                  {...register('message')}
                  className={`${inputCls} resize-none leading-relaxed`}
                  style={fieldStyle}
                />
                {errors.message && <p className={errorCls}>{errors.message.message}</p>}
              </div>

              {/* Submit */}
              <div className="flex justify-center" style={{ marginTop: '3rem' }}>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 h-12 text-white font-outfit font-bold text-xs uppercase tracking-widest whitespace-nowrap transition-all w-48"
                  style={{ background: '#000000', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#ffffff'; (e.currentTarget as HTMLElement).style.color = '#000000'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#000000'; (e.currentTarget as HTMLElement).style.color = '#ffffff'; }}
                >
                  <Send className="w-4 h-4" />
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </div>

            </form>
          </motion.div>

        </div>
      </section>
    </main>
  );
}
