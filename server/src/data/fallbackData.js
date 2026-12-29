// In-memory fallback dataset used ONLY if local MySQL service is offline.
// Once MySQL is running and initialized (`npm run db:init`), all reads/writes use MySQL.

export const fallbackProducts = [
  {
    id: 1,
    slug: 'emergency-pipeline-repair-clamp',
    name: 'Emergency Pipeline Repair Clamp',
    category: 'Repair Clamps',
    sub_category: 'Emergency Leak Sealing',
    short_description:
      'High-integrity bolted repair clamp designed for rapid leak containment on pressurized oil, gas, and utility pipelines without shutdown.',
    full_description:
      'Engineered for rapid emergency response on offshore and onshore pipelines. Precision-machined split housing with oil- and gas-resistant elastomer seals allows fast installation under live operating pressure, minimizing unplanned downtime and environmental risk.',
    pressure_rating: null,
    size_range: null,
    temperature_range: '-29°C to +180°C',
    standards: null,
    applications: [
      'Pinhole leaks & corrosion defects',
      'Circumferential crack containment',
      'Offshore & onshore live pipelines',
      'Emergency turnaround repair'
    ],
    features: [
      'Hinged or two-piece bolted split design',
      'Viton or other elastomer seals',
      'High-tensile B7/L7 stud bolts with PTFE coating',
      'Hydrostatically tested & full MTR documentation'
    ],
    image_url: '/images/emergency-clamp-1.jpg',
    gallery: [
      '/images/emergency-clamp-1.jpg',
      '/images/emergency-clamp-2.jpg',
      '/images/emergency-clamp-3.jpg',
      '/images/emergency-clamp-4.jpg',
      '/images/emergency-clamp-5.jpg',
      '/images/emergency-clamp-6.jpg'
    ],
    datasheet_url: null,
    is_featured: true
  },
  {
    id: 2,
    slug: 'custom-engineered-pipeline-accessories',
    name: 'Authorised Refurbishment Service Centre',
    category: 'Repair Clamps',
    sub_category: 'PLIDCO® Authorised Centre',
    short_description:
      'Audited and Authorised PLIDCO Refurbishment Service Center in Indonesia with certified technicians who are fully trained at PLIDCO.',
    full_description:
      'Audited and Authorised PLIDCO Refurbishment Service Center in Indonesia with certified technicians who are fully trained at PLIDCO. Our workshop delivers incoming inspection, dimensional verification, surface preparation, sandblasting & coating, elastomer & hardware replacement, hydrostatic testing, and complete material traceability documentation.',
    pressure_rating: null,
    size_range: null,
    temperature_range: '-40°C to +250°C',
    standards: null,
    applications: [
      'Clamp refurbishment spare parts',
      'Elastomer seal kit replacement',
      'Subsea & sour service bolting',
      'Pipe support & reinforcement saddles'
    ],
    features: [
      'Viton or other elastomer molded seals',
      'Xylan / PTFE coated fasteners',
      'Traceable heat numbers & MTC',
      'Fast emergency fabrication turnaround'
    ],
    image_url: '/images/plidco-authorised-refurbishment-certificate.png',
    gallery: [
      '/images/plidco-authorised-refurbishment-certificate.png',
      '/images/plidco-authorised-refurbishment-team.png',
      '/images/refurbishment-cover.jpg',
      '/images/refurbishment-1.jpg',
      '/images/refurbishment-2.jpg',
      '/images/refurbishment-3.jpg',
      '/images/refurbishment-4.jpg',
      '/images/refurbishment-5.jpg',
      '/images/refurbishment-6.jpg',
      '/images/refurbishment-7.jpg',
      '/images/refurbishment-8.jpg'
    ],
    datasheet_url: null,
    is_featured: true
  },
  {
    id: 8,
    slug: 'texsteam-chemical-injection-pump',
    name: 'Texsteam Chemical Injection Pump',
    category: 'Chemical Injection Pumps',
    sub_category: 'Texsteam™ (TXT) Series',
    short_description:
      'Official Texsteam™ (TXT) pneumatic and electric chemical injection pumps for oil & gas production, wellhead dosing, and pipeline treatment.',
    full_description:
      'Texsteam™ (TXT) positive-displacement chemical injection pumps are industry-proven for reliable metering in upstream oil & gas, gas gathering, and process facilities. Available in gas/air-driven pneumatic and electric motor configurations.',
    pressure_rating: 'Up to 10,000+ PSI (Model Dependent)',
    size_range: 'Pneumatic & Electric Metering Series',
    temperature_range: '-29°C to +120°C',
    standards: 'API 675 / NACE MR0175 Options',
    applications: [
      'Corrosion & scale inhibitor injection',
      'Methanol & glycol hydrate control',
      'Gas odorization & biocide dosing',
      'Offshore & remote wellhead skids'
    ],
    features: [
      'Gas/air-driven pneumatic & electric drives',
      'Adjustable stroke & variable injection rate',
      '316SS & corrosion-resistant wetted trims',
      'Official Dresser Utility / Texsteam™ Guide PDF'
    ],
    image_url: '/images/texsteam-logo-hd.png',
    gallery: [
      '/images/texsteam-logo-hd.png',
      '/images/texsteam-pump-1.jpg',
      '/images/texsteam-pump-2.jpg',
      '/images/texsteam-pump-3.jpg',
      '/images/texsteam-pump-4.jpg',
      '/images/texsteam-pump-5.jpg',
      '/images/texsteam-pump-6.jpg',
      '/images/texsteam-pump-7.jpg',
      '/images/texsteam-pump-8.jpg',
      '/images/texsteam-pump-9.jpg',
      '/images/texsteam-pump-10.jpg',
      '/images/texsteam-pump-11.jpg',
      '/images/texsteam-pump-12.jpg',
      '/images/texsteam-pump-13.jpg',
      '/images/texsteam-pump-14.jpg'
    ],
    datasheet_url: 'https://www.dresserutility.com/wp-content/uploads/NGS-IPG-0001.pdf',
    is_featured: true
  },
  {
    id: 7,
    slug: 'rental-hydraulic-torque-wrench',
    name: 'Rental Bolting Equipment',
    category: 'Torque Wrench & ECITB',
    sub_category: 'Calibrated Bolting Equipment',
    short_description:
      'Reliable & Calibrated Bolting Equipment Rental',
    full_description:
      'PT Panah Jaya Sejahtera maintains a comprehensive fleet of calibrated bolting equipment—including hydraulic torque wrenches, bolt tensioners, pneumatic, electric, and hand torque tools—ready to support your turnaround, maintenance, and construction projects.',
    pressure_rating: null,
    size_range: null,
    temperature_range: null,
    standards: 'Valid Calibration Certificates',
    applications: [
      'Turnaround and shutdown projects',
      'Construction and maintenance activities',
      'Offshore and onshore operations'
    ],
    features: [
      'Equipment Only: Fully inspected and calibrated tools accompanied by valid calibration certificates',
      'Equipment with Certified Operators: Complete bolting execution handled by our ECITB-certified technicians and supervisors'
    ],
    image_url: '/images/rental-bolting-1.jpg',
    gallery: ['/images/rental-bolting-1.jpg', '/images/rental-bolting-2.jpg', '/images/rental-bolting-3.jpg', '/images/rental-bolting-4.jpg', '/images/rental-bolting-5.jpg'],
    datasheet_url: null,
    is_featured: true
  },
  {
    id: 8,
    slug: 'ecitb-mechanical-joint-integrity-technician',
    name: 'ECITB-Standard Training & Technical Testing (MJI / TMJI)',
    category: 'Torque Wrench & ECITB',
    sub_category: 'ECITB Global MJI / TMJI',
    short_description:
      'Elevate your workforce competence and ensure leak-free operations with our comprehensive Mechanical Joint Integrity (MJI) training and certification programs. Aligned with international ECITB Global standards, our courses cover theoretical principles, hands-on practical training, and technical testing (Stage 1 to Stage 3) across Indonesia.',
    full_description:
      'Elevate your workforce competence and ensure leak-free operations with our comprehensive Mechanical Joint Integrity (MJI) training and certification programs. Aligned with international ECITB Global standards, our courses cover theoretical principles, hands-on practical training, and technical testing (Stage 1 to Stage 3) across Indonesia.',
    pressure_rating: null,
    size_range: null,
    temperature_range: null,
    standards: 'ECITB Global MJI / TMJI',
    applications: [
      'Theoretical principles and hands-on practical training',
      'Technical testing from Stage 1 to Stage 3',
      'Mechanical joint integrity training across Indonesia'
    ],
    features: [
      'MJI-01: Mechanical Joint Integrity First Principles',
      'MJI-10 / TMJI 10: Hand Torqued Flange Bolted Connections',
      'MJI-11 / TMJI 11: Hand Torqued Clamp Connectors',
      'MJI-18 / TMJI 18: Hydraulically Tensioned Bolted Connections',
      'MJI-19 / TMJI 19: Hydraulically Torqued Bolted Connections',
      'MJI-20 / TMJI 20: Hydraulically Torqued Clamp Connectors'
    ],
    image_url: '/images/ecitb-training-1.jpg',
    gallery: ['/images/ecitb-training-1.jpg', '/images/ecitb-training-2.jpg', '/images/ecitb-training-3.jpg'],
    datasheet_url: null,
    is_featured: true
  }
];

