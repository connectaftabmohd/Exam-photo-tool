import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Mail } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs';

export function AboutPage() {
  return (
    <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <SEO
        title="About Us | ExamReady Tools"
        description="Learn how ExamReady Tools helps Indian students and government job applicants prepare exam photos, signatures, and PDFs securely in their browser."
        canonicalPath="/about"
      />
      <Breadcrumbs items={[{ label: 'About Us' }]} />
      <article className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-5">
        <h1 className="font-display text-3xl font-bold text-[#172033] tracking-tight">
          About ExamReady Tools
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          ExamReady Tools is built to save Indian students and competitive exam applicants time, cyber-cafe trips, and application rejections caused by mismatched photograph dimensions or strict kilobyte limits.
        </p>
        <p className="text-base text-slate-600 leading-relaxed">
          Whether you are filling out forms for SSC, UPSC, UP Police, UPSSSC, Railway Recruitment Boards (RRB), NEET UG, or JEE Main, our 20 browser-based utilities let you crop, clean signatures, adjust pixel/cm sizes, compress images under 20 KB or 50 KB, merge mark sheets into A4 PDFs, and verify age eligibility in seconds.
        </p>
        <h2 className="font-display text-xl font-bold text-[#172033] pt-2">
          Privacy-First Browser Architecture
        </h2>
        <p className="text-base text-slate-600 leading-relaxed">
          Every image and PDF utility on ExamReady Tools runs locally inside your web browser using HTML5 Canvas and client-side JavaScript libraries. Your portraits, signatures, and academic certificates are never uploaded to or stored on our servers.
        </p>
        <div className="pt-2">
          <Link
            to="/all-tools"
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#155EEF] hover:bg-[#1149C7] rounded-lg transition-colors"
          >
            Explore All 20 Tools
          </Link>
        </div>
      </article>
    </div>
  );
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Preset Update Request');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.trim().length < 10) {
      setError('Please enter your name, a valid email address, and a message of at least 10 characters.');
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <SEO
        title="Contact Us | ExamReady Tools"
        description="Contact ExamReady Tools to report a bug, suggest a new competitive exam preset, or share feedback."
        canonicalPath="/contact"
      />
      <Breadcrumbs items={[{ label: 'Contact Us' }]} />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-5 space-y-4">
          <h1 className="font-display text-3xl font-bold text-[#172033] tracking-tight">
            Contact Us
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Have a suggestion for a new state exam preset, noticed an updated notification dimension, or encountered a browser issue? Send us a note.
          </p>
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 flex items-center gap-3 text-sm text-[#172033]">
            <Mail className="w-4 h-4 text-[#155EEF] shrink-0" aria-hidden="true" />
            <span>support@examreadytools.example</span>
          </div>
        </div>

        <div className="md:col-span-7 bg-white border border-[#E2E8F0] rounded-2xl p-6">
          {submitted ? (
            <div className="py-8 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" aria-hidden="true" />
              <h2 className="font-display text-xl font-bold text-[#172033]">
                Message Recorded
              </h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Thank you, {name}. Your feedback regarding {topic} has been validated. For urgent exam deadline questions, always check the official recruitment portal directly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setMessage('');
                }}
                className="px-4 py-2 text-sm font-medium text-[#155EEF] border border-[#E2E8F0] rounded-lg hover:bg-slate-50"
              >
                Send Another Note
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label htmlFor="c-name" className="block text-xs font-medium text-slate-700 mb-1">
                  Your Name
                </label>
                <input
                  id="c-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#155EEF]"
                />
              </div>

              <div>
                <label htmlFor="c-email" className="block text-xs font-medium text-slate-700 mb-1">
                  Email Address
                </label>
                <input
                  id="c-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#155EEF]"
                />
              </div>

              <div>
                <label htmlFor="c-topic" className="block text-xs font-medium text-slate-700 mb-1">
                  Topic
                </label>
                <select
                  id="c-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-white"
                >
                  <option>Preset Update Request</option>
                  <option>New Exam Tool Suggestion</option>
                  <option>Bug Report</option>
                  <option>General Feedback</option>
                </select>
              </div>

              <div>
                <label htmlFor="c-msg" className="block text-xs font-medium text-slate-700 mb-1">
                  Message
                </label>
                <textarea
                  id="c-msg"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#155EEF]"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg p-3">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#155EEF] hover:bg-[#1149C7] rounded-lg transition-colors"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export function PrivacyPolicyPage() {
  return (
    <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      <SEO
        title="Privacy Policy | ExamReady Tools"
        description="Read how ExamReady Tools processes photographs, signatures, and PDFs locally in your browser without uploading files to external servers."
        canonicalPath="/privacy-policy"
      />
      <Breadcrumbs items={[{ label: 'Privacy Policy' }]} />
      <article className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-5 text-sm sm:text-base text-slate-600 leading-relaxed">
        <h1 className="font-display text-3xl font-bold text-[#172033]">Privacy Policy</h1>
        <p className="text-xs text-slate-500">Last updated: November 2026</p>

        <h2 className="font-display text-xl font-bold text-[#172033]">
          1. Local Browser-Based Processing
        </h2>
        <p>
          ExamReady Tools processes all uploaded photographs, handwritten signatures, document scans, and PDF builds locally inside your own web browser using the HTML5 Canvas API and client-side JavaScript libraries. We do not upload your files to remote processing servers, and we do not maintain a database of user documents.
        </p>

        <h2 className="font-display text-xl font-bold text-[#172033]">
          2. Local Device &amp; Browser Traces
        </h2>
        <p>
          While ExamReady Tools does not transmit your photographs to our servers, browser-side processing does not guarantee that your own computer, phone, or web browser leaves zero local traces. Downloaded files remain in your device&apos;s Downloads folder, and your browser may retain temporary cache or history entries until cleared by you—especially important if you use a shared or public cyber-cafe computer.
        </p>

        <h2 className="font-display text-xl font-bold text-[#172033]">
          3. Personal Information &amp; Advertising Readiness
        </h2>
        <p>
          You do not need to register or provide personal details to use any tool. In the future, if Google AdSense is enabled on reserved ad placements, third-party ad partners may use standard cookies in accordance with their respective privacy policies and regional consent prompts.
        </p>
      </article>
    </div>
  );
}

export function TermsPage() {
  return (
    <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      <SEO
        title="Terms and Conditions | ExamReady Tools"
        description="Terms of use for ExamReady Tools free browser-based photo, signature, PDF, and age calculator utilities."
        canonicalPath="/terms-and-conditions"
      />
      <Breadcrumbs items={[{ label: 'Terms and Conditions' }]} />
      <article className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-5 text-sm sm:text-base text-slate-600 leading-relaxed">
        <h1 className="font-display text-3xl font-bold text-[#172033]">Terms and Conditions</h1>
        <p>
          By accessing ExamReady Tools, you agree to use our free browser-based utilities responsibly for lawful personal and educational document preparation.
        </p>
        <h2 className="font-display text-xl font-bold text-[#172033]">User Responsibility</h2>
        <p>
          You are solely responsible for verifying the output image dimensions, file size, legibility, and compliance with the exact instructions published by your target examination board or recruitment authority before submitting any form.
        </p>
        <h2 className="font-display text-xl font-bold text-[#172033]">No Warranty</h2>
        <p>
          All tools are provided &ldquo;as is&rdquo; without warranties of uninterrupted availability or acceptance by third-party recruitment portals.
        </p>
      </article>
    </div>
  );
}

export function DisclaimerPage() {
  return (
    <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      <SEO
        title="Disclaimer | ExamReady Tools"
        description="Official non-affiliation and exam requirement verification disclaimer for ExamReady Tools."
        canonicalPath="/disclaimer"
      />
      <Breadcrumbs items={[{ label: 'Disclaimer' }]} />
      <article className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-5 text-sm sm:text-base text-slate-600 leading-relaxed">
        <h1 className="font-display text-3xl font-bold text-[#172033]">Disclaimer</h1>
        <p>
          ExamReady Tools is an independent utility website. We are not affiliated with, endorsed by, or officially connected to the Staff Selection Commission (SSC), Union Public Service Commission (UPSC), National Testing Agency (NTA), Uttar Pradesh Police Recruitment and Promotion Board (UPPRPB), UPSSSC, Railway Recruitment Boards (RRB), or any central or state government department.
        </p>
        <p>
          Official recruitment notifications change across exam cycles (including shifts toward live webcam photo capture on certain portals). Preset dimensions and kilobyte windows displayed across our tools are configurable helpers with linked official websites—please confirm active specifications directly on the relevant government portal.
        </p>
      </article>
    </div>
  );
}

export function HowToUsePage() {
  return (
    <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      <SEO
        title="How to Use ExamReady Tools | Step-by-Step Guide"
        description="Learn how to resize exam photos, clean signature scans, merge JPGs into PDFs, and check age cut-off dates safely in your browser."
        canonicalPath="/how-to-use"
      />
      <Breadcrumbs items={[{ label: 'How to Use' }]} />
      <article className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-6 text-sm sm:text-base text-slate-600 leading-relaxed">
        <h1 className="font-display text-3xl font-bold text-[#172033]">
          How to Use ExamReady Tools
        </h1>
        <ol className="space-y-4">
          <li>
            <strong className="text-[#172033]">01. Pick the right tool:</strong> Choose an exam-specific resizer (like SSC or UPSC) if you want pre-configured pixel and KB targets, or pick a general tool like Photo to 20KB or JPG to PDF.
          </li>
          <li>
            <strong className="text-[#172033]">02. Upload from your phone or PC:</strong> Drag and drop any JPG, JPEG, PNG, or WebP file. Nothing is sent over the network.
          </li>
          <li>
            <strong className="text-[#172033]">03. Crop &amp; customize settings:</strong> Adjust zoom, position, rotation, width/height, and target file size in KB to match your official application notice.
          </li>
          <li>
            <strong className="text-[#172033]">04. Inspect the live comparison:</strong> Check both pixel dimensions and exact KB output on the preview card before downloading.
          </li>
          <li>
            <strong className="text-[#172033]">05. Download &amp; clean up on shared PCs:</strong> Save the file directly and delete temporary downloads if you are using a public cyber-cafe computer.
          </li>
        </ol>
        <div className="pt-2">
          <Link
            to="/all-tools"
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#155EEF] hover:bg-[#1149C7] rounded-lg"
          >
            Go to All Tools
          </Link>
        </div>
      </article>
    </div>
  );
}

export function NotFoundPage() {
  return (
    <div className="max-w-[700px] mx-auto px-4 sm:px-6 py-16 text-center space-y-5">
      <SEO
        title="Page Not Found (404) | ExamReady Tools"
        description="The page you requested could not be found on ExamReady Tools."
        noindex
      />
      <p className="font-mono text-sm font-semibold text-[#155EEF]">404</p>
      <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#172033] tracking-tight">
        Page Not Found
      </h1>
      <p className="text-base text-slate-600">
        The document tool or guide you are looking for may have moved. Browse all 20 working tools or return to the homepage.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          to="/"
          className="px-5 py-2.5 text-sm font-semibold text-white bg-[#155EEF] hover:bg-[#1149C7] rounded-lg"
        >
          Back to Homepage
        </Link>
        <Link
          to="/all-tools"
          className="px-5 py-2.5 text-sm font-semibold text-[#172033] bg-white border border-[#E2E8F0] hover:bg-slate-50 rounded-lg"
        >
          Explore All Tools
        </Link>
      </div>
    </div>
  );
}
