import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUp, CheckCircle2, Mail, MapPin, MessageCircle } from 'lucide-react';
import { CONTACT_INFO, STUDIO_CONFIG } from '../data/studioData';
import {
  validateEnquiryForm,
  type EnquiryFieldErrors,
  type EnquiryFormValues,
} from '../utils/enquiryValidation';
import { MagneticButton } from '../components/MagneticButton';

const INITIAL_FORM: EnquiryFormValues = {
  name: '',
  email: '',
  phone: '',
  projectType: '',
  budget: '',
  areaSqFt: '',
  message: '',
};

export function ContactSection() {
  const [form, setForm] = useState<EnquiryFormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<EnquiryFieldErrors>({});
  const [submitted, setSubmitted] = useState<EnquiryFormValues | null>(null);
  const [activeStudioCity, setActiveStudioCity] = useState<'milan' | 'zurich'>('milan');

  const updateField = (key: keyof EnquiryFormValues, val: string) => {
    setForm((prev) => ({ ...prev, [key]: val }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateEnquiryForm(form);
    if (!res.isValid) {
      setErrors(res.errors);
      return;
    }
    setErrors({});
    setSubmitted(form);
    setForm(INITIAL_FORM);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      className="pt-20 md:pt-28 pb-12 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-20 border-b border-[var(--border-hairline)]">
          {/* Left: Large Headline, Direct Channels & Embedded Studio Map */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs tracking-[0.18em] uppercase text-[var(--accent-brass)]">
                Private Consultation
              </p>
              <h2 className="mt-2 font-serif-display text-4xl sm:text-5xl md:text-6xl leading-[1.03] text-balance">
                {CONTACT_INFO.headline}
              </h2>
              <p className="mt-4 text-sm md:text-base text-[var(--text-secondary)] leading-relaxed max-w-md">
                {CONTACT_INFO.subtext}
              </p>
            </div>

            {/* Direct Email & WhatsApp actions */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-medium tracking-[0.14em] uppercase border border-[var(--border-strong)] hover:bg-[var(--text-primary)] hover:text-[var(--bg-canvas)] transition-colors"
              >
                <Mail className="w-4 h-4 text-[var(--accent-brass)]" />
                <span>Email Studio</span>
              </a>
              <a
                href={`https://wa.me/${CONTACT_INFO.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-medium tracking-[0.14em] uppercase border border-[var(--border-strong)] hover:bg-[var(--text-primary)] hover:text-[var(--bg-canvas)] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[var(--accent-brass)]" />
                <span>WhatsApp Concierge</span>
              </a>
            </div>

            {/* Architectural Studio District Map Placeholder */}
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs tracking-[0.14em] uppercase text-[var(--text-muted)]">
                  <MapPin className="w-3.5 h-3.5 text-[var(--accent-brass)]" />
                  <span>Atelier Locations</span>
                </div>
                <div className="flex items-center gap-1 border border-[var(--border-hairline)] p-0.5">
                  <button
                    type="button"
                    onClick={() => setActiveStudioCity('milan')}
                    className={`px-2.5 py-1 text-[11px] uppercase tracking-[0.1em] transition-colors ${
                      activeStudioCity === 'milan'
                        ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)]'
                        : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    Milan
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveStudioCity('zurich')}
                    className={`px-2.5 py-1 text-[11px] uppercase tracking-[0.1em] transition-colors ${
                      activeStudioCity === 'zurich'
                        ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)]'
                        : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    Zurich
                  </button>
                </div>
              </div>

              {/* Custom Architectural Street Grid SVG Map */}
              <div className="relative h-44 w-full bg-[var(--bg-surface)] border border-[var(--border-hairline)] overflow-hidden">
                <svg
                  viewBox="0 0 400 180"
                  className="w-full h-full"
                  role="img"
                  aria-label={`Studio neighborhood map for ${activeStudioCity === 'milan' ? 'Milan Brera' : 'Zurich Talstrasse'}`}
                >
                  <g stroke="currentColor" strokeOpacity="0.14" strokeWidth="1" fill="none">
                    <path d="M0 36 H400 M0 88 H400 M0 138 H400" />
                    <path d="M55 0 V180 M145 0 V180 M240 0 V180 M335 0 V180" />
                    <path d="M20 165 L195 18 M235 170 L390 42" strokeOpacity="0.22" />
                  </g>
                  <rect
                    x={activeStudioCity === 'milan' ? 128 : 222}
                    y={activeStudioCity === 'milan' ? 68 : 48}
                    width="36"
                    height="36"
                    fill="none"
                    stroke="#B08D57"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx={activeStudioCity === 'milan' ? 146 : 240}
                    cy={activeStudioCity === 'milan' ? 86 : 66}
                    r="6"
                    fill="#B08D57"
                  />
                  <text
                    x={activeStudioCity === 'milan' ? 162 : 254}
                    y={activeStudioCity === 'milan' ? 90 : 70}
                    fontSize="10"
                    letterSpacing="1.6"
                    fill="currentColor"
                  >
                    {activeStudioCity === 'milan' ? 'BRERA ATELIER' : 'TALSTRASSE ATELIER'}
                  </text>
                </svg>
              </div>

              <div className="text-xs text-[var(--text-secondary)] flex flex-col gap-1">
                <p className="font-medium text-[var(--text-primary)]">
                  {activeStudioCity === 'milan' ? CONTACT_INFO.milanAddress : CONTACT_INFO.zurichAddress}
                </p>
                <p className="text-[var(--text-muted)]">{CONTACT_INFO.hours} · {CONTACT_INFO.phoneDisplay}</p>
              </div>
            </div>
          </div>

          {/* Right: Validated Project Enquiry Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="border border-[var(--accent-brass)] bg-[var(--bg-elevated)] p-8 md:p-12 space-y-5"
                role="status"
                aria-live="polite"
              >
                <CheckCircle2 className="w-8 h-8 text-[var(--accent-brass)]" />
                <h3 className="font-serif-display text-3xl md:text-4xl">
                  Enquiry Received, {submitted.name}
                </h3>
                <p className="text-sm md:text-base text-[var(--text-secondary)] leading-relaxed max-w-xl">
                  Thank you for sharing your {submitted.projectType.toLowerCase()} brief ({submitted.budget}). Clara Vance’s studio director will reply to{' '}
                  <span className="text-[var(--text-primary)] font-medium">{submitted.email}</span>{' '}
                  within two business days to schedule an initial spatial consultation.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="px-5 py-2.5 text-xs tracking-[0.14em] uppercase border border-[var(--border-strong)] hover:bg-[var(--text-primary)] hover:text-[var(--bg-canvas)] transition-colors"
                >
                  Submit Another Enquiry
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 md:p-10 space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-xs tracking-[0.14em] uppercase text-[var(--text-muted)] mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      placeholder="Clara Rossi"
                      className="w-full px-3.5 py-2.5 bg-[var(--bg-canvas)] border border-[var(--border-strong)] text-sm text-[var(--text-primary)]"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-[#A63D2D] dark:text-[#E58D7E]" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block text-xs tracking-[0.14em] uppercase text-[var(--text-muted)] mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="enquiry-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      placeholder="clara@domain.com"
                      className="w-full px-3.5 py-2.5 bg-[var(--bg-canvas)] border border-[var(--border-strong)] text-sm text-[var(--text-primary)]"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#A63D2D] dark:text-[#E58D7E]" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-xs tracking-[0.14em] uppercase text-[var(--text-muted)] mb-2"
                    >
                      Telephone (Optional)
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      placeholder="+39 02 5550 1940"
                      className="w-full px-3.5 py-2.5 bg-[var(--bg-canvas)] border border-[var(--border-strong)] text-sm text-[var(--text-primary)]"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-[#A63D2D] dark:text-[#E58D7E]" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-type"
                      className="block text-xs tracking-[0.14em] uppercase text-[var(--text-muted)] mb-2"
                    >
                      Project Type *
                    </label>
                    <select
                      id="enquiry-type"
                      value={form.projectType}
                      onChange={(e) => updateField('projectType', e.target.value)}
                      aria-invalid={Boolean(errors.projectType)}
                      className="w-full px-3.5 py-2.5 bg-[var(--bg-canvas)] border border-[var(--border-strong)] text-sm text-[var(--text-primary)]"
                    >
                      <option value="">Select discipline</option>
                      <option value="Residential">Residential</option>
                      <option value="Commercial">Commercial & Studio</option>
                      <option value="Hospitality">Boutique Hospitality</option>
                      <option value="Styling & Decor">Styling & Decor</option>
                      <option value="Turnkey Execution">Turnkey Execution</option>
                    </select>
                    {errors.projectType && (
                      <p className="mt-1.5 text-xs text-[#A63D2D] dark:text-[#E58D7E]" role="alert">
                        {errors.projectType}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="enquiry-budget"
                      className="block text-xs tracking-[0.14em] uppercase text-[var(--text-muted)] mb-2"
                    >
                      Estimated Budget *
                    </label>
                    <select
                      id="enquiry-budget"
                      value={form.budget}
                      onChange={(e) => updateField('budget', e.target.value)}
                      aria-invalid={Boolean(errors.budget)}
                      className="w-full px-3.5 py-2.5 bg-[var(--bg-canvas)] border border-[var(--border-strong)] text-sm text-[var(--text-primary)]"
                    >
                      <option value="">Select range</option>
                      <option value="$120k – $250k">$120k – $250k</option>
                      <option value="$250k – $500k">$250k – $500k</option>
                      <option value="$500k – $1.2M">$500k – $1.2M</option>
                      <option value="$1.2M+">$1.2M+</option>
                    </select>
                    {errors.budget && (
                      <p className="mt-1.5 text-xs text-[#A63D2D] dark:text-[#E58D7E]" role="alert">
                        {errors.budget}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-area"
                      className="block text-xs tracking-[0.14em] uppercase text-[var(--text-muted)] mb-2"
                    >
                      Approx. Area (sq ft)
                    </label>
                    <input
                      id="enquiry-area"
                      type="number"
                      min={1}
                      value={form.areaSqFt}
                      onChange={(e) => updateField('areaSqFt', e.target.value)}
                      aria-invalid={Boolean(errors.areaSqFt)}
                      placeholder="2800"
                      className="w-full px-3.5 py-2.5 bg-[var(--bg-canvas)] border border-[var(--border-strong)] text-sm text-[var(--text-primary)] tabular-nums"
                    />
                    {errors.areaSqFt && (
                      <p className="mt-1.5 text-xs text-[#A63D2D] dark:text-[#E58D7E]" role="alert">
                        {errors.areaSqFt}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-xs tracking-[0.14em] uppercase text-[var(--text-muted)] mb-2"
                  >
                    Project Brief & Target Timeline *
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    placeholder="Share architectural context, location, and desired completion window..."
                    className="w-full px-3.5 py-2.5 bg-[var(--bg-canvas)] border border-[var(--border-strong)] text-sm text-[var(--text-primary)]"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-[#A63D2D] dark:text-[#E58D7E]" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                <MagneticButton
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3.5 text-xs font-medium tracking-[0.15em] uppercase bg-[var(--text-primary)] text-[var(--bg-canvas)] hover:bg-[var(--accent-brass)] hover:text-[#FBF8F3] transition-colors"
                >
                  Request Consultation
                </MagneticButton>
              </form>
            )}
          </div>
        </div>

        {/* Footer Bottom Row */}
        <div className="pt-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--text-muted)]">
            <span className="font-serif-display text-lg text-[var(--text-primary)]">
              {STUDIO_CONFIG.studioName}
            </span>
            <span aria-hidden="true">·</span>
            <span>© {new Date().getFullYear()} All rights reserved.</span>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            {CONTACT_INFO.socials.map((soc) => (
              <a
                key={soc.label}
                href={soc.href}
                target="_blank"
                rel="noreferrer"
                className="editorial-link text-xs tracking-[0.12em] uppercase text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                {soc.label}
              </a>
            ))}
          </div>

          {/* Tactile 3D-feeling Back to Top button */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex items-center gap-2.5 px-4 py-2.5 text-xs tracking-[0.14em] uppercase border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-[0_4px_0_0_var(--border-strong)] active:translate-y-[2px] active:shadow-[0_2px_0_0_var(--border-strong)] transition-all"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[var(--accent-brass)] group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
