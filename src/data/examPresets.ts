export interface ExamPreset {
  id: string;
  slug: string;
  examName: string;
  documentType: 'photo' | 'signature';
  presetLabel: string;
  widthPx: number;
  heightPx: number;
  physicalDimensions: string;
  minKb: number;
  maxKb: number;
  defaultTargetKb: number;
  defaultFormat: 'image/jpeg' | 'image/png';
  supportedFormats: ('JPG' | 'JPEG' | 'PNG')[];
  verifiedDate: string;
  sourceName: string;
  sourceUrl: string;
  notes: string[];
  alternatePresets?: {
    label: string;
    widthPx: number;
    heightPx: number;
    minKb: number;
    maxKb: number;
    defaultTargetKb: number;
  }[];
}

export const EXAM_PRESETS: Record<string, ExamPreset> = {
  'ssc-photo-resizer': {
    id: 'ssc-photo-resizer',
    slug: '/ssc-photo-resizer',
    examName: 'SSC (Staff Selection Commission)',
    documentType: 'photo',
    presetLabel: 'SSC Standard Photo Preset (3.5 × 4.5 cm)',
    widthPx: 350,
    heightPx: 450,
    physicalDimensions: '3.5 cm × 4.5 cm',
    minKb: 20,
    maxKb: 50,
    defaultTargetKb: 42,
    defaultFormat: 'image/jpeg',
    supportedFormats: ['JPG', 'JPEG'],
    verifiedDate: 'November 2026',
    sourceName: 'SSC Official Portal (ssc.gov.in)',
    sourceUrl: 'https://ssc.gov.in/',
    notes: [
      'Use a recent colour photograph with a plain light or white background and both ears clearly visible.',
      'Some recent SSC One-Time Registration (OTR) forms use live webcam capture while older or departmental forms require JPEG upload between 20 KB and 50 KB.',
      'Always verify the exact pixel and KB limit in your active SSC CGL, CHSL, MTS, or GD recruitment notice before uploading.',
    ],
    alternatePresets: [
      {
        label: '350 × 450 px (20–50 KB)',
        widthPx: 350,
        heightPx: 450,
        minKb: 20,
        maxKb: 50,
        defaultTargetKb: 42,
      },
      {
        label: '413 × 531 px (300 DPI Print)',
        widthPx: 413,
        heightPx: 531,
        minKb: 20,
        maxKb: 50,
        defaultTargetKb: 45,
      },
    ],
  },
  'upsc-photo-resizer': {
    id: 'upsc-photo-resizer',
    slug: '/upsc-photo-resizer',
    examName: 'UPSC (Civil Services / NDA / CDS)',
    documentType: 'photo',
    presetLabel: 'UPSC Photo Preset (350 × 350 px to 1000 × 1000 px)',
    widthPx: 550,
    heightPx: 550,
    physicalDimensions: 'Square / 1:1 Ratio (configurable)',
    minKb: 20,
    maxKb: 300,
    defaultTargetKb: 120,
    defaultFormat: 'image/jpeg',
    supportedFormats: ['JPG', 'JPEG'],
    verifiedDate: 'November 2026',
    sourceName: 'UPSC Online Portal (upsconline.nic.in)',
    sourceUrl: 'https://upsconline.nic.in/',
    notes: [
      'UPSC OTR and CSE notifications generally specify JPG format between 20 KB and 300 KB with pixel dimensions between 350×350 and 1000×1000.',
      'Ensure at least 3/4th of the frame shows your face clearly against a plain white background without dark glasses or hats.',
      'Certain UPSC notices require candidate name and date on the photograph; check your active exam notification carefully.',
    ],
    alternatePresets: [
      {
        label: '550 × 550 px (1:1 Square)',
        widthPx: 550,
        heightPx: 550,
        minKb: 20,
        maxKb: 300,
        defaultTargetKb: 120,
      },
      {
        label: '350 × 350 px (Minimum Square)',
        widthPx: 350,
        heightPx: 350,
        minKb: 20,
        maxKb: 300,
        defaultTargetKb: 80,
      },
      {
        label: '450 × 550 px (Portrait Option)',
        widthPx: 450,
        heightPx: 550,
        minKb: 20,
        maxKb: 300,
        defaultTargetKb: 120,
      },
    ],
  },
  'upsc-signature-resizer': {
    id: 'upsc-signature-resizer',
    slug: '/upsc-signature-resizer',
    examName: 'UPSC (Signature Upload)',
    documentType: 'signature',
    presetLabel: 'UPSC Signature Preset (350 × 350 px / Wide)',
    widthPx: 500,
    heightPx: 250,
    physicalDimensions: 'Configurable Pixel Bounds',
    minKb: 20,
    maxKb: 300,
    defaultTargetKb: 60,
    defaultFormat: 'image/jpeg',
    supportedFormats: ['JPG', 'JPEG'],
    verifiedDate: 'November 2026',
    sourceName: 'UPSC Online Portal (upsconline.nic.in)',
    sourceUrl: 'https://upsconline.nic.in/',
    notes: [
      'Sign with black ink on plain white unruled paper and crop tightly around the signature.',
      'UPSC forms historically specify 20 KB to 300 KB in JPG format with minimum 350 px dimension depending on the active OTR notice.',
      'Avoid shadows or grey paper cast by using good daylight or cleaning the background first.',
    ],
    alternatePresets: [
      {
        label: '500 × 250 px (2:1 Landscape)',
        widthPx: 500,
        heightPx: 250,
        minKb: 20,
        maxKb: 300,
        defaultTargetKb: 60,
      },
      {
        label: '350 × 350 px (Square Canvas)',
        widthPx: 350,
        heightPx: 350,
        minKb: 20,
        maxKb: 300,
        defaultTargetKb: 60,
      },
    ],
  },
  'up-police-photo-resizer': {
    id: 'up-police-photo-resizer',
    slug: '/up-police-photo-resizer',
    examName: 'UP Police (UPPRPB)',
    documentType: 'photo',
    presetLabel: 'UP Police Photo Preset (35 × 45 mm)',
    widthPx: 350,
    heightPx: 450,
    physicalDimensions: '35 mm × 45 mm',
    minKb: 20,
    maxKb: 50,
    defaultTargetKb: 40,
    defaultFormat: 'image/jpeg',
    supportedFormats: ['JPG', 'JPEG'],
    verifiedDate: 'November 2026',
    sourceName: 'UPPRPB Official Portal (uppbpb.gov.in)',
    sourceUrl: 'https://uppbpb.gov.in/',
    notes: [
      'UP Police Constable and SI notifications typically ask for a colour photograph of 35 mm × 45 mm in JPG/JPEG format within 20 KB to 50 KB.',
      'Background should be white or light grey, with neutral expression and eyes open.',
      'Verify whether the active notification specifies a particular date-of-photo stamp.',
    ],
    alternatePresets: [
      {
        label: '350 × 450 px (20–50 KB)',
        widthPx: 350,
        heightPx: 450,
        minKb: 20,
        maxKb: 50,
        defaultTargetKb: 40,
      },
      {
        label: '275 × 355 px (Compact 20–50 KB)',
        widthPx: 275,
        heightPx: 355,
        minKb: 20,
        maxKb: 50,
        defaultTargetKb: 35,
      },
    ],
  },
  'upsssc-photo-resizer': {
    id: 'upsssc-photo-resizer',
    slug: '/upsssc-photo-resizer',
    examName: 'UPSSSC (PET / Lekhpal / VDO)',
    documentType: 'photo',
    presetLabel: 'UPSSSC Photo Preset (3.5 × 4.5 cm)',
    widthPx: 350,
    heightPx: 450,
    physicalDimensions: '3.5 cm × 4.5 cm',
    minKb: 20,
    maxKb: 50,
    defaultTargetKb: 40,
    defaultFormat: 'image/jpeg',
    supportedFormats: ['JPG', 'JPEG', 'PNG'],
    verifiedDate: 'November 2026',
    sourceName: 'UPSSSC Official Portal (upsssc.gov.in)',
    sourceUrl: 'https://upsssc.gov.in/',
    notes: [
      'UPSSSC PET and Mains forms generally require a 3.5 cm × 4.5 cm passport-style photograph under 50 KB in JPG/JPEG format.',
      'Keep your face centered occupying about 70% of the frame against a plain white or light background.',
      'Always confirm exact KB and format limits on upsssc.gov.in for the specific advertisement number.',
    ],
    alternatePresets: [
      {
        label: '350 × 450 px (20–50 KB)',
        widthPx: 350,
        heightPx: 450,
        minKb: 20,
        maxKb: 50,
        defaultTargetKb: 40,
      },
      {
        label: '140 × 175 px (Legacy Portal)',
        widthPx: 140,
        heightPx: 175,
        minKb: 15,
        maxKb: 50,
        defaultTargetKb: 30,
      },
    ],
  },
  'neet-photo-resizer': {
    id: 'neet-photo-resizer',
    slug: '/neet-photo-resizer',
    examName: 'NEET UG (NTA)',
    documentType: 'photo',
    presetLabel: 'NEET Passport & Postcard Photo Presets',
    widthPx: 413,
    heightPx: 531,
    physicalDimensions: '3.5 cm × 4.5 cm (Passport) / 4 × 6 in (Postcard)',
    minKb: 10,
    maxKb: 200,
    defaultTargetKb: 120,
    defaultFormat: 'image/jpeg',
    supportedFormats: ['JPG', 'JPEG'],
    verifiedDate: 'November 2026',
    sourceName: 'NTA NEET Portal (exams.nta.ac.in/NEET)',
    sourceUrl: 'https://exams.nta.ac.in/NEET/',
    notes: [
      'NTA NEET UG Information Bulletins typically request both a Passport size photo (10 KB – 200 KB) and a 4" × 6" Postcard size photo (10 KB – 200 KB) in JPG format.',
      '80% face coverage with ears visible against a white background is standard practice.',
      'Switch between Passport and Postcard presets below or enter custom pixel dimensions.',
    ],
    alternatePresets: [
      {
        label: 'Passport 3.5 × 4.5 cm (413 × 531 px)',
        widthPx: 413,
        heightPx: 531,
        minKb: 10,
        maxKb: 200,
        defaultTargetKb: 120,
      },
      {
        label: 'Postcard 4 × 6 in (600 × 900 px)',
        widthPx: 600,
        heightPx: 900,
        minKb: 10,
        maxKb: 200,
        defaultTargetKb: 150,
      },
    ],
  },
  'jee-photo-resizer': {
    id: 'jee-photo-resizer',
    slug: '/jee-photo-resizer',
    examName: 'JEE Main (NTA)',
    documentType: 'photo',
    presetLabel: 'JEE Main Photo Preset (3.5 × 4.5 cm)',
    widthPx: 413,
    heightPx: 531,
    physicalDimensions: '3.5 cm × 4.5 cm',
    minKb: 10,
    maxKb: 300,
    defaultTargetKb: 120,
    defaultFormat: 'image/jpeg',
    supportedFormats: ['JPG', 'JPEG'],
    verifiedDate: 'November 2026',
    sourceName: 'NTA JEE Main Portal (jeemain.nta.nic.in)',
    sourceUrl: 'https://jeemain.nta.nic.in/',
    notes: [
      'JEE Main Information Bulletins generally accept JPG/JPEG passport photographs between 10 KB and 300 KB (check the current session bulletin for exact upper limits).',
      'Photograph should be taken against a white background with 80% face visibility without mask.',
      'Adjust width, height, and target KB freely if the active NTA portal asks for tighter bounds.',
    ],
    alternatePresets: [
      {
        label: '413 × 531 px (10–300 KB)',
        widthPx: 413,
        heightPx: 531,
        minKb: 10,
        maxKb: 300,
        defaultTargetKb: 120,
      },
      {
        label: '350 × 450 px (Compact)',
        widthPx: 350,
        heightPx: 450,
        minKb: 10,
        maxKb: 200,
        defaultTargetKb: 80,
      },
    ],
  },
};
