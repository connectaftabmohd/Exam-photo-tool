export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedDate: string;
  readTime: string;
  author: string;
  coverImage: string;
  coverAlt: string;
  featuredToolSlug: string;
  featuredToolConfig: {
    toolName: string;
    presetLabel: string;
    dimensions: string;
    targetSize: string;
    format: string;
  };
  relatedToolSlugs: string[];
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'how-to-resize-photo-for-ssc-application',
    title: 'How to Resize Photo for SSC Application Online',
    excerpt:
      'A practical step-by-step guide to preparing 3.5 × 4.5 cm photographs between 20 KB and 50 KB in JPG format for Staff Selection Commission forms.',
    category: 'SSC Guides',
    publishedDate: 'November 18, 2026',
    readTime: '4 min read',
    author: 'ExamReady Editorial Desk',
    coverImage: '/src/assets/images/blog_passport_guide_1795949506356.jpg',
    coverAlt: 'Printed passport photographs beside a measurement caliper and white frame on a slate desk',
    featuredToolSlug: '/ssc-photo-resizer',
    featuredToolConfig: {
      toolName: 'SSC Photo Resizer',
      presetLabel: '350 × 450 px (3.5 × 4.5 cm)',
      dimensions: '350 × 450 px',
      targetSize: '42 KB (20–50 KB)',
      format: 'JPG / JPEG',
    },
    relatedToolSlugs: ['/ssc-photo-resizer', '/photo-to-50kb', '/signature-resizer'],
    sections: [
      {
        heading: 'Common SSC Photograph Standards to Check First',
        paragraphs: [
          'Staff Selection Commission (SSC) recruitment portals validate uploaded photographs strictly for file format, file size, and visual clarity. While recent SSC One-Time Registration (OTR) workflows also support live webcam capture, many departmental notifications and upload steps still ask for a passport-sized JPEG photograph.',
          'Before resizing, open the active SSC notification PDF on ssc.gov.in and note the exact acceptable range. Typically, uploaded photographs follow 3.5 cm width by 4.5 cm height proportions and a file size window between 20 KB and 50 KB.',
        ],
        bullets: [
          'Use a plain white or light-coloured background without shadows behind your head.',
          'Keep both ears visible, look straight at the camera, and avoid caps or dark spectacles.',
          'Save the final file as .jpg or .jpeg rather than renaming a .png or .webp file.',
        ],
      },
      {
        heading: 'Step-by-Step Resizing in Your Browser',
        paragraphs: [
          'Open the SSC Photo Resizer tool and drop your original portrait image into the upload area. Drag or zoom inside the crop frame so your head and upper shoulders fit naturally inside the 3.5 × 4.5 cm ratio.',
          'Set the target size to roughly 40–45 KB so the file stays comfortably inside the 20 KB to 50 KB window without hitting either boundary. Inspect the live comparison preview and download your ready JPEG.',
        ],
      },
      {
        heading: 'Troubleshooting Rejection Errors on SSC Portals',
        paragraphs: [
          'If a portal rejects your photo for being blurry or exceeding size limits, avoid taking a screenshot of your photo. Screenshots add compression artifacts and mismatched dimensions. Always start from the original camera file and resize once to 350 × 450 pixels.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-compress-photo-to-20kb',
    title: 'How to Compress Photo to 20KB Without Losing Quality',
    excerpt:
      'Understand why naive compression ruins facial features and how combining proper pixel dimensions with smart JPEG quality hits 20 KB cleanly.',
    category: 'Image Compression',
    publishedDate: 'November 15, 2026',
    readTime: '3 min read',
    author: 'ExamReady Editorial Desk',
    coverImage: '/src/assets/images/blog_passport_guide_1795949506356.jpg',
    coverAlt: 'Passport photos and measurement gauge showing exact sizing',
    featuredToolSlug: '/photo-to-20kb',
    featuredToolConfig: {
      toolName: 'Photo to 20KB',
      presetLabel: 'Max 450 px · Target ≤ 20 KB',
      dimensions: 'Up to 450 px',
      targetSize: '18 KB (strictly ≤ 20 KB)',
      format: 'JPG / JPEG',
    },
    relatedToolSlugs: ['/photo-to-20kb', '/image-compressor', '/image-resizer'],
    sections: [
      {
        heading: 'Why High-Resolution Camera Photos Fail at 20 KB',
        paragraphs: [
          'Modern smartphone cameras shoot 12-megapixel images (4000 × 3000 pixels) weighing 3 to 6 MB. Trying to squeeze 12 million pixels under 20 KB forces extreme JPEG quantization, leaving blocky artifacts around eyes and text.',
          'The secret to a sharp 20 KB image is matching pixel dimensions to what an online form actually displays—typically 200 × 230 px to 300 × 360 px for photos, or 200 × 80 px to 300 × 120 px for signatures.',
        ],
      },
      {
        heading: 'Best Workflow Using Photo to 20KB',
        paragraphs: [
          'Upload your photo to our Photo to 20KB tool. Keep dimensions modest (for example Max 450 px), set the target size to 18 KB so you have a safe buffer below 20 KB, and check the real-time preview.',
          'Because our compressor runs a binary search over JPEG quality inside your browser, it picks the highest quality setting that still stays beneath your KB limit.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-resize-signature-for-upsc',
    title: 'How to Resize Signature for UPSC Application',
    excerpt:
      'Learn how to scan, clean grey paper shadows, crop tightly, and resize your handwritten signature within UPSC pixel and KB requirements.',
    category: 'UPSC Guides',
    publishedDate: 'November 12, 2026',
    readTime: '4 min read',
    author: 'ExamReady Editorial Desk',
    coverImage: '/src/assets/images/blog_signature_ink_1795949506983.jpg',
    coverAlt: 'Black fountain pen resting beside a crisp handwritten signature on white paper',
    featuredToolSlug: '/upsc-signature-resizer',
    featuredToolConfig: {
      toolName: 'UPSC Signature Resizer',
      presetLabel: '500 × 250 px or 350 × 350 px',
      dimensions: '500 × 250 px',
      targetSize: '60 KB (20–300 KB)',
      format: 'JPG / JPEG',
    },
    relatedToolSlugs: ['/upsc-signature-resizer', '/signature-background-cleaner', '/signature-resizer'],
    sections: [
      {
        heading: 'Preparing a Clean Signature on Paper',
        paragraphs: [
          'A crisp signature starts before you touch any software. Use a smooth black-ink ballpoint or gel pen on plain, unruled white A4 paper. Sign in your normal running handwriting—avoid writing in all capital letters, as UPSC instructions commonly reject block-letter signatures.',
          'Photograph the paper near bright, indirect daylight so your phone does not cast a dark shadow across one side of the page.',
        ],
      },
      {
        heading: 'Cleaning the Background and Setting Dimensions',
        paragraphs: [
          'Raw phone photos often look greyish instead of pure white. First run your photo through our Signature Background Cleaner to boost ink contrast and convert the off-white paper tone to crisp #FFFFFF white.',
          'Next, open the UPSC Signature Resizer, select the configured pixel preset (such as 500 × 250 px or 350 × 350 px depending on the active upsconline.nic.in notice), and aim for a file size between 25 KB and 100 KB in JPG format.',
        ],
        bullets: [
          'Crop closely around the ink strokes without cutting off ascenders or loops.',
          'Ensure the final signature is never blurry, inverted, or sideways.',
          'Always review the active UPSC Civil Services, NDA, or CDS notification for current pixel bounds.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-make-passport-size-photo-online',
    title: 'How to Make Passport Size Photo at Home',
    excerpt:
      'Create single 35 × 45 mm passport photos or printable 4×6 and A4 multi-photo sheets directly from a home portrait.',
    category: 'Photo Guides',
    publishedDate: 'November 08, 2026',
    readTime: '5 min read',
    author: 'ExamReady Editorial Desk',
    coverImage: '/src/assets/images/hero_exam_documents_1795949506588.jpg',
    coverAlt: 'Neatly arranged passport photographs alongside an admit card sheet and metal ruler',
    featuredToolSlug: '/passport-photo-maker',
    featuredToolConfig: {
      toolName: 'Passport Photo Maker',
      presetLabel: 'India Standard (35 × 45 mm)',
      dimensions: '413 × 531 px / 4×6 Sheet',
      targetSize: 'Digital JPG + Print PDF + ZIP',
      format: 'JPG / PDF / ZIP',
    },
    relatedToolSlugs: ['/passport-photo-maker', '/photo-background-changer', '/image-cropper'],
    sections: [
      {
        heading: 'Lighting and Framing Tips at Home',
        paragraphs: [
          'Stand about 1.5 feet in front of a plain light-coloured wall so shadows fall behind you rather than onto the wall edge. Face a window for even front lighting, keep your shoulders square, and ask someone else to hold the camera at eye level.',
        ],
      },
      {
        heading: 'Cropping, Background Cleanup, and Sheet Export',
        paragraphs: [
          'If your wall looks slightly cream or uneven, start with our Photo Background Changer to replace the backdrop with clean white (#FFFFFF) or light blue.',
          'Then open Passport Photo Maker to lock the 35 × 45 mm (or 2 × 2 inch) ratio, center your eyes cleanly in the upper half of the frame, and download either a single high-resolution digital JPEG or a multi-copy printable sheet (JPG or PDF) ready for a photo lab.',
        ],
      },
    ],
  },
  {
    slug: 'up-police-photo-and-signature-requirements',
    title: 'How to Resize Photo for UP Police Recruitment',
    excerpt:
      'Key preparation checklist for Uttar Pradesh Police Recruitment and Promotion Board (UPPRPB) photo and signature uploads.',
    category: 'State Exams',
    publishedDate: 'November 04, 2026',
    readTime: '4 min read',
    author: 'ExamReady Editorial Desk',
    coverImage: '/src/assets/images/blog_pdf_documents_1795949507650.jpg',
    coverAlt: 'Stacked application forms and mark sheets clipped together on a clean desk',
    featuredToolSlug: '/up-police-photo-resizer',
    featuredToolConfig: {
      toolName: 'UP Police Photo Resizer',
      presetLabel: '350 × 450 px (35 × 45 mm)',
      dimensions: '350 × 450 px',
      targetSize: '40 KB (20–50 KB)',
      format: 'JPG / JPEG',
    },
    relatedToolSlugs: ['/up-police-photo-resizer', '/upsssc-photo-resizer', '/signature-resizer'],
    sections: [
      {
        heading: 'Typical UPPRPB Photo & Signature Checklist',
        paragraphs: [
          'UP Police recruitment forms (Constable, Sub-Inspector, and Computer Operator posts) enforce clear file size windows so the application portal can render admit cards accurately.',
          'Historically, UPPRPB notifications have specified a recent colour passport photograph (35 mm × 45 mm) between 20 KB and 50 KB and a black-ink signature scan between 5 KB and 20 KB in JPG/JPEG format.',
        ],
        bullets: [
          'Do not upload tilted, overly dark, or filtered mobile selfies.',
          'Ensure at least 70% of the photo frame clearly displays your face and upper shoulders.',
          'Always verify the current advertisement PDF on uppbpb.gov.in before final submission.',
        ],
      },
      {
        heading: 'Preparing Both Files in Under Two Minutes',
        paragraphs: [
          'Use our UP Police Photo Resizer to crop to 350 × 450 px and hit ~40 KB, then switch to Signature Resizer or Photo to 20KB for your signature scan.',
        ],
      },
    ],
  },
  {
    slug: 'common-photo-upload-errors-in-government-job-forms',
    title: 'Common Photo Upload Errors in Government Job Forms',
    excerpt:
      'Fix the five most frequent photo and signature rejection reasons on SSC, UPSC, NTA, and state recruitment portals.',
    category: 'Troubleshooting',
    publishedDate: 'November 01, 2026',
    readTime: '5 min read',
    author: 'ExamReady Editorial Desk',
    coverImage: '/src/assets/images/blog_signature_ink_1795949506983.jpg',
    coverAlt: 'Clean paper and ink setup demonstrating crisp document capture',
    featuredToolSlug: '/png-to-jpg',
    featuredToolConfig: {
      toolName: 'PNG to JPG & Image Compressor',
      presetLabel: 'True JPEG Header Conversion',
      dimensions: 'Custom px / cm',
      targetSize: '18–45 KB',
      format: 'JPG / JPEG',
    },
    relatedToolSlugs: ['/png-to-jpg', '/ssc-photo-resizer', '/signature-background-cleaner'],
    sections: [
      {
        heading: '1. Renamed PNG or WebP Files Rejected as Invalid Format',
        paragraphs: [
          'Renaming "photo.png" to "photo.jpg" in your phone gallery does not convert the underlying image encoding. Government portals inspect binary file headers and reject disguised PNGs. Always use our PNG to JPG converter or any exam resizer to output genuine JPEG data.',
        ],
      },
      {
        heading: '2. File Size Too Small or Too Large Around Boundaries',
        paragraphs: [
          'Some portals check kilobytes using 1024 bytes per KB while others use 1000 bytes per KB. If a notice says 20 KB – 50 KB, avoid saving at 20.1 KB or 49.9 KB; aim squarely for 35–44 KB.',
        ],
        bullets: [
          'Cropped-too-tight faces or tilted scans can fail automated face checks—use Image Cropper with 3.5:4.5 framing.',
          'Grey or shadowed signature scans lose legibility—clean paper backgrounds to #FFFFFF first.',
          'Special characters or spaces in filenames can fail legacy upload scripts—keep simple alphanumeric names like photo.jpg.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-convert-jpg-to-pdf-online',
    title: 'How to Convert JPG to PDF Online Without Losing Document Text',
    excerpt:
      'Combine scanned mark sheets, caste/domicile certificates, and ID proofs into clean A4 PDFs ready for counselling and document verification.',
    category: 'PDF Guides',
    publishedDate: 'October 29, 2026',
    readTime: '4 min read',
    author: 'ExamReady Editorial Desk',
    coverImage: '/src/assets/images/blog_pdf_documents_1795949507650.jpg',
    coverAlt: 'Academic transcript and application documents stacked neatly on a white desk',
    featuredToolSlug: '/jpg-to-pdf',
    featuredToolConfig: {
      toolName: 'JPG to PDF Converter',
      presetLabel: 'A4 Standard · Ordered Pages',
      dimensions: 'A4 (210 × 297 mm)',
      targetSize: 'Adjustable JPEG Quality',
      format: 'PDF (.pdf)',
    },
    relatedToolSlugs: ['/jpg-to-pdf', '/png-to-jpg', '/image-compressor'],
    sections: [
      {
        heading: 'Why Exam Portals Ask for Combined A4 PDFs',
        paragraphs: [
          'During document verification, university counselling (JoSAA, NEET MCC), or UPSC DAF submissions, portals ask for multi-page certificates in a single PDF rather than loose JPG attachments.',
        ],
      },
      {
        heading: 'Arranging Pages and Controlling File Size',
        paragraphs: [
          'Open our JPG to PDF converter and select all your document scans at once. Use the reorder buttons to place page 1 (for example 10th marksheet) first, followed by 12th and category certificates.',
          'Choose A4 Portrait with modest margins so text stays legible when printed. If your original phone scans are huge (4 MB+ per page), run them through Image Compressor first to keep your final multi-page PDF compact.',
        ],
      },
    ],
  },
];
