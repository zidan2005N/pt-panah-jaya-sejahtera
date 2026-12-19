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
    image_url: '/images/clamp-1.jpg',
    gallery: [
      '/images/clamp-1.jpg',
      '/images/clamp-2.jpg',
      '/images/clamp-3.jpg',
      '/images/clamp-4.jpg',
      '/images/clamp-5.jpg',
      '/images/clamp-6.jpg'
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
    image_url: '/images/refurb-1.jpg',
    gallery: [
      '/images/refurb-1.jpg',
      '/images/refurb-2.jpg',
      '/images/refurb-3.jpg',
      '/images/refurb-4.jpg',
      '/images/refurb-5.jpg',
      '/images/refurb-6.jpg'
    ],
    datasheet_url: null,
    is_featured: true
  },
  {
    id: 5,
    slug: 'mechanical-diaphragm-injection-pump',
    name: 'Mechanical Diaphragm Chemical Injection Pump',
    category: 'Chemical Injection Pumps',
    sub_category: 'Mechanical Diaphragm',
    short_description:
      'Compact, leak-free metering pump ideal for corrosion inhibitor, scale inhibitor, and biocide injection in water & process systems.',
    full_description:
      'Precision reciprocating metering pump featuring a mechanically actuated PTFE diaphragm. Delivers reliable, repeatable dosing accuracy with zero gland leakage for corrosive and hazardous chemicals.',
    pressure_rating: 'Up to 20 Bar (290 PSI)',
    size_range: 'Flow: 2 L/h to 1,200 L/h',
    temperature_range: '-10°C to +80°C',
    standards: 'API 675 (Selected Models), CE, ISO 9001',
    applications: [
      'Corrosion inhibitor injection',
      'Scale inhibitor injection',
      'Biocide & water treatment dosing',
      'Cooling tower & utility skids'
    ],
    features: [
      '±1% steady-state metering accuracy',
      'SS316L, PVC, PVDF, or Alloy liquid ends',
      'Manual or 4-20mA automatic stroke control',
      'Low maintenance & spare-part availability'
    ],
    image_url: '/images/pump-1.jpg',
    gallery: [
      '/images/pump-1.jpg',
      '/images/pump-2.jpg',
      '/images/pump-3.jpg',
      '/images/pump-4.jpg'
    ],
    datasheet_url: null,
    is_featured: true
  },
  {
    id: 6,
    slug: 'hydraulic-diaphragm-metering-pump',
    name: 'Hydraulic Diaphragm High-Pressure Injection Pump',
    category: 'Chemical Injection Pumps',
    sub_category: 'Hydraulic Diaphragm',
    short_description:
      'API 675 compliant double-diaphragm hydraulic metering pump for high-pressure offshore platforms, methanol, and glycol injection.',
    full_description:
      'Built for demanding upstream oil & gas and petrochemical duties. Balanced hydraulic actuation ensures extended diaphragm service life under high discharge pressures, equipped with integrated internal relief valve and diaphragm rupture detection.',
    pressure_rating: 'Up to 400 Bar (5,800 PSI)',
    size_range: 'Flow: 0.5 L/h to 3,500 L/h',
    temperature_range: '-20°C to +120°C',
    standards: 'API 675, ATEX / IECEx Hazardous Area',
    applications: [
      'Offshore wellhead chemical injection',
      'Methanol & MEG/TEG glycol injection',
      'Demulsifier & oxygen scavenger dosing',
      'High-pressure refinery process units'
    ],
    features: [
      'PTFE double diaphragm with rupture alarm',
      'Internal hydraulic pressure relief valve',
      'ATEX/IECEx explosion-proof motor options',
      'Available as complete skid package'
    ],
    image_url:
      'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1000&q=80',
    is_featured: true
  },
  {
    id: 7,
    slug: 'plunger-piston-chemical-injection-pump',
    name: 'Plunger / Piston High-Flow Metering Pump',
    category: 'Chemical Injection Pumps',
    sub_category: 'Plunger / Piston',
    short_description:
      'Heavy-duty plunger metering pump engineered for ultra-high pressure and high-flow chemical transfer in oilfield and plant operations.',
    full_description:
      'Robust positive-displacement plunger pump delivering exceptional volumetric efficiency at extreme discharge pressures. Ideal for continuous-duty chemical transfer, boiler feed dosing, and multi-point injection headers.',
    pressure_rating: 'Up to 700 Bar (10,000+ PSI)',
    size_range: 'Flow: 1 L/h to 10,000+ L/h',
    temperature_range: '-20°C to +150°C',
    standards: 'API 675, ASME, NACE MR0175',
    applications: [
      'High-flow chemical transfer',
      'Ultra-high pressure wellhead dosing',
      'Boiler feed & steam condensate treatment',
      'Multi-head skid injection packages'
    ],
    features: [
      'Hardened ceramic or SS316L plungers',
      'Precision micrometer stroke adjustment',
      'Duplex & triplex multiplex configurations',
      'Complete instrumentation & pulsation dampeners'
    ],
    image_url:
      'https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1000&q=80',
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
    gallery: null,
    datasheet_url: 'https://www.dresserutility.com/wp-content/uploads/NGS-IPG-0001.pdf',
    is_featured: true
  },
  {
    id: 7,
    slug: 'rental-hydraulic-torque-wrench',
    name: 'Rental Hydraulic Torque Wrench',
    category: 'Torque Wrench & ECITB',
    sub_category: 'Calibrated Bolting Equipment',
    short_description:
      'Calibrated hydraulic torque wrench rental packages (square drive & low-profile) with hydraulic power pack, twin-line hoses, and heavy-duty sockets.',
    full_description:
      'Complete calibrated hydraulic torque wrench rental solutions supporting pipeline repair clamp installation, flange bolting, and plant turnaround activities across oil & gas, petrochemical, and power facilities.',
    pressure_rating: null,
    size_range: null,
    temperature_range: null,
    standards: null,
    applications: [
      'Pipeline repair clamp bolt tightening',
      'High-pressure flange joint assembly',
      'Turnaround & shutdown bolting',
      'Offshore & onshore maintenance campaigns'
    ],
    features: [
      'Square drive & low-profile cassette wrenches',
      'Electric / air-driven hydraulic power packs',
      'Valid calibration certificates included',
      'Flexible daily, weekly & project rental'
    ],
    image_url:
      'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1000&q=80',
    gallery: null,
    datasheet_url: null,
    is_featured: true
  },
  {
    id: 8,
    slug: 'ecitb-mechanical-joint-integrity-technician',
    name: 'Certified Technician Approved ECITB (Mechanical Joint Integrity Level 1 & Level 3)',
    category: 'Torque Wrench & ECITB',
    sub_category: 'ECITB MJI Level 1 & Level 3',
    short_description:
      'ECITB-approved Mechanical Joint Integrity (MJI) Level 1 & Level 3 technicians for controlled bolting, clamp installation, and joint integrity assurance.',
    full_description:
      'Deploy certified, field-experienced technicians holding ECITB Mechanical Joint Integrity (MJI) Level 1 and Level 3 approvals to execute, supervise, and verify leak-free flange and pipeline clamp installations.',
    pressure_rating: null,
    size_range: null,
    temperature_range: null,
    standards: null,
    applications: [
      'ECITB MJI Level 1 controlled bolting execution',
      'ECITB MJI Level 3 inspection & supervision',
      'Clamp fit-up & bolt torque verification',
      'Joint integrity QA/QC & handover documentation'
    ],
    features: [
      'ECITB approved MJI Level 1 & Level 3 personnel',
      'Torque & tensioning procedure compliance',
      'Full traceability & joint completion records',
      'Available for onshore & offshore mobilization'
    ],
    image_url:
      'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1000&q=80',
    gallery: null,
    datasheet_url: null,
    is_featured: true
  }
];

