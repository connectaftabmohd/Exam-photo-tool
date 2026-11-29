import { FAQItem } from './faq';

export type ToolCategory = 'exam' | 'photo' | 'signature' | 'pdf' | 'utility';

export type ToolComponentType =
  | 'exam-photo-resizer'
  | 'signature-resizer'
  | 'passport-maker'
  | 'image-compressor'
  | 'image-resizer'
  | 'image-cropper'
  | 'background-changer'
  | 'signature-cleaner'
  | 'jpg-to-pdf'
  | 'png-to-jpg'
  | 'age-calculator';

export interface ToolDefinition {
  id: string;
  slug: string;
  name: string;
  shortDesc: string;
  category: ToolCategory;
  categoryLabel: string;
  popular?: boolean;
  iconName: string;
  componentType: ToolComponentType;
  presetConfig?: {
    examKey?: string;
    defaultWidth?: number;
    defaultHeight?: number;
    defaultTargetKb?: number;
    minKb?: number;
    maxKb?: number;
    aspectRatio?: number | null;
  };
  seoTitle: string;
  seoDescription: string;
  h1: string;
  intro: string;
  steps: string[];
  specs: { label: string; value: string }[];
  infoTitle: string;
  infoParagraphs: string[];
  faqs: FAQItem[];
  relatedSlugs: string[];
}