export const fallbackProjects = [
  {
    id: 1,
    title: 'PLIDCO S+S Clamp Refurbishment - MEDCO',
    client_sector: 'Oil & Gas',
    service_type: 'Clamp Refurbishment',
    location: 'PJS Workshop Jakarta',
    year: '2023',
    summary:
      'Full workshop refurbishment of PLIDCO S+S 8" MAOP 1000 PSIG and PLIDCO S+S 12" MAOP 1000 PSIG, existing MEDCO PENINGGALAN SITE emergency repair clamps including sandblasting, painting, elastomer seal replacement, and new bolting.',
    deliverables: [
      'Sandblasting and Painting',
      'Elastomer Seal Replacement',
      'New Bolting'
    ],
    image_url:
      'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1000&q=80',
    is_featured: true
  },
  {
    id: 2,
    title: 'PLIDCO S+S Clamp Refurbishment - PERTAGAS',
    client_sector: 'Oil & Gas',
    service_type: 'Clamp Refurbishment',
    location: 'PJS Workshop Jakarta',
    year: '2024',
    summary:
      'Full workshop refurbishment of PLIDCO S+S 6", 10", 14", 18", 12", 22", 24", and 20" MAOP 1000 PSIG, existing PERTAGAS emergency repair clamps including sandblasting, painting, elastomer seal replacement, and new bolting.',
    deliverables: [
      'Sandblasting and Painting',
      'Elastomer Seal Replacement',
      'New Bolting'
    ],
    image_url:
      'https://images.unsplash.com/photo-1581094271901-8022df4466f9?auto=format&fit=crop&w=1000&q=80',
    is_featured: true
  },
  {
    id: 3,
    title: 'PLIDCO S+S Clamp Refurbishment - TGI',
    client_sector: 'Oil & Gas',
    service_type: 'Clamp Refurbishment',
    location: 'PJS Workshop Jakarta',
    year: '2025',
    summary:
      'Full workshop refurbishment of PLIDCO S+S 28" MAOP 1500 PSIG, existing TGI emergency repair clamps including sandblasting, painting, elastomer seal replacement, and new bolting.',
    deliverables: [
      'Sandblasting and Painting',
      'Elastomer Seal Replacement',
      'New Bolting'
    ],
    image_url:
      'https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1000&q=80',
    is_featured: true
  },
  {
    id: 4,
    title: 'PLIDCO Split Sleeve Supply - PHE Jambi Merang',
    client_sector: 'Oil & Gas',
    service_type: 'Clamp Supply',
    location: 'Sungai Kenawang, Jambi',
    year: '2023',
    summary:
      'Supply PLIDCO Clamp Split Sleeve 6", 8", 12", and 16", MAOP 1500 Psi for emergency stock pipe clamp maintenance - PHE Jambi Merang.',
    deliverables: [
      'PLIDCO Clamp Split Sleeve',
      'MAOP 1500 Psi',
      'Emergency Stock Supply'
    ],
    image_url:
      'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=1000&q=80',
    is_featured: true
  },
  {
    id: 5,
    title: 'PLIDCO Bellied Split Sleeve & Ring Supply - TGI',
    client_sector: 'Oil & Gas',
    service_type: 'Clamp Supply',
    location: 'Jambi, Pekanbaru, Batam',
    year: '2024',
    summary:
      'Supply PLIDCO Clamp Bellied Split+Sleeve and Clamp+Ring 28", MAOP 1500 Psi, for emergency stock pipe clamp maintenance - PT. Transportasi Gas Indonesia (TGI).',
    deliverables: [
      'Bellied Split Sleeve',
      'Clamp Ring',
      'MAOP 1500 Psi'
    ],
    image_url:
      'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1000&q=80',
    is_featured: true
  },
  {
    id: 6,
    title: 'PLIDCO Repair Ring Supply - ExxonMobil Cepu',
    client_sector: 'Oil & Gas',
    service_type: 'Clamp Supply',
    location: 'Bojonegoro',
    year: '2025',
    summary:
      'Supply PLIDCO Clamp Repair Ring 2", 3", 4", 6", 8", 10", 12", 14", 16", 18", 20", 24", and 26" for emergency stock pipe clamp maintenance - ExxonMobil Cepu Limited.',
    deliverables: [
      'Repair Ring Sizes 2" to 26"',
      'Emergency Stock Supply',
      'ExxonMobil Cepu Limited'
    ],
    image_url:
      'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1000&q=80',
    is_featured: true
  },
  {
    id: 7,
    title: 'TEXSTEAM 5001 Chemical Injection Pump Supply - PERTAGAS',
    client_sector: 'Oil & Gas',
    service_type: 'Chemical Injection Pumps',
    location: 'West Java',
    year: '2023',
    summary:
      'Supply TEXSTEAM Chemical Injection Pump 5001 series with spare parts for PERTAGAS.',
    deliverables: ['TEXSTEAM 5001 Series', 'Complete Spare Parts Package'],
    image_url:
      'https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1000&q=80',
    is_featured: true
  },
  {
    id: 8,
    title: 'TEXSTEAM 4300 & 5000 Pump Supply - EMP Group',
    client_sector: 'Oil & Gas',
    service_type: 'Chemical Injection Pumps',
    location: 'Pulau Padang, Riau',
    year: '2024',
    summary:
      'Supply TEXSTEAM Chemical Injection Pump 4300 and 5000 series for PT. Imbang Tata Alam (EMP Group).',
    deliverables: ['TEXSTEAM 4300 Series', 'TEXSTEAM 5000 Series'],
    image_url:
      'https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1000&q=80',
    is_featured: true
  },
  {
    id: 9,
    title: 'TEXSTEAM Spare Parts Supply - PHEONWJ',
    client_sector: 'Oil & Gas',
    service_type: 'Chemical Injection Pumps',
    location: 'Jakarta',
    year: '2025',
    summary:
      'Supply TEXSTEAM spare parts for 3700, 4300, and 5000 series for PHEONWJ.',
    deliverables: ['3700 Series Spare Parts', '4300 Series Spare Parts', '5000 Series Spare Parts'],
    image_url:
      'https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1000&q=80',
    is_featured: true
  },
  {
    id: 10,
    title: 'PLIDCO Split Sleeve Supply - Medco Power',
    client_sector: 'Power Generation',
    service_type: 'Clamp Supply',
    location: 'Tenayan Raya, Pekanbaru',
    year: '2023',
    summary:
      'Supply PLIDCO Clamp Split Sleeve 12", MAOP 1500 Psi for PT. Medco Power Indonesia (PLTGU Riau 275 MW).',
    deliverables: ['PLIDCO Clamp Split Sleeve 12"', 'MAOP 1500 Psi'],
    image_url:
      'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1000&q=80',
    is_featured: true
  },
  {
    id: 11,
    title: 'Hydraulic Torque Wrench Rental - PAXOCEAN',
    client_sector: 'Shipyard',
    service_type: 'Rental',
    location: 'Batam, Kepulauan Riau',
    year: '2023 ~ Present',
    summary:
      'Rental hydraulic torque wrench for shipyard builder - PAXOCEAN Group.',
    deliverables: ['Hydraulic Torque Wrench Rental', 'Shipyard Technical Support'],
    image_url:
      'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1000&q=80',
    is_featured: true
  },
  {
    id: 12,
    title: 'ECITB-Standard Training & Technical Testing (MJI / TMJI)',
    client_sector: 'Training',
    service_type: 'ECITB',
    location: 'Batam, Kepulauan Riau',
    year: '2023 ~ Present',
    summary:
      'Personnel and group ECITB-standard MJI / TMJI training for PAXOCEAN, WASCO, GLOBALINDO, MCDERMOTT, SANPIO, and TGI.',
    deliverables: [
      'PAXOCEAN',
      'WASCO',
      'GLOBALINDO',
      'MCDERMOTT',
      'SANPIO',
      'TGI'
    ],
    image_url: '/images/ecitb-project-training.jpg',
    is_featured: true
  }
];

