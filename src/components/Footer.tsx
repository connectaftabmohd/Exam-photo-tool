import { Link } from 'react-router-dom';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-[#E2E8F0] mt-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-[#E2E8F0]">
          {/* Brand */}
          <div className="space-y-3">
            <Link to="/" className="inline-flex items-center gap-2 font-display font-bold text-lg text-[#172033]">
              <img src="/favicon.svg" alt="" className="w-6 h-6" width={24} height={24} />
              <span>ExamReady Tools</span>
            </Link>
            <p className="text-sm text-slate-600 leading-relaxed">
              Prepare Your Exam Documents in Seconds. Free browser-based photo, signature, PDF, and age eligibility utilities for Indian competitive exams.
            </p>
            <p className="text-xs text-slate-500 leading-relaxed">
              100% browser-side processing. Uploaded files stay on your device.
            </p>
          </div>

          {/* Exam Tools */}
          <div>
            <h3 className="font-display text-sm font-semibold text-[#172033] mb-3">
              Exam-Specific Tools
            </h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><Link to="/ssc-photo-resizer" className="hover:text-[#155EEF] transition-colors">SSC Photo Resizer</Link></li>
              <li><Link to="/upsc-photo-resizer" className="hover:text-[#155EEF] transition-colors">UPSC Photo Resizer</Link></li>
              <li><Link to="/upsc-signature-resizer" className="hover:text-[#155EEF] transition-colors">UPSC Signature Resizer</Link></li>
              <li><Link to="/up-police-photo-resizer" className="hover:text-[#155EEF] transition-colors">UP Police Photo Resizer</Link></li>
              <li><Link to="/upsssc-photo-resizer" className="hover:text-[#155EEF] transition-colors">UPSSSC Photo Resizer</Link></li>
              <li><Link to="/neet-photo-resizer" className="hover:text-[#155EEF] transition-colors">NEET Photo Resizer</Link></li>
              <li><Link to="/jee-photo-resizer" className="hover:text-[#155EEF] transition-colors">JEE Photo Resizer</Link></li>
            </ul>
          </div>

          {/* Photo, PDF & Utilities */}
          <div>
            <h3 className="font-display text-sm font-semibold text-[#172033] mb-3">
              Image, PDF &amp; Utilities
            </h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><Link to="/passport-photo-maker" className="hover:text-[#155EEF] transition-colors">Passport Photo Maker</Link></li>
              <li><Link to="/signature-resizer" className="hover:text-[#155EEF] transition-colors">Signature Resizer</Link></li>
              <li><Link to="/image-compressor" className="hover:text-[#155EEF] transition-colors">Image Compressor</Link></li>
              <li><Link to="/photo-to-20kb" className="hover:text-[#155EEF] transition-colors">Photo to 20KB</Link></li>
              <li><Link to="/photo-to-50kb" className="hover:text-[#155EEF] transition-colors">Photo to 50KB</Link></li>
              <li><Link to="/jpg-to-pdf" className="hover:text-[#155EEF] transition-colors">JPG to PDF Converter</Link></li>
              <li><Link to="/age-calculator" className="hover:text-[#155EEF] transition-colors">Age Calculator</Link></li>
            </ul>
          </div>

          {/* Resources & Legal */}
          <div>
            <h3 className="font-display text-sm font-semibold text-[#172033] mb-3">
              Resources &amp; Legal
            </h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><Link to="/all-tools" className="hover:text-[#155EEF] transition-colors">All 20 Tools</Link></li>
              <li><Link to="/how-to-use" className="hover:text-[#155EEF] transition-colors">How to Use</Link></li>
              <li><Link to="/blog" className="hover:text-[#155EEF] transition-colors">Exam Preparation Blog</Link></li>
              <li><Link to="/about" className="hover:text-[#155EEF] transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-[#155EEF] transition-colors">Contact Us</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-[#155EEF] transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions" className="hover:text-[#155EEF] transition-colors">Terms &amp; Conditions</Link></li>
              <li><Link to="/disclaimer" className="hover:text-[#155EEF] transition-colors">Disclaimer</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {year} ExamReady Tools. Not affiliated with SSC, UPSC, NTA, UPPRPB, or UPSSSC.</p>
          <p>Always verify requirements in official exam notifications before submission.</p>
        </div>
      </div>
    </footer>
  );
}