export const TOOLS: ToolDefinition[] = [
  // 1
  {
    id: 'ssc-photo-resizer',
    slug: '/ssc-photo-resizer',
    name: 'SSC Photo Resizer',
    shortDesc: 'Resize and compress SSC exam photos to 3.5 × 4.5 cm and 20–50 KB in JPG/JPEG.',
    category: 'exam',
    categoryLabel: 'Exam Photo Tools',
    popular: true,
    iconName: 'BadgeCheck',
    componentType: 'exam-photo-resizer',
    presetConfig: { examKey: 'ssc-photo-resizer', defaultWidth: 350, defaultHeight: 450, defaultTargetKb: 42 },
    seoTitle: 'SSC Photo Resizer Online – Resize Photo & Signature Free',
    seoDescription:
      'Resize and compress your photo for SSC applications online. Adjust image dimensions, file size and download your SSC-ready photograph for free.',
    h1: 'SSC Photo Resizer Online – Free Photo & Signature Tool',
    intro:
      'Prepare your Staff Selection Commission photograph cleanly in seconds. Crop to passport proportions, target 20–50 KB in JPG format, and preview sharpness before downloading.',
    steps: [
      'Drop or choose your portrait photo (JPG, JPEG, or PNG).',
      'Reposition and zoom inside the 3.5 × 4.5 cm frame so your face and ears are centered.',
      'Select a preset or customize pixel dimensions and target KB (default 42 KB).',
      'Inspect the live compressed preview and download the final JPG file.',
    ],
    specs: [
      { label: 'Default Preset Size', value: '350 × 450 px (3.5 × 4.5 cm)' },
      { label: 'Typical File Size Window', value: '20 KB – 50 KB (configurable)' },
      { label: 'Output Format', value: 'JPG / JPEG' },
      { label: 'Processing Location', value: '100% Client-Side Browser' },
    ],
    infoTitle: 'Why Proper Aspect Ratio Matters for SSC Uploads',
    infoParagraphs: [
      'Squashing a wide selfie into a narrow passport box distorts facial proportions, which can trigger automated verification mismatches. Using an interactive crop frame before resizing preserves natural head proportions.',
      'Note that newer SSC OTR portals also offer webcam capture alongside file uploads for certain exams—always review the official SSC notification instructions for your specific exam cycle.',
    ],
    faqs: [
      {
        question: 'What is the ideal target KB inside the 20–50 KB SSC window?',
        answer:
          'Targeting 40 KB to 45 KB keeps your image comfortably inside both boundaries while retaining strong facial clarity.',
      },
      {
        question: 'Can I change the width and height for a different SSC post?',
        answer:
          'Yes. You can switch presets or type any custom pixel width, height, and KB target directly in the controls.',
      },
    ],
    relatedSlugs: ['/image-compressor', '/signature-resizer', '/photo-to-20kb', '/image-resizer'],
  },
  // 2
  {
    id: 'upsc-photo-resizer',
    slug: '/upsc-photo-resizer',
    name: 'UPSC Photo Resizer',
    shortDesc: 'Format UPSC CSE, NDA & CDS photographs within 350–1000 px and 20–300 KB.',
    category: 'exam',
    categoryLabel: 'Exam Photo Tools',
    popular: true,
    iconName: 'Landmark',
    componentType: 'exam-photo-resizer',
    presetConfig: { examKey: 'upsc-photo-resizer', defaultWidth: 550, defaultHeight: 550, defaultTargetKb: 120 },
    seoTitle: 'UPSC Photo Resize Online – Free OTR & Exam Photo Tool',
    seoDescription:
      'Resize and compress UPSC application photos online (350×350 to 1000×1000 px, 20–300 KB) locally in your browser with zero uploads.',
    h1: 'UPSC Photo Resize Online – OTR & Application Photo Tool',
    intro:
      'Crop and resize your candidate photograph for UPSC Civil Services, CDS, NDA, and OTR registrations with configurable square or portrait pixel bounds.',
    steps: [
      'Upload your clear portrait photograph from your computer or phone.',
      'Frame your head and shoulders cleanly using the crop and zoom slider.',
      'Choose 550 × 550 px (1:1) or enter custom UPSC dimensions and KB target.',
      'Download your verified JPG image directly to your device.',
    ],
    specs: [
      { label: 'Default Preset Size', value: '550 × 550 px (configurable 350–1000 px)' },
      { label: 'Typical File Size Window', value: '20 KB – 300 KB' },
      { label: 'Output Format', value: 'JPG / JPEG' },
      { label: 'Privacy', value: 'Local Browser Canvas Processing' },
    ],
    infoTitle: 'Preparing Photographs for UPSC Online Applications',
    infoParagraphs: [
      'UPSC One-Time Registration and recruitment portals commonly require a clear face occupying roughly three-quarters of the frame against a plain white backdrop.',
      'If your background is slightly dim or tinted, clean it first with our Photo Background Changer before setting your exact UPSC pixel dimensions here.',
    ],
    faqs: [
      {
        question: 'Does UPSC accept 350 × 350 px or portrait dimensions?',
        answer:
          'UPSC notifications typically specify minimum 350×350 px and maximum 1000×1000 px in JPG format. Use the preset switcher or custom fields to match your current notification.',
      },
      {
        question: 'Can I keep the photo sharper at 120 KB instead of 25 KB?',
        answer:
          'Yes! Since UPSC permits up to 300 KB on most cycles, targeting 100–150 KB gives crisp, studio-grade facial detail.',
      },
    ],
    relatedSlugs: ['/upsc-signature-resizer', '/passport-photo-maker', '/photo-background-changer', '/age-calculator'],
  },
  // 3
  {
    id: 'upsc-signature-resizer',
    slug: '/upsc-signature-resizer',
    name: 'UPSC Signature Resizer',
    shortDesc: 'Crop, sharpen, and resize UPSC signature scans in JPG between 20 KB and 300 KB.',
    category: 'exam',
    categoryLabel: 'Exam Photo Tools',
    iconName: 'PenTool',
    componentType: 'exam-photo-resizer',
    presetConfig: { examKey: 'upsc-signature-resizer', defaultWidth: 500, defaultHeight: 250, defaultTargetKb: 60 },
    seoTitle: 'UPSC Signature Resizer – Online Signature Resize Tool | ExamReady Tools',
    seoDescription:
      'Resize and compress your handwritten UPSC signature scan in your browser. Supports custom pixel bounds, contrast clarity, and JPG output.',
    h1: 'UPSC Signature Resizer',
    intro:
      'Format your black-ink handwritten signature for UPSC OTR and exam portals with tight cropping, clean proportions, and exact KB sizing.',
    steps: [
      'Upload a photograph or scan of your black-ink signature on unruled white paper.',
      'Zoom and crop tightly around the signature strokes without clipping edges.',
      'Pick the landscape or square preset or type custom dimensions.',
      'Download the final JPG and verify legibility on screen.',
    ],
    specs: [
      { label: 'Default Preset Size', value: '500 × 250 px (or 350 × 350 px)' },
      { label: 'Typical File Size Window', value: '20 KB – 300 KB' },
      { label: 'Output Format', value: 'JPG / JPEG' },
      { label: 'Ink Recommendation', value: 'Black ink on plain white paper' },
    ],
    infoTitle: 'Avoiding Common UPSC Signature Upload Issues',
    infoParagraphs: [
      'Signatures photographed under indoor yellow bulbs often look dim or low-contrast. If your paper looks grey, pass it through our Signature Background Cleaner first so the background turns pure white.',
      'Always keep your signature oriented horizontally and avoid capital-letter block signatures unless expressly instructed.',
    ],
    faqs: [
      {
        question: 'My UPSC portal asks for at least 350 px on both sides—what should I choose?',
        answer:
          'Switch to the 350 × 350 px square preset or enter 400 × 400 px in custom dimensions.',
      },
      {
        question: 'Should I use black or blue ink?',
        answer:
          'Most UPSC bulletins advise signing with a black ink pen on white paper for clear scanning.',
      },
    ],
    relatedSlugs: ['/signature-background-cleaner', '/upsc-photo-resizer', '/signature-resizer', '/photo-to-50kb'],
  },
  // 4
  {
    id: 'up-police-photo-resizer',
    slug: '/up-police-photo-resizer',
    name: 'UP Police Photo Resizer',
    shortDesc: 'Prepare 35 × 45 mm UPPRPB Constable & SI photos within 20 KB to 50 KB.',
    category: 'exam',
    categoryLabel: 'Exam Photo Tools',
    popular: true,
    iconName: 'ShieldCheck',
    componentType: 'exam-photo-resizer',
    presetConfig: { examKey: 'up-police-photo-resizer', defaultWidth: 350, defaultHeight: 450, defaultTargetKb: 40 },
    seoTitle: 'UP Police Photo Resize Online – 20KB to 50KB JPG Tool',
    seoDescription:
      'Resize and compress UP Police (UPPRPB) application photos online to 35×45 mm and 20–50 KB in JPG format directly in your browser.',
    h1: 'UP Police Photo Resize Online (UPPRPB 20KB – 50KB)',
    intro:
      'Quickly crop and compress your passport photograph for Uttar Pradesh Police Constable, SI, and Computer Operator application forms.',
    steps: [
      'Upload your recent colour photograph.',
      'Adjust the crop box to the 35 × 45 mm vertical aspect ratio.',
      'Set your target size inside 20–50 KB (default 40 KB).',
      'Preview and download the JPG file ready for UPPRPB upload.',
    ],
    specs: [
      { label: 'Default Preset Size', value: '350 × 450 px (35 × 45 mm)' },
      { label: 'Typical File Size Window', value: '20 KB – 50 KB' },
      { label: 'Output Format', value: 'JPG / JPEG' },
      { label: 'Recommended Backdrop', value: 'White or light grey' },
    ],
    infoTitle: 'Checklist Before Submitting UP Police Photographs',
    infoParagraphs: [
      'Ensure your face is clearly visible with neutral expression, eyes open, and zero glare on spectacles. UPPRPB instructions typically advise against tinted glasses or head coverings except for religious reasons where full facial features remain visible.',
    ],
    faqs: [
      {
        question: 'Can I also resize my UP Police signature here?',
        answer:
          'You can use our Signature Resizer or Photo to 20KB tool for 5–20 KB UP Police signature uploads.',
      },
    ],
    relatedSlugs: ['/upsssc-photo-resizer', '/signature-resizer', '/photo-to-20kb', '/age-calculator'],
  },
  // 5
  {
    id: 'upsssc-photo-resizer',
    slug: '/upsssc-photo-resizer',
    name: 'UPSSSC Photo Resizer',
    shortDesc: 'Resize UPSSSC PET, Lekhpal & VDO photos to 3.5 × 4.5 cm under 50 KB.',
    category: 'exam',
    categoryLabel: 'Exam Photo Tools',
    iconName: 'FileCheck2',
    componentType: 'exam-photo-resizer',
    presetConfig: { examKey: 'upsssc-photo-resizer', defaultWidth: 350, defaultHeight: 450, defaultTargetKb: 40 },
    seoTitle: 'UPSSSC Photo Resizer – PET & Mains Photo Tool | ExamReady Tools',
    seoDescription:
      'Resize and compress photographs for UPSSSC PET, VDO, and Lekhpal forms to 3.5 × 4.5 cm and under 50 KB in your browser.',
    h1: 'UPSSSC Photo Resizer (PET & State Exams)',
    intro:
      'Configure your photograph to 3.5 × 4.5 cm dimensions and under 50 KB for UPSSSC Preliminary Eligibility Test and departmental recruitments.',
    steps: [
      'Choose or drag your portrait photograph into the tool.',
      'Center your face within the 3.5 × 4.5 cm frame.',
      'Choose the standard or legacy UPSSSC pixel preset and target KB.',
      'Download your compressed JPG or PNG photo.',
    ],
    specs: [
      { label: 'Default Preset Size', value: '350 × 450 px (or 140 × 175 px legacy)' },
      { label: 'Typical File Size Window', value: '20 KB – 50 KB' },
      { label: 'Supported Formats', value: 'JPG / JPEG / PNG' },
      { label: 'Privacy', value: 'Zero Server Upload' },
    ],
    infoTitle: 'UPSSSC PET & Mains Photo Guidance',
    infoParagraphs: [
      'Older UPSSSC portal stages sometimes used compact pixel boxes while newer OTR interfaces accept standard 350 × 450 px uploads. Both presets are available with one click, plus full manual pixel entry.',
    ],
    faqs: [
      {
        question: 'How do I check my exact UPSSSC advertisement photo rule?',
        answer:
          'Open your advertisement PDF on upsssc.gov.in under the "Instructions for Uploading Photo & Signature" section and enter those exact numbers here.',
      },
    ],
    relatedSlugs: ['/up-police-photo-resizer', '/ssc-photo-resizer', '/signature-resizer', '/photo-to-50kb'],
  },
  // 6
  {
    id: 'neet-photo-resizer',
    slug: '/neet-photo-resizer',
    name: 'NEET Photo Resizer',
    shortDesc: 'Switch between NEET Passport (3.5×4.5 cm) and Postcard (4×6 in) photo presets.',
    category: 'exam',
    categoryLabel: 'Exam Photo Tools',
    iconName: 'Stethoscope',
    componentType: 'exam-photo-resizer',
    presetConfig: { examKey: 'neet-photo-resizer', defaultWidth: 413, defaultHeight: 531, defaultTargetKb: 120 },
    seoTitle: 'NEET Photo Resizer – Passport & 4x6 Postcard Size | ExamReady Tools',
    seoDescription:
      'Resize NEET UG Passport and 4×6 Postcard photographs between 10 KB and 200 KB in JPG format directly in your browser.',
    h1: 'NEET Photo Resizer (Passport & Postcard Size)',
    intro:
      'Prepare both required NTA NEET UG photograph formats—standard Passport size and 4×6 inch Postcard size—within 10 KB to 200 KB.',
    steps: [
      'Upload your recent high-resolution portrait on a white background.',
      'Select either Passport (413 × 531 px) or Postcard (600 × 900 px).',
      'Crop so ~80% of the frame shows your face and ears clearly.',
      'Set target KB (10–200 KB) and download your JPG.',
    ],
    specs: [
      { label: 'Passport Preset', value: '413 × 531 px (3.5 × 4.5 cm)' },
      { label: 'Postcard Preset', value: '600 × 900 px (4 × 6 inch aspect)' },
      { label: 'Typical File Size Window', value: '10 KB – 200 KB' },
      { label: 'Output Format', value: 'JPG / JPEG' },
    ],
    infoTitle: 'Preparing Both NEET Passport & Postcard Photos',
    infoParagraphs: [
      'NTA NEET UG applications historically ask candidates to upload two versions of the same recent photograph: a passport-sized file and a larger 4×6 postcard-sized file.',
      'Starting from a sharp original camera image ensures your 600 × 900 px postcard export remains crisp when printed for exam-day attendance sheets.',
    ],
    faqs: [
      {
        question: 'Can I make both Passport and Postcard sizes from the same photo?',
        answer:
          'Yes. Process and download the Passport preset first, then click the Postcard preset button and download the second JPG.',
      },
    ],
    relatedSlugs: ['/jee-photo-resizer', '/passport-photo-maker', '/photo-background-changer', '/jpg-to-pdf'],
  },
  // 7
  {
    id: 'jee-photo-resizer',
    slug: '/jee-photo-resizer',
    name: 'JEE Photo Resizer',
    shortDesc: 'Format NTA JEE Main photographs cleanly in JPG within 10 KB to 300 KB.',
    category: 'exam',
    categoryLabel: 'Exam Photo Tools',
    iconName: 'Atom',
    componentType: 'exam-photo-resizer',
    presetConfig: { examKey: 'jee-photo-resizer', defaultWidth: 413, defaultHeight: 531, defaultTargetKb: 120 },
    seoTitle: 'JEE Main Photo Resizer – Online NTA Photo Tool | ExamReady Tools',
    seoDescription:
      'Resize and compress JEE Main application photos in JPG format (10 KB – 300 KB) locally inside your browser.',
    h1: 'JEE Main Photo Resizer',
    intro:
      'Crop and compress your passport photograph for NTA JEE Main Session registrations with customizable pixel dimensions and target file size.',
    steps: [
      'Upload your clear portrait photograph against a light background.',
      'Adjust crop position so 80% of the frame covers your face and ears.',
      'Set your target KB inside the NTA range and preview.',
      'Download the final JPG file.',
    ],
    specs: [
      { label: 'Default Preset Size', value: '413 × 531 px (3.5 × 4.5 cm)' },
      { label: 'Typical File Size Window', value: '10 KB – 300 KB' },
      { label: 'Output Format', value: 'JPG / JPEG' },
      { label: 'Privacy', value: 'Browser-Only Processing' },
    ],
    infoTitle: 'JEE Main Document Upload Tips',
    infoParagraphs: [
      'Keep your photograph natural without heavy mobile beauty filters, sunglasses, or caps. If your background has uneven wall colour, clean it with our Photo Background Changer first.',
    ],
    faqs: [
      {
        question: 'What if the active JEE bulletin states 10 KB to 200 KB?',
        answer:
          'Simply drag or type 120 KB (or any value under 200 KB) into the target KB control before downloading.',
      },
    ],
    relatedSlugs: ['/neet-photo-resizer', '/signature-resizer', '/jpg-to-pdf', '/photo-to-100kb'],
  },
  // 8
  {
    id: 'passport-photo-maker',
    slug: '/passport-photo-maker',
    name: 'Passport Photo Maker',
    shortDesc: 'Create single 35×45 mm / 2×2 in passport photos or printable 4×6 and A4 sheets.',
    category: 'photo',
    categoryLabel: 'Photo Tools',
    popular: true,
    iconName: 'UserSquare2',
    componentType: 'passport-maker',
    seoTitle: 'Passport Size Photo Maker Online – Single & 4x6 Print Sheet',
    seoDescription:
      'Create Indian 35×45 mm or 2×2 inch passport photos online. Download a single compressed JPG, printable 4×6 / A4 PDF, or ZIP bundle.',
    h1: 'Passport Size Photo Maker Online (Single & Printable Sheets)',
    intro:
      'Turn any clear front-facing portrait into standard Indian 35 × 45 mm or 2 × 2 inch passport photos—and optionally arrange 6 or 8 copies on a ready-to-print sheet.',
    steps: [
      'Upload a bright front-facing portrait.',
      'Select standard size (35×45 mm India, 2×2 inch Visa, or 35×35 mm) and align your face.',
      'Choose single photo download or a 4×6 / A4 multi-photo print layout.',
      'Download your crisp JPG sheet or digital photo immediately.',
    ],
    specs: [
      { label: 'Standard Ratios', value: '35 × 45 mm, 2 × 2 in, 35 × 35 mm' },
      { label: 'Sheet Layouts', value: 'Single Photo, 4×6 Sheet (6/8 copies), A4 Sheet' },
      { label: 'Background Border', value: 'Optional thin cut guides' },
      { label: 'Output Format', value: 'High-Resolution JPG' },
    ],
    infoTitle: 'Save Money on Photo Studio Prints',
    infoParagraphs: [
      'Generating a 4×6 inch sheet with 8 aligned passport photos lets you print studio-grade physical copies at any neighbourhood print kiosk for a fraction of normal studio fees.',
    ],
    faqs: [
      {
        question: 'Can I download just one digital photo for online forms?',
        answer:
          'Yes! Switch the export mode to "Single Digital Photo" and adjust target KB if needed.',
      },
    ],
    relatedSlugs: ['/photo-background-changer', '/ssc-photo-resizer', '/image-cropper', '/photo-to-50kb'],
  },
  // 9
  {
    id: 'signature-resizer',
    slug: '/signature-resizer',
    name: 'Signature Resizer',
    shortDesc: 'Resize, crop, and darken ink contrast for any exam signature upload.',
    category: 'signature',
    categoryLabel: 'Signature Tools',
    popular: true,
    iconName: 'Signature',
    componentType: 'signature-resizer',
    seoTitle: 'Signature Resize Online Free – Crop & Resize in KB & Pixels',
    seoDescription:
      'Resize your signature online for SSC, Railway, Banking, UP Police, and university forms. Adjust width, height, contrast, and target KB.',
    h1: 'Signature Resize Online – Crop & Compress in KB',
    intro:
      'Crop tightly around your handwritten signature, boost ink legibility, and export to exact pixel dimensions and KB size (10 KB, 20 KB, 50 KB, or custom).',
    steps: [
      'Upload your signature image (JPG, JPEG, or PNG).',
      'Crop tightly around the signature and choose preset or custom dimensions.',
      'Enable optional ink contrast enhancement if the scan looks faint.',
      'Set target KB and download your ready JPG.',
    ],
    specs: [
      { label: 'Common Presets', value: '140×60 px, 200×80 px, 300×120 px, Custom' },
      { label: 'File Size Range', value: '5 KB – 100 KB configurable' },
      { label: 'Enhancement', value: 'Optional ink contrast & paper whitening' },
      { label: 'Output Format', value: 'JPG / JPEG / PNG' },
    ],
    infoTitle: 'Tips for Crisp Digital Signatures Under 20 KB',
    infoParagraphs: [
      'Excess blank white space above and below your signature wastes pixel area and makes the ink appear tiny on admit cards. Always crop closely around the strokes before resizing.',
    ],
    faqs: [
      {
        question: 'What dimensions work best for SSC and RRB signatures?',
        answer:
          'Many SSC and Railway portals specify 140×60 px or 4 cm × 2 cm between 10 KB and 20 KB. Pick that preset or enter your notification values.',
      },
    ],
    relatedSlugs: ['/signature-background-cleaner', '/upsc-signature-resizer', '/photo-to-20kb', '/image-cropper'],
  },
  // 10
  {
    id: 'image-compressor',
    slug: '/image-compressor',
    name: 'Image Compressor',
    shortDesc: 'Compress JPG, PNG, and WebP files by target KB or quality slider in your browser.',
    category: 'photo',
    categoryLabel: 'Photo Tools',
    popular: true,
    iconName: 'Minimize2',
    componentType: 'image-compressor',
    seoTitle: 'Image Compressor Online – Reduce Photo Size in KB | ExamReady Tools',
    seoDescription:
      'Compress JPG, PNG, and WebP images to an exact KB target or percentage quality locally in your browser without losing visual clarity.',
    h1: 'Online Image Compressor (Exact KB & Quality Control)',
    intro:
      'Shrink oversized phone photos and document scans from megabytes down to your exact target KB while viewing real-time file size savings.',
    steps: [
      'Upload any JPG, PNG, or WebP image.',
      'Choose "Target File Size (KB)" or "Manual Quality Slider".',
      'Optionally cap maximum width/height for sharper low-KB results.',
      'Compare original vs compressed size and download.',
    ],
    specs: [
      { label: 'Compression Modes', value: 'Exact Target KB & Quality Slider' },
      { label: 'Supported Inputs', value: 'JPG, JPEG, PNG, WebP' },
      { label: 'Output Formats', value: 'JPG / WebP / PNG' },
      { label: 'Speed', value: 'Instant Client-Side Processing' },
    ],
    infoTitle: 'How Smart Binary-Search Compression Works',
    infoParagraphs: [
      'Instead of guessing a random quality number like 50%, our browser compressor runs a fast binary search over JPEG quality values to find the highest possible visual fidelity that fits under your KB limit.',
    ],
    faqs: [
      {
        question: 'Why did my PNG barely shrink until I switched to JPG?',
        answer:
          'PNG uses lossless compression, which keeps large file sizes for photographs. Switching photographic images to JPG gives 5×–15× smaller file sizes.',
      },
    ],
    relatedSlugs: ['/photo-to-20kb', '/photo-to-50kb', '/photo-to-100kb', '/jpg-to-pdf'],
  },
  // 11
  {
    id: 'photo-to-20kb',
    slug: '/photo-to-20kb',
    name: 'Photo to 20KB',
    shortDesc: 'Compress photos and signatures cleanly under 20 KB without ugly artifacts.',
    category: 'photo',
    categoryLabel: 'Photo Tools',
    iconName: 'Gauge',
    componentType: 'image-compressor',
    presetConfig: { defaultTargetKb: 18, maxKb: 20 },
    seoTitle: 'Photo Compress to 20KB Online Free – JPG & Signature Tool',
    seoDescription:
      'Compress photo to 20KB online for free without losing facial or signature clarity. Smart pixel scaling and JPEG optimization in your browser.',
    h1: 'Photo Compress to 20KB Online Free',
    intro:
      'Hit strict 20 KB upload caps required by banking, railway, signature, and state portals without turning facial details or ink into blurry blocks.',
    steps: [
      'Upload your photo or signature scan.',
      'Keep the pre-set 18 KB target (safely under 20 KB) or adjust between 10–20 KB.',
      'Enable auto-dimension fit if your original file is multi-megapixel.',
      'Download your verified sub-20 KB JPG file.',
    ],
    specs: [
      { label: 'Default Target', value: '18 KB (strictly ≤ 20 KB)' },
      { label: 'Recommended Max Side', value: '300 – 450 px for sharpest text/faces' },
      { label: 'Output Format', value: 'JPG / JPEG' },
      { label: 'Privacy', value: 'Processed Locally' },
    ],
    infoTitle: 'Getting Clear Faces Inside 20 KB',
    infoParagraphs: [
      'When compressing to 20 KB, limiting image dimensions to ~300–400 pixels allows the JPEG encoder to allocate far more bits per pixel, preventing blocky noise around eyes and hair.',
    ],
    faqs: [
      {
        question: 'Will my downloaded file exceed 20.0 KB?',
        answer:
          'No. Targeting 18 KB ensures the output stays strictly below 20 KB (even under 1024-byte vs 1000-byte portal checks).',
      },
    ],
    relatedSlugs: ['/photo-to-50kb', '/signature-resizer', '/ssc-photo-resizer', '/image-compressor'],
  },
  // 12
  {
    id: 'photo-to-50kb',
    slug: '/photo-to-50kb',
    name: 'Photo to 50KB',
    shortDesc: 'Compress passport photos cleanly under 50 KB for SSC, UP Police & IBPS.',
    category: 'photo',
    categoryLabel: 'Photo Tools',
    iconName: 'Gauge',
    componentType: 'image-compressor',
    presetConfig: { defaultTargetKb: 45, maxKb: 50 },
    seoTitle: 'Photo Compress to 50KB Online Free – Exam Photo Tool',
    seoDescription:
      'Compress passport photos to 50KB online in JPG format for SSC, UP Police, IBPS, and RRB exam applications with instant preview.',
    h1: 'Photo Compress to 50KB Online Free',
    intro:
      'The most widely used file size cap across Indian competitive examinations. Reduce large studio or phone portraits to ~45 KB with crisp clarity.',
    steps: [
      'Drop your portrait photograph into the box.',
      'Adjust dimensions if needed or leave auto-optimization enabled.',
      'Verify the live KB badge shows 40–48 KB.',
      'Download your ready-to-upload JPG.',
    ],
    specs: [
      { label: 'Default Target', value: '45 KB (≤ 50 KB)' },
      { label: 'Best Use Cases', value: 'SSC, UP Police, UPSSSC, IBPS, RRB' },
      { label: 'Output Format', value: 'JPG / JPEG' },
      { label: 'Processing', value: 'Browser-Local' },
    ],
    infoTitle: 'Why 45 KB Is the Sweet Spot for 50 KB Portals',
    infoParagraphs: [
      'Some government web servers calculate kilobytes using 1024 bytes while desktop file managers sometimes show 1000-byte KB. Aiming for 44–46 KB guarantees acceptance on every system.',
    ],
    faqs: [
      {
        question: 'What if the portal says minimum 20 KB and maximum 50 KB?',
        answer:
          'Our 45 KB default sits comfortably above 20 KB and safely below 50 KB.',
      },
    ],
    relatedSlugs: ['/ssc-photo-resizer', '/up-police-photo-resizer', '/photo-to-20kb', '/photo-to-100kb'],
  },
  // 13
  {
    id: 'photo-to-100kb',
    slug: '/photo-to-100kb',
    name: 'Photo to 100KB',
    shortDesc: 'Compress ID proofs, thumb impressions & photos under 100 KB cleanly.',
    category: 'photo',
    categoryLabel: 'Photo Tools',
    iconName: 'Gauge',
    componentType: 'image-compressor',
    presetConfig: { defaultTargetKb: 90, maxKb: 100 },
    seoTitle: 'Compress Image to 100KB Online Free | ExamReady Tools',
    seoDescription:
      'Compress Aadhaar scans, ID cards, thumb impressions, and passport photos under 100 KB in your browser without server uploads.',
    h1: 'Compress Photo & Document Scan to 100KB',
    intro:
      'Ideal for ID proofs, left-thumb impressions, handwritten declarations, and high-clarity exam photographs requiring a 100 KB ceiling.',
    steps: [
      'Upload your document scan or photograph.',
      'Choose target size under 100 KB (default 90 KB).',
      'Check that text and details remain sharp in the preview.',
      'Download your compressed JPG file.',
    ],
    specs: [
      { label: 'Default Target', value: '90 KB (≤ 100 KB)' },
      { label: 'Best Use Cases', value: 'Thumb impression, IBPS declaration, ID scans' },
      { label: 'Output Format', value: 'JPG / JPEG' },
      { label: 'Privacy', value: 'Never Leaves Your Device' },
    ],
    infoTitle: 'Keeping Text Readable on Scanned Declarations at 100 KB',
    infoParagraphs: [
      'For IBPS handwritten declarations or certificate scans, keep width around 800–1000 pixels so text strokes stay sharp under 100 KB.',
    ],
    faqs: [
      {
        question: 'Can I compress a scanned Aadhaar or PAN image safely here?',
        answer:
          'Yes—because processing runs purely in your browser memory with zero network upload, sensitive ID documents stay on your own device.',
      },
    ],
    relatedSlugs: ['/image-compressor', '/photo-to-50kb', '/jpg-to-pdf', '/image-resizer'],
  },
  // 14
  {
    id: 'image-resizer',
    slug: '/image-resizer',
    name: 'Image Resizer',
    shortDesc: 'Resize images to exact pixels, cm, or mm with aspect-ratio lock and format control.',
    category: 'photo',
    categoryLabel: 'Photo Tools',
    iconName: 'Maximize2',
    componentType: 'image-resizer',
    seoTitle: 'Image Resize in Pixels, CM & MM Online | ExamReady Tools',
    seoDescription:
      'Resize images in exact pixels, centimeters, or millimeters at 200 or 300 DPI online. Lock aspect ratio and export JPG or PNG locally.',
    h1: 'Image Resize in Pixels, CM & MM Online',
    intro:
      'Set exact width and height in pixels, centimeters, or millimeters (at 200 or 300 DPI) for any application portal or document layout.',
    steps: [
      'Upload your JPG, PNG, or WebP file.',
      'Pick unit (px, cm, or mm) and enter your desired width and height.',
      'Toggle aspect ratio lock or optional target file size.',
      'Download your resized image immediately.',
    ],
    specs: [
      { label: 'Supported Units', value: 'Pixels (px), Centimeters (cm), Millimeters (mm)' },
      { label: 'DPI Conversion', value: '96 / 200 / 300 DPI selectable' },
      { label: 'Output Formats', value: 'JPG, PNG, WebP' },
      { label: 'Aspect Lock', value: 'Optional proportional scaling' },
    ],
    infoTitle: 'Converting Centimeters to Pixels for Exam Forms',
    infoParagraphs: [
      'Exam bulletins often list dimensions in centimeters (such as 3.5 × 4.5 cm or 4 × 2 cm) while upload validators inspect pixels. Selecting cm or mm at 200–300 DPI converts physical dimensions into crisp digital pixels automatically.',
    ],
    faqs: [
      {
        question: 'What DPI should I choose when resizing in cm?',
        answer:
          '200 DPI or 300 DPI works great for passport photos (3.5×4.5 cm at 300 DPI equals 413×531 px).',
      },
    ],
    relatedSlugs: ['/image-cropper', '/image-compressor', '/ssc-photo-resizer', '/png-to-jpg'],
  },
  // 15
  {
    id: 'image-cropper',
    slug: '/image-cropper',
    name: 'Image Cropper',
    shortDesc: 'Interactive pan, zoom, rotate, and aspect-ratio cropping for photos and scans.',
    category: 'photo',
    categoryLabel: 'Photo Tools',
    iconName: 'Crop',
    componentType: 'image-cropper',
    seoTitle: 'Online Image Cropper – Crop Photos & Signatures Free | ExamReady Tools',
    seoDescription:
      'Crop photographs, signatures, and certificates online with preset exam aspect ratios (3.5:4.5, 1:1, 4:3, Free), rotation, and flip.',
    h1: 'Online Image Cropper',
    intro:
      'Frame your portrait, signature, or certificate scan precisely using aspect presets (3.5:4.5, 1:1, 2:1, Free), 90° rotation, and horizontal flip.',
    steps: [
      'Upload the image you want to crop.',
      'Pick an aspect ratio preset or choose Free Crop.',
      'Drag the crop window, zoom, or rotate 90° until aligned.',
      'Click Crop & Download in JPG or PNG.',
    ],
    specs: [
      { label: 'Aspect Presets', value: 'Free, 3.5:4.5, 1:1, 2:1, 4:3, 16:9' },
      { label: 'Transforms', value: '90° Rotate, Flip Horizontal, Zoom' },
      { label: 'Output Formats', value: 'JPG or PNG' },
      { label: 'Processing', value: '100% Client-Side Canvas' },
    ],
    infoTitle: 'Cropping Documents Before Merging into PDF',
    infoParagraphs: [
      'Removing dark table edges around a photographed mark sheet makes your final PDF look like a flatbed scan and significantly lowers file size.',
    ],
    faqs: [
      {
        question: 'Can I rotate a sideways signature before cropping?',
        answer:
          'Yes, use the 90° Rotate Left/Right buttons right above the canvas.',
      },
    ],
    relatedSlugs: ['/image-resizer', '/passport-photo-maker', '/signature-resizer', '/jpg-to-pdf'],
  },
  // 16
  {
    id: 'photo-background-changer',
    slug: '/photo-background-changer',
    name: 'Photo Background Changer',
    shortDesc: 'Replace plain or tinted studio backdrops with pure white or light blue.',
    category: 'photo',
    categoryLabel: 'Photo Tools',
    iconName: 'Palette',
    componentType: 'background-changer',
    seoTitle: 'Photo Background Changer to White Online | ExamReady Tools',
    seoDescription:
      'Replace uniform portrait backgrounds with pure white (#FFFFFF) or light blue in your browser using interactive color sampling and tolerance control.',
    h1: 'Photo Background Changer (White & Passport Colors)',
    intro:
      'Convert cream, grey, or off-tint plain walls behind portrait photos into crisp white (#FFFFFF) or passport blue using browser-based edge flood-fill and color sampling.',
    steps: [
      'Upload a portrait photographed against a fairly plain, contrasting wall.',
      'Click on the background area in the canvas (or use auto-corner sample) to target the backdrop color.',
      'Adjust the Tolerance and Edge Softness sliders for clean hair/shoulder edges.',
      'Pick White, Off-White, Light Blue, or Custom color and download.',
    ],
    specs: [
      { label: 'Method', value: 'Browser Edge Flood-Fill & Color Thresholding' },
      { label: 'Best Input', value: 'Portrait against uniform wall contrasting clothing' },
      { label: 'Preset Colors', value: 'Pure White, Soft White, Light Blue, Passport Blue' },
      { label: 'Output Format', value: 'JPG or PNG' },
    ],
    infoTitle: 'How Browser Color-Replacement Works (No Fake AI Claims)',
    infoParagraphs: [
      'This tool uses deterministic pixel flood-fill starting from your clicked point or image borders, rather than sending your face to an external AI server. It works best when your photo has a plain wall and your shirt/hair color differs from the wall.',
      'If your background is busy (like outdoor trees), stand in front of a plain light wall before taking your photo for clean edge detection.',
    ],
    faqs: [
      {
        question: 'What if part of my white shirt also turns blue?',
        answer:
          'Lower the Tolerance slider slightly and click directly on the shadowed wall near your head. Border flood-fill keeps enclosed inner regions untouched.',
      },
    ],
    relatedSlugs: ['/passport-photo-maker', '/ssc-photo-resizer', '/signature-background-cleaner', '/photo-to-50kb'],
  },
  // 17
  {
    id: 'signature-background-cleaner',
    slug: '/signature-background-cleaner',
    name: 'Signature Background Cleaner',
    shortDesc: 'Turn grey paper shadows into pure white while sharpening black or blue ink.',
    category: 'signature',
    categoryLabel: 'Signature Tools',
    iconName: 'Eraser',
    componentType: 'signature-cleaner',
    seoTitle: 'Signature Background Cleaner – Make Paper Pure White | ExamReady Tools',
    seoDescription:
      'Clean grey shadows from photographed signatures and boost ink contrast on a pure white (#FFFFFF) background locally in your browser.',
    h1: 'Signature Background Cleaner',
    intro:
      'Fix dim, yellowish, or shadowed phone photos of your handwritten signature by whitening the paper background to #FFFFFF and darkening ink strokes.',
    steps: [
      'Upload your photographed or scanned signature.',
      'Drag the Paper Threshold slider until all paper grain turns pure white.',
      'Adjust Ink Darkness to make thin pen lines bold and readable.',
      'Download your clean signature in PNG or JPG.',
    ],
    specs: [
      { label: 'Background Output', value: 'Pure White (#FFFFFF) or Transparent PNG' },
      { label: 'Ink Options', value: 'Preserve Original Ink or Crisp Deep Black' },
      { label: 'Output Formats', value: 'JPG or PNG' },
      { label: 'Privacy', value: '100% Browser-Based' },
    ],
    infoTitle: 'Why Clean Signatures Pass Portal Checks Faster',
    infoParagraphs: [
      'Dim mobile snapshots reduce legibility when printed small on exam admit cards. Whitening the background removes uneven lighting gradients and reduces compressed JPG file size at the same time.',
    ],
    faqs: [
      {
        question: 'Should I choose Pure Black Ink or Original Color?',
        answer:
          'Choose Crisp Black Ink for black-pen signatures or Preserve Original Color if your form specifically requires blue ink.',
      },
    ],
    relatedSlugs: ['/signature-resizer', '/upsc-signature-resizer', '/photo-to-20kb', '/image-cropper'],
  },
  // 18
  {
    id: 'jpg-to-pdf',
    slug: '/jpg-to-pdf',
    name: 'JPG to PDF',
    shortDesc: 'Combine multiple JPG or PNG scans into an ordered A4 or Letter PDF.',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    iconName: 'FileText',
    componentType: 'jpg-to-pdf',
    seoTitle: 'JPG to PDF Online Free – Merge Exam Scans & Mark Sheets',
    seoDescription:
      'Convert JPG to PDF online for free. Merge multiple mark sheets and certificates into an ordered A4 or Letter PDF inside your browser.',
    h1: 'JPG to PDF Online – Merge Exam Documents Free',
    intro:
      'Combine mark sheets, category certificates, admit cards, and ID scans into a single ordered PDF file directly inside your browser.',
    steps: [
      'Select or drag multiple JPG, JPEG, or PNG images.',
      'Use the up/down arrows to arrange pages in exact document order.',
      'Select Page Size (A4, Letter, or Fit Image), orientation, and margins.',
      'Click Generate PDF and download your combined file.',
    ],
    specs: [
      { label: 'Page Sizes', value: 'A4 (210×297 mm), US Letter, Fit to Image' },
      { label: 'Orientation', value: 'Portrait, Landscape, or Auto' },
      { label: 'Page Reordering', value: 'Move up/down & remove individual pages' },
      { label: 'Engine', value: 'pdf-lib client-side generator' },
    ],
    infoTitle: 'Preparing Multi-Page Document PDFs for Counselling',
    infoParagraphs: [
      'Counselling and verification portals (such as JoSAA, NEET MCC, and state PSC document uploads) commonly ask for multi-page mark sheets in one A4 PDF. Combining them locally keeps sensitive academic records private.',
    ],
    faqs: [
      {
        question: 'Is there a limit on how many images I can add?',
        answer:
          'There is no artificial server cap—your browser processes pages locally, easily handling 20+ standard document scans.',
      },
    ],
    relatedSlugs: ['/png-to-jpg', '/image-compressor', '/photo-to-100kb', '/image-cropper'],
  },
  // 19
  {
    id: 'png-to-jpg',
    slug: '/png-to-jpg',
    name: 'PNG to JPG',
    shortDesc: 'Convert PNG screenshots or scans into valid JPG/JPEG files with quality control.',
    category: 'pdf',
    categoryLabel: 'Image Conversion Tools',
    iconName: 'RefreshCw',
    componentType: 'png-to-jpg',
    seoTitle: 'PNG to JPG Converter Online Free | ExamReady Tools',
    seoDescription:
      'Convert PNG images to genuine JPG/JPEG format with white background fill and adjustable quality slider right in your browser.',
    h1: 'PNG to JPG Converter',
    intro:
      'Convert PNG images (including transparent PNG signatures or screenshots) into genuine JPEG files accepted by Indian exam portals.',
    steps: [
      'Upload your PNG image (also supports WebP).',
      'Select a background fill color (default White) for transparent areas.',
      'Adjust the JPG quality slider and preview file size savings.',
      'Download the converted .jpg image.',
    ],
    specs: [
      { label: 'Input Format', value: 'PNG (and WebP)' },
      { label: 'Output Format', value: 'True JPEG (.jpg)' },
      { label: 'Transparency Handling', value: 'Fills with clean White or custom color' },
      { label: 'Quality Range', value: '10% – 100% adjustable' },
    ],
    infoTitle: 'Why Renaming .png to .jpg Causes Portal Errors',
    infoParagraphs: [
      'Simply changing a file extension in Windows Explorer or Android Files does not convert the image data—application servers inspect file headers and reject disguised PNGs. Re-encoding through Canvas produces a genuine JPEG stream.',
    ],
    faqs: [
      {
        question: 'What happens to transparent areas when converting PNG to JPG?',
        answer:
          'JPG does not support transparency, so our converter fills transparent pixels with pure white (#FFFFFF) by default instead of black.',
      },
    ],
    relatedSlugs: ['/jpg-to-pdf', '/image-compressor', '/photo-to-50kb', '/ssc-photo-resizer'],
  },
  // 20
  {
    id: 'age-calculator',
    slug: '/age-calculator',
    name: 'Age Calculator',
    shortDesc: 'Calculate exact age on any exam cut-off date with eligibility relaxation checks.',
    category: 'utility',
    categoryLabel: 'Utility Tools',
    iconName: 'CalendarCheck',
    componentType: 'age-calculator',
    seoTitle: 'Exam Age Calculator – Age on Cut-Off Date & Eligibility | ExamReady Tools',
    seoDescription:
      'Calculate exact age in years, months, and days on any exam cut-off date, see next birthday, and check minimum/maximum age eligibility.',
    h1: 'Exam Age Calculator (Cut-Off Date & Eligibility Check)',
    intro:
      'Find your exact age in years, months, and days on an official notification cut-off date (such as 01 August or 01 January) and verify age limit eligibility.',
    steps: [
      'Enter your Date of Birth.',
      'Set the "Calculate Age On" reference date from your exam notification (defaults to today).',
      'Optionally switch on Eligibility Mode to test minimum/maximum age limits and category relaxation.',
      'Review your exact breakdown, next birthday countdown, and eligibility status.',
    ],
    specs: [
      { label: 'Precision', value: 'Exact Years, Months & Days (leap-year aware)' },
      { label: 'Reference Date', value: 'Any past, present, or future exam cut-off date' },
      { label: 'Eligibility Mode', value: 'Configurable min/max age & relaxation years' },
      { label: 'Extra Metrics', value: 'Total months, weeks, days & next birthday' },
    ],
    infoTitle: 'Understanding Government Exam Age Cut-Off Dates',
    infoParagraphs: [
      'Most UPSC, SSC, UP Police, and State PSC notifications specify a fixed reckoning date (for example, 1st January or 1st August of the exam year) rather than the date you fill out the form. Always enter the exact cut-off date stated in your official notification.',
    ],
    faqs: [
      {
        question: 'Does the calculator handle leap years like February 29 accurately?',
        answer:
          'Yes. Calendar-accurate month lengths and leap years are used to compute exact years, months, days, and total days lived.',
      },
      {
        question: 'Are category age relaxations fixed automatically?',
        answer:
          'Because relaxation rules vary by state and post (e.g., 3 years OBC, 5 years SC/ST, departmental rules), our Eligibility Mode lets you pick standard presets or type any custom relaxation years.',
      },
    ],
    relatedSlugs: ['/ssc-photo-resizer', '/upsc-photo-resizer', '/up-police-photo-resizer', '/jpg-to-pdf'],
  },
];

export const TOOL_BY_SLUG: Record<string, ToolDefinition> = Object.fromEntries(
  TOOLS.map((tool) => [tool.slug, tool])
);

export const POPULAR_TOOLS = TOOLS.filter((t) => t.popular);
