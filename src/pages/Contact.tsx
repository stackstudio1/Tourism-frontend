import React, { useState } from 'react';
import { MapPin, Phone, Globe, CheckCircle2, AlertTriangle, Send, Search } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { PageHeader } from '../components/PageHeader';
import { SourcesCitationBlock } from '../components/SourcesCitationBlock';

interface SubmissionResult {
  referenceCode: string;
  submittedAt: string;
  message: string;
  summary: {
    fullName: string;
    email: string;
    category: string;
    subject: string;
  };
}

export const Contact: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState('General Enquiry');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');

  // Dynamic math verification for spam protection
  const [numA] = useState(() => 4);
  const [numB] = useState(() => 5);
  const [verificationAnswer, setVerificationAnswer] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submissionResult, setSubmissionResult] = useState<SubmissionResult | null>(null);

  // Reference Code Lookup State
  const [lookupCode, setLookupCode] = useState('');
  const [lookupResult, setLookupResult] = useState<any | null>(null);
  const [lookupError, setLookupError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          category,
          subject,
          message,
          honeypot,
          verificationAnswer: Number(verificationAnswer),
          expectedAnswer: numA + numB,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        setErrorMsg(data.error || 'Could not submit enquiry. Please verify all fields.');
      } else {
        setSubmissionResult(data);
        setLookupCode(data.referenceCode);
        setFullName('');
        setEmail('');
        setPhone('');
        setSubject('');
        setMessage('');
        setVerificationAnswer('');
      }
    } catch (err) {
      setErrorMsg('Network error communicating with the temple secretariat server. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLookupError(null);
    setLookupResult(null);
    if (!lookupCode.trim()) return;

    try {
      const res = await fetch(`/api/contact/${encodeURIComponent(lookupCode.trim())}`);
      const data = await res.json();
      if (!res.ok || !data.found) {
        setLookupError(data.error || 'Reference code not found.');
      } else {
        setLookupResult(data.enquiry);
      }
    } catch {
      setLookupError('Unable to check reference code right now.');
    }
  };

  const embedMapUrl =
    'https://maps.google.com/maps?q=ISKCON%20Temple%20Sector%2011%20Raj%20Nagar%20Ghaziabad%20201002&t=&z=15&ie=UTF8&iwloc=&output=embed';

  return (
    <div className="manuscript-bg">
      <PageSEO />
      <PageHeader
        kicker="TEMPLE SECRETARIAT & PUBLIC ENQUIRY REGISTRY"
        title="Connect With ISKCON Ghaziabad"
        subtitle="Official postal address, verified institutional contact details, departmental enquiry channels, and the Temple Secretariat correspondence desk for Sri Sri Radha Madan Mohan Mandir, Raj Nagar, Ghaziabad."
        metadataItems={[
          'R-11/35, Sector 11, Raj Nagar',
          'Phone: +91 92176 40062',
          'Official Portal: iskconghaziabad.com',
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-20">
        {/* VERIFIED CONTACT DIRECTORY & DEPARTMENTAL ENQUIRY GUIDE */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Verified Institutional Directory (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FFF9EF] border-2 border-[#C6A15B] p-6 sm:p-8 rounded-sm space-y-5">
              <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
                Official Sanctuary Directory
              </div>
              <h2 className="font-heading text-2xl font-bold text-[#641E24]">
                ISKCON Sri Sri Radha Madan Mohan Mandir
              </h2>

              <dl className="space-y-4 text-sm font-body text-[#38271F]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#641E24] shrink-0 mt-0.5" />
                  <div>
                    <dt className="font-nav text-xs font-semibold uppercase tracking-wider text-[#641E24]">
                      Verified Postal Address:
                    </dt>
                    <dd className="mt-0.5">
                      R-11/35, Sector 11, Raj Nagar, Ghaziabad, Uttar Pradesh 201002, India
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#641E24] shrink-0 mt-0.5" />
                  <div>
                    <dt className="font-nav text-xs font-semibold uppercase tracking-wider text-[#641E24]">
                      Published Contact Number:
                    </dt>
                    <dd className="mt-0.5">
                      <a href="tel:+919217640062" className="text-[#641E24] font-semibold underline">
                        +91 92176 40062
                      </a>
                      <span className="block text-xs text-[#38271F]/70 mt-0.5">
                        Published temple contact number (subject to current verification).
                      </span>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe className="w-5 h-5 text-[#641E24] shrink-0 mt-0.5" />
                  <div>
                    <dt className="font-nav text-xs font-semibold uppercase tracking-wider text-[#641E24]">
                      Official Institutional Website:
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href="https://iskconghaziabad.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#641E24] font-semibold underline"
                      >
                        https://iskconghaziabad.com/
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Five Departmental Enquiry Sections */}
            <div className="bg-[#F6EFE2] border border-[#C6A15B]/60 p-6 rounded-sm space-y-4">
              <div className="text-xs font-nav uppercase tracking-widest text-[#641E24] font-semibold">
                Departmental Correspondence Guide
              </div>
              <div className="space-y-3 text-xs sm:text-sm font-body text-[#38271F] divide-y divide-[#C6A15B]/30">
                <div className="pt-2 first:pt-0">
                  <strong className="font-nav text-[#641E24] block">1. General Enquiries</strong>
                  Institutional questions, historical archive correspondence, and school/university educational group visits.
                </div>
                <div className="pt-2.5">
                  <strong className="font-nav text-[#641E24] block">2. Visit-Related &amp; Guesthouse Enquiries</strong>
                  Darshan timings, senior citizen assistance, and fifteen-room guesthouse availability.
                </div>
                <div className="pt-2.5">
                  <strong className="font-nav text-[#641E24] block">3. Festival Information Enquiries</strong>
                  Special schedules for Sri Krishna Janmashtami, Ratha Yatra, Gaura Purnima, Radhashtami, and Nityananda Trayodashi.
                </div>
                <div className="pt-2.5">
                  <strong className="font-nav text-[#641E24] block">4. Volunteering &amp; Youth Seva Enquiries</strong>
                  Joining Bhagavad-gita study circles, garland सेवा, festival coordination, or book distribution.
                </div>
                <div className="pt-2.5">
                  <strong className="font-nav text-[#641E24] block">5. Donation &amp; Seva Sponsorship Enquiries</strong>
                  For security and institutional authenticity, temple donations and Annadana sponsorships should only be completed in person at the official Raj Nagar temple receipt desk or via the verified official website:{' '}
                  <a
                    href="https://iskconghaziabad.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#641E24] font-semibold underline"
                  >
                    iskconghaziabad.com
                  </a>
                  .
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Genuine Backend-Connected Contact Form (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-[#FFF9EF] border-2 border-[#C6A15B] p-6 sm:p-10 rounded-sm space-y-6">
              <div>
                <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
                  Secretariat Correspondence Desk
                </div>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#641E24] mt-1">
                  Submit an Official Enquiry
                </h2>
                <p className="text-xs sm:text-sm font-body text-[#38271F]/85 mt-1">
                  All submissions are validated and logged by the server in the Secretariat Desk Register, returning a verifiable reference number.
                </p>
              </div>

              {submissionResult && (
                <div
                  role="status"
                  className="bg-[#F6EFE2] border-2 border-[#641E24] p-5 rounded-sm space-y-2"
                >
                  <div className="flex items-center gap-2 text-[#641E24] font-heading font-bold text-lg">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Enquiry Formally Recorded · Ref: {submissionResult.referenceCode}</span>
                  </div>
                  <p className="text-xs sm:text-sm font-body text-[#38271F]">
                    {submissionResult.message}
                  </p>
                  <div className="text-xs font-nav text-[#38271F]/80 pt-1">
                    <strong>Logged for:</strong> {submissionResult.summary.fullName} ({submissionResult.summary.email}) ·{' '}
                    <strong>Category:</strong> {submissionResult.summary.category}
                  </div>
                </div>
              )}

              {errorMsg && (
                <div
                  role="alert"
                  className="bg-[#641E24]/10 border border-[#641E24] p-4 rounded-sm flex items-start gap-3 text-xs sm:text-sm font-body text-[#641E24]"
                >
                  <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Honeypot anti-spam field (hidden from human visitors) */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website-hp">Leave this field blank</label>
                  <input
                    id="website-hp"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-fullname"
                      className="block text-xs font-nav font-semibold uppercase tracking-wider text-[#641E24] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-fullname"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full px-3.5 py-2.5 text-sm font-body bg-white border border-[#C6A15B] rounded-sm text-[#38271F] focus:outline-2 focus:outline-[#641E24]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-nav font-semibold uppercase tracking-wider text-[#641E24] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 text-sm font-body bg-white border border-[#C6A15B] rounded-sm text-[#38271F] focus:outline-2 focus:outline-[#641E24]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-nav font-semibold uppercase tracking-wider text-[#641E24] mb-1.5"
                    >
                      Phone Number (Optional)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full px-3.5 py-2.5 text-sm font-body bg-white border border-[#C6A15B] rounded-sm text-[#38271F] focus:outline-2 focus:outline-[#641E24]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-category"
                      className="block text-xs font-nav font-semibold uppercase tracking-wider text-[#641E24] mb-1.5"
                    >
                      Enquiry Category *
                    </label>
                    <select
                      id="contact-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm font-body bg-white border border-[#C6A15B] rounded-sm text-[#38271F] focus:outline-2 focus:outline-[#641E24]"
                    >
                      <option value="General Enquiry">General Enquiry</option>
                      <option value="Visit & Guesthouse Enquiry">Visit &amp; Guesthouse Enquiry</option>
                      <option value="Festival Information Enquiry">Festival Information Enquiry</option>
                      <option value="Volunteering & Youth Seva">Volunteering &amp; Youth Seva</option>
                      <option value="Historical Archive Feedback">Historical Archive Feedback</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-nav font-semibold uppercase tracking-wider text-[#641E24] mb-1.5"
                  >
                    Subject *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Brief subject of your enquiry"
                    className="w-full px-3.5 py-2.5 text-sm font-body bg-white border border-[#C6A15B] rounded-sm text-[#38271F] focus:outline-2 focus:outline-[#641E24]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-nav font-semibold uppercase tracking-wider text-[#641E24] mb-1.5"
                  >
                    Detailed Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your question or correspondence here (minimum 15 characters)..."
                    className="w-full px-3.5 py-2.5 text-sm font-body bg-white border border-[#C6A15B] rounded-sm text-[#38271F] focus:outline-2 focus:outline-[#641E24]"
                  />
                </div>

                {/* Spam Protection Verification */}
                <div className="bg-[#F6EFE2] border border-[#C6A15B]/50 p-4 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <label
                    htmlFor="contact-verify"
                    className="text-xs font-nav font-semibold text-[#641E24]"
                  >
                    Spam Protection Check: What is {numA} + {numB}? *
                  </label>
                  <input
                    id="contact-verify"
                    type="number"
                    required
                    value={verificationAnswer}
                    onChange={(e) => setVerificationAnswer(e.target.value)}
                    placeholder="Enter sum"
                    className="w-32 px-3 py-1.5 text-sm font-body bg-white border border-[#C6A15B] rounded-sm text-[#38271F]"
                  />
                </div>

                <div className="text-[11px] font-body text-[#38271F]/75">
                  <strong>Privacy Notice:</strong> Information submitted through this form is transmitted strictly to the application backend registry for temple secretariat review and is never shared with third-party marketers.
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-6 py-3 text-xs sm:text-sm font-nav font-semibold bg-[#641E24] text-[#FFF9EF] hover:bg-[#471318] rounded-sm transition-colors cursor-pointer disabled:opacity-50"
                >
                  <Send className="w-4 h-4 text-[#C6A15B]" />
                  <span>{submitting ? 'Submitting to Registry...' : 'Submit Official Enquiry'}</span>
                </button>
              </form>
            </div>

            {/* Verify Enquiry Reference Code Tool */}
            <div className="bg-[#F6EFE2] border border-[#C6A15B]/60 p-6 rounded-sm space-y-4">
              <div className="text-xs font-nav uppercase tracking-wider text-[#641E24] font-semibold">
                Verify Submitted Enquiry Status
              </div>
              <form onSubmit={handleLookup} className="flex flex-wrap items-center gap-3">
                <label htmlFor="lookup-ref-input" className="sr-only">
                  Reference Code
                </label>
                <input
                  id="lookup-ref-input"
                  type="text"
                  value={lookupCode}
                  onChange={(e) => setLookupCode(e.target.value)}
                  placeholder="Enter Ref Code (e.g. IGZ-2026-1001)"
                  className="flex-1 min-w-[200px] px-3.5 py-2 text-xs font-nav bg-white border border-[#C6A15B] rounded-sm"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-nav font-semibold bg-[#38271F] text-[#FFF9EF] rounded-sm hover:bg-[#641E24] cursor-pointer"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>Check Registry</span>
                </button>
              </form>

              {lookupResult && (
                <div className="p-3.5 bg-[#FFF9EF] border border-[#C6A15B] rounded-sm text-xs font-body space-y-1">
                  <div className="font-nav font-semibold text-[#641E24]">
                    Verified Record: {lookupResult.referenceCode} — {lookupResult.status}
                  </div>
                  <div>
                    <strong>Sender:</strong> {lookupResult.fullName} · <strong>Category:</strong>{' '}
                    {lookupResult.category} · <strong>Subject:</strong> {lookupResult.subject}
                  </div>
                </div>
              )}

              {lookupError && (
                <p className="text-xs font-body text-[#641E24]">{lookupError}</p>
              )}
            </div>
          </div>
        </section>

        {/* EMBEDDED LOCATION MAP */}
        <section className="border-t border-[#C6A15B]/45 pt-14 space-y-4">
          <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
            Sanctuary Location Map
          </div>
          <h2 className="font-heading text-2xl font-bold text-[#641E24]">
            R-11/35, Sector 11, Raj Nagar, Ghaziabad
          </h2>
          <div className="border-2 border-[#C6A15B] rounded-sm overflow-hidden h-80 bg-[#E8D8BD]">
            <iframe
              title="ISKCON Ghaziabad Contact Page Map"
              src={embedMapUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>

        <SourcesCitationBlock />
      </div>
    </div>
  );
};