export const fallbackDownloads = [
  {
    id: 1,
    title: 'PT. Panah Jaya Sejahtera — Company Profile',
    category: 'Company Profile',
    description:
      'Comprehensive overview of PJS corporate capabilities, pipeline integrity services, chemical injection pump portfolio, QA/QC standards, and industry coverage.',
    file_name: 'PJS_Company_Profile_2026.html',
    file_url: '/docs/PJS_Company_Profile_2026.html',
    file_size: '1.8 MB (Printable PDF)',
    version: 'v2026.1',
    download_count: 142
  },
  {
    id: 2,
    title: 'Pipeline Repair & Chemical Injection Product Catalog',
    category: 'Product Catalog',
    description:
      'Detailed technical specifications for Emergency Repair Clamps, Split Repair Sleeves, Encapsulation Systems, and API 675 Chemical Injection Pumps.',
    file_name: 'PJS_Product_Catalog_2026.html',
    file_url: '/docs/PJS_Product_Catalog_2026.html',
    file_size: '2.4 MB (Printable PDF)',
    version: 'v2026.1',
    download_count: 98
  },
  {
    id: 3,
    title: 'Clamp Refurbishment & Installation Inspection Brochure',
    category: 'Refurbishment Brochure',
    description:
      '8-step refurbishment scope of services, elastomer & bolting replacement standards, testing protocols, and inspection deliverables checklist.',
    file_name: 'PJS_Refurbishment_Inspection_Brochure.html',
    file_url: '/docs/PJS_Refurbishment_Inspection_Brochure.html',
    file_size: '1.2 MB (Printable PDF)',
    version: 'v2026.1',
    download_count: 76
  }
];

