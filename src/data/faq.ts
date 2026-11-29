export interface FAQItem {
  question: string;
  answer: string;
}

export const HOMEPAGE_FAQS: FAQItem[] = [
  {
    question: 'Are my photographs or signatures uploaded to any server?',
    answer:
      'No. Every image resize, crop, compression, background change, and PDF conversion runs locally inside your browser using the Canvas API and client-side libraries. Your files stay on your device and are never transmitted to an external server. Note that your browser and device may keep standard local download history or cache entries until you clear them.',
  },
  {
    question: 'How do I compress a photo to an exact KB limit like 20 KB or 50 KB?',
    answer:
      'Open Photo to 20KB, Photo to 50KB, or any Exam Photo Resizer, upload your image, set your preferred pixel dimensions, and enter your target file size in KB. The tool iteratively tunes JPEG compression quality to stay under your selected limit while keeping facial details sharp.',
  },
  {
    question: 'Why do official exam portals reject photos even when the file size is small?',
    answer:
      'Most Indian government recruitment portals check three rules together: exact file format (usually JPG/JPEG, not PNG or WebP renamed), file size range (for example 20 KB to 50 KB — neither too large nor too small), and aspect ratio or pixel bounds. Using our exam presets ensures both pixel dimensions and KB size align cleanly.',
  },
  {
    question: 'Should I rely solely on default exam presets without checking the notification?',
    answer:
      'Always cross-check the latest official recruitment notification on the exam authority website (such as ssc.gov.in, upsconline.nic.in, or exams.nta.ac.in). Commissions occasionally update pixel dimensions, live-capture rules, or KB limits between exam cycles, so every preset on ExamReady Tools allows custom width, height, and KB overrides.',
  },
  {
    question: 'Can I merge multiple mark sheets or certificates into one PDF?',
    answer:
      'Yes. Open our JPG to PDF tool, add multiple JPG or PNG scans, reorder pages using the up/down controls, choose A4 or Letter page sizing, and download a single combined PDF generated entirely in your browser.',
  },
  {
    question: 'Is ExamReady Tools free to use without registration?',
    answer:
      'Yes. All 20 document preparation tools are completely free with no sign-up, no watermarks, and no daily usage limits.',
  },
];