export const fallbackProjects = [
  {
    id: 1,
    title: 'Offshore Gas Pipeline 24" Clamp Refurbishment & Recertification',
    client_sector: 'Oil & Gas',
    service_type: 'Clamp Refurbishment',
    location: 'East Kalimantan Offshore',
    year: '2025',
    summary:
      'Full workshop refurbishment of 14 units of 24-inch ANSI 600 emergency repair clamps including sandblasting, coating, elastomer seal replacement, new B7 bolting, and hydrostatic recertification.',
    deliverables: [
      'Incoming & Dimensional Inspection Report',
      'SA 2.5 Sandblasting & Marine Epoxy Coating',
      'Viton Seal & Stud Replacement',
      'Hydrostatic Test & Material Traceability Dossier'
    ],
    image_url:
      'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1000&q=80',
    is_featured: true
  },
  {
    id: 2,
    title: 'Emergency Split Sleeve Supply & Installation Supervision',
    client_sector: 'Petrochemical',
    service_type: 'Installation Supervision',
    location: 'Cilegon, Banten',
    year: '2025',
    summary:
      'Rapid supply and on-site installation supervision of custom 16-inch split repair sleeve on a live process hydrocarbon header, eliminating unplanned plant turnaround.',
    deliverables: [
      '24/7 Emergency Supply Dispatch',
      'Pre-Installation Surface & Fit-Up Verification',
      'Controlled Bolt Torque Sequencing',
      'Final QA/QC Acceptance Package'
    ],
    image_url:
      'https://images.unsplash.com/photo-1581094271901-8022df4466f9?auto=format&fit=crop&w=1000&q=80',
    is_featured: true
  },
  {
    id: 3,
    title: 'High-Pressure Chemical Injection Pump Package for LNG Train',
    client_sector: 'LNG Facilities',
    service_type: 'Chemical Injection Pumps',
    location: 'Bontang & Tangguh Region',
    year: '2024',
    summary:
      'Supply and commissioning support of API 675 hydraulic diaphragm metering pumps for corrosion inhibitor and glycol injection duty on critical LNG gas conditioning lines.',
    deliverables: [
      'API 675 Hydraulic Diaphragm Pumps (Ex d IIB T4)',
      'Calibration & Performance Acceptance Testing',
      'Spare Parts Kit & Operation Manual',
      'Field Commissioning Support'
    ],
    image_url:
      'https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1000&q=80',
    is_featured: true
  },
  {
    id: 4,
    title: 'Independent Clamp Installation Inspection Campaign',
    client_sector: 'Oil & Gas',
    service_type: 'Installation Inspection',
    location: 'Riau Onshore Pipeline',
    year: '2024',
    summary:
      'Third-party installation quality assurance and bolt torque verification across 18 pipeline repair clamp installations to ensure zero-leak compliance.',
    deliverables: [
      'Pre-Installation Coating & Ovality Check',
      'Calibrated Hydraulic Torque Verification',
      'Leak Test Witnessing',
      'Signed Final Inspection Certificates'
    ],
    image_url:
      'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=1000&q=80',
    is_featured: true
  },
  {
    id: 5,
    title: 'Cooling Water Chemical Dosing System Upgrade',
    client_sector: 'Power Generation',
    service_type: 'Chemical Injection Pumps',
    location: 'West Java Power Plant',
    year: '2024',
    summary:
      'Supply of mechanical diaphragm metering pumps for biocide, scale inhibitor, and oxygen scavenger dosing across turbine cooling water circuits.',
    deliverables: [
      'Duplex Mechanical Diaphragm Pumps',
      '4-20mA Automated Stroke Controllers',
      'PVDF Corrosion-Resistant Wetted Ends',
      'Site Calibration & Operator Training'
    ],
    image_url:
      'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1000&q=80',
    is_featured: false
  },
  {
    id: 6,
    title: 'Custom Valve Bonnet Encapsulation Box Engineering',
    client_sector: 'Water & Industrial',
    service_type: 'Repair Clamp Supply',
    location: 'Gresik Industrial Estate',
    year: '2025',
    summary:
      'Field measurement, custom engineering, fabrication, and installation inspection of a split encapsulation box on a 12-inch high-pressure header valve.',
    deliverables: [
      'On-Site Dimensional Survey',
      'Custom Split Encapsulation Enclosure',
      'Pressure Test Certificate',
      'Installation Guidance & Handover'
    ],
    image_url:
      'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1000&q=80',
    is_featured: false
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