export const fallbackInquiries = [
  {
    id: 1,
    inquiry_code: 'RFQ-2026-001',
    company_name: 'PT Nusantara Energy Pipeline',
    contact_person: 'Budi Santoso',
    email: 'budi.santoso@nusantaraenergy.co.id',
    phone: '+62 811 9823 4410',
    industry: 'Oil & Gas',
    service_interest: 'Clamp Refurbishment',
    product_reference: 'Emergency Pipeline Repair Clamp (18" ANSI 600)',
    urgency: 'Planned Turnaround',
    message:
      'Mohon penawaran jasa refurbishment dan hydrotest recertification untuk 6 unit clamp 18 inch menjelang turnaround Q2.',
    status: 'Quoted',
    created_at: new Date().toISOString()
  },
  {
    id: 2,
    inquiry_code: 'RFQ-2026-002',
    company_name: 'PT Petrokimia Karya Mandiri',
    contact_person: 'Siti Rahmawati',
    email: 's.rahmawati@petrokimia-km.co.id',
    phone: '+62 812 3400 8891',
    industry: 'Petrochemical',
    service_interest: 'Chemical Injection Pumps',
    product_reference: 'Hydraulic Diaphragm High-Pressure Injection Pump',
    urgency: 'Normal',
    message:
      'We require quotation for 2 units API 675 hydraulic diaphragm pump for corrosion inhibitor injection, flow 150 L/h at 85 bar.',
    status: 'New',
    created_at: new Date().toISOString()
  }
];
