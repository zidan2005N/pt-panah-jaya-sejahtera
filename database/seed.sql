USE pjs_website;

-- Clear existing seed data safely if re-seeding
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE products;
TRUNCATE TABLE projects;
TRUNCATE TABLE downloads;
SET FOREIGN_KEY_CHECKS = 1;

INSERT INTO products (
  slug, name, category, sub_category, short_description, full_description,
  pressure_rating, size_range, temperature_range, standards, applications, features, image_url, gallery, datasheet_url, is_featured
) VALUES
(
  'emergency-pipeline-repair-clamp',
  'Emergency Pipeline Repair Clamp',
  'Repair Clamps',
  'Emergency Leak Sealing',
  'High-integrity bolted repair clamp designed for rapid leak containment on pressurized oil, gas, and utility pipelines without shutdown.',
  'Engineered for rapid emergency response on offshore and onshore pipelines. Precision-machined split housing with oil- and gas-resistant elastomer seals allows fast installation under live operating pressure, minimizing unplanned downtime and environmental risk.',
  NULL,
  NULL,
  '-29°C to +180°C',
  NULL,
  '["Pinhole leaks & corrosion defects", "Circumferential crack containment", "Offshore & onshore live pipelines", "Emergency turnaround repair"]',
  '["Hinged or two-piece bolted split design", "Viton or other elastomer seals", "High-tensile B7/L7 stud bolts with PTFE coating", "Hydrostatically tested & full MTR documentation"]',
  '/images/clamp-1.jpg',
  '["/images/clamp-1.jpg", "/images/clamp-2.jpg", "/images/clamp-3.jpg", "/images/clamp-4.jpg", "/images/clamp-5.jpg", "/images/clamp-6.jpg"]',
  NULL,
  TRUE
),
(
  'custom-engineered-pipeline-accessories',
  'Authorised Refurbishment Service Centre',
  'Repair Clamps',
  'PLIDCO® Authorised Centre',
  'Audited and Authorised PLIDCO Refurbishment Service Center in Indonesia with certified technicians who are fully trained at PLIDCO.',
  'Audited and Authorised PLIDCO Refurbishment Service Center in Indonesia with certified technicians who are fully trained at PLIDCO. Our workshop delivers incoming inspection, dimensional verification, surface preparation, sandblasting & coating, elastomer & hardware replacement, hydrostatic testing, and complete material traceability documentation.',
  NULL,
  NULL,
  '-40°C to +250°C',
  NULL,
  '["Clamp refurbishment spare parts", "Elastomer seal kit replacement", "Subsea & sour service bolting", "Pipe support & reinforcement saddles"]',
  '["Viton or other elastomer molded seals", "Xylan / PTFE coated fasteners", "Traceable heat numbers & MTC", "Fast emergency fabrication turnaround"]',
  '/images/refurb-1.jpg',
  '["/images/refurb-1.jpg", "/images/refurb-2.jpg", "/images/refurb-3.jpg", "/images/refurb-4.jpg", "/images/refurb-5.jpg", "/images/refurb-6.jpg"]',
  NULL,
  TRUE
),
(
  'mechanical-diaphragm-injection-pump',
  'Mechanical Diaphragm Chemical Injection Pump',
  'Chemical Injection Pumps',
  'Mechanical Diaphragm',
  'Compact, leak-free metering pump ideal for corrosion inhibitor, scale inhibitor, and biocide injection in water & process systems.',
  'Precision reciprocating metering pump featuring a mechanically actuated PTFE diaphragm. Delivers reliable, repeatable dosing accuracy with zero gland leakage for corrosive and hazardous chemicals.',
  NULL,
  NULL,
  '-10°C to +80°C',
  NULL,
  '["Corrosion inhibitor injection", "Scale inhibitor injection", "Biocide & water treatment dosing", "Cooling tower & utility skids"]',
  '["±1% steady-state metering accuracy", "SS316L, PVC, PVDF, or Alloy liquid ends", "Manual or 4-20mA automatic stroke control", "Low maintenance & spare-part availability"]',
  '/images/pump-1.jpg',
  '["/images/pump-1.jpg", "/images/pump-2.jpg", "/images/pump-3.jpg", "/images/pump-4.jpg"]',
  NULL,
  TRUE
),
(
  'hydraulic-diaphragm-metering-pump',
  'Hydraulic Diaphragm High-Pressure Injection Pump',
  'Chemical Injection Pumps',
  'Hydraulic Diaphragm',
  'API 675 compliant double-diaphragm hydraulic metering pump for high-pressure offshore platforms, methanol, and glycol injection.',
  'Built for demanding upstream oil & gas and petrochemical duties. Balanced hydraulic actuation ensures extended diaphragm service life under high discharge pressures, equipped with integrated internal relief valve and diaphragm rupture detection.',
  NULL,
  NULL,
  '-20°C to +120°C',
  NULL,
  '["Offshore wellhead chemical injection", "Methanol & MEG/TEG glycol injection", "Demulsifier & oxygen scavenger dosing", "High-pressure refinery process units"]',
  '["PTFE double diaphragm with rupture alarm", "Internal hydraulic pressure relief valve", "ATEX/IECEx explosion-proof motor options", "Available as complete skid package"]',
  'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1000&q=80',
  NULL,
  NULL,
  TRUE
),
(
  'plunger-piston-chemical-injection-pump',
  'Plunger / Piston High-Flow Metering Pump',
  'Chemical Injection Pumps',
  'Plunger / Piston',
  'Heavy-duty plunger metering pump engineered for ultra-high pressure and high-flow chemical transfer in oilfield and plant operations.',
  'Robust positive-displacement plunger pump delivering exceptional volumetric efficiency at extreme discharge pressures. Ideal for continuous-duty chemical transfer, boiler feed dosing, and multi-point injection headers.',
  NULL,
  NULL,
  '-20°C to +150°C',
  NULL,
  '["High-flow chemical transfer", "Ultra-high pressure wellhead dosing", "Boiler feed & steam condensate treatment", "Multi-head skid injection packages"]',
  '["Hardened ceramic or SS316L plungers", "Precision micrometer stroke adjustment", "Duplex & triplex multiplex configurations", "Complete instrumentation & pulsation dampeners"]',
  'https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1000&q=80',
  NULL,
  NULL,
  TRUE
),
(
  'texsteam-chemical-injection-pump',
  'Texsteam Chemical Injection Pump',
  'Chemical Injection Pumps',
  'Texsteam™ (TXT) Series',
  'Official Texsteam™ (TXT) pneumatic and electric chemical injection pumps for oil & gas production, wellhead dosing, and pipeline treatment.',
  'Texsteam™ (TXT) positive-displacement chemical injection pumps are industry-proven for reliable metering in upstream oil & gas, gas gathering, and process facilities. Available in gas/air-driven pneumatic and electric motor configurations.',
  NULL,
  NULL,
  '-29°C to +120°C',
  NULL,
  '["Corrosion & scale inhibitor injection", "Methanol & glycol hydrate control", "Gas odorization & biocide dosing", "Offshore & remote wellhead skids"]',
  '["Gas/air-driven pneumatic & electric drives", "Adjustable stroke & variable injection rate", "316SS & corrosion-resistant wetted trims", "Official Dresser Utility / Texsteam™ Guide PDF"]',
  '/images/texsteam-logo-hd.png',
  NULL,
  'https://www.dresserutility.com/wp-content/uploads/NGS-IPG-0001.pdf',
  TRUE
),
(
  'rental-hydraulic-torque-wrench',
  'Rental Hydraulic Torque Wrench',
  'Torque Wrench & ECITB',
  'Calibrated Bolting Equipment',
  'Calibrated hydraulic torque wrench rental packages (square drive & low-profile) with hydraulic power pack, twin-line hoses, and heavy-duty sockets.',
  'Complete calibrated hydraulic torque wrench rental solutions supporting pipeline repair clamp installation, flange bolting, and plant turnaround activities across oil & gas, petrochemical, and power facilities.',
  NULL,
  NULL,
  NULL,
  NULL,
  '["Pipeline repair clamp bolt tightening", "High-pressure flange joint assembly", "Turnaround & shutdown bolting", "Offshore & onshore maintenance campaigns"]',
  '["Square drive & low-profile cassette wrenches", "Electric / air-driven hydraulic power packs", "Valid calibration certificates included", "Flexible daily, weekly & project rental"]',
  'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1000&q=80',
  NULL,
  NULL,
  TRUE
),
(
  'ecitb-mechanical-joint-integrity-technician',
  'Certified Technician Approved ECITB (Mechanical Joint Integrity Level 1 & Level 3)',
  'Torque Wrench & ECITB',
  'ECITB MJI Level 1 & Level 3',
  'ECITB-approved Mechanical Joint Integrity (MJI) Level 1 & Level 3 technicians for controlled bolting, clamp installation, and joint integrity assurance.',
  'Deploy certified, field-experienced technicians holding ECITB Mechanical Joint Integrity (MJI) Level 1 and Level 3 approvals to execute, supervise, and verify leak-free flange and pipeline clamp installations.',
  NULL,
  NULL,
  NULL,
  NULL,
  '["ECITB MJI Level 1 controlled bolting execution", "ECITB MJI Level 3 inspection & supervision", "Clamp fit-up & bolt torque verification", "Joint integrity QA/QC & handover documentation"]',
  '["ECITB approved MJI Level 1 & Level 3 personnel", "Torque & tensioning procedure compliance", "Full traceability & joint completion records", "Available for onshore & offshore mobilization"]',
  'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1000&q=80',
  NULL,
  NULL,
  TRUE
);

INSERT INTO projects (
  title, client_sector, service_type, location, year, summary, deliverables, image_url, is_featured
) VALUES
(
  'Offshore Gas Pipeline 24" Clamp Refurbishment & Recertification',
  'Oil & Gas',
  'Clamp Refurbishment',
  'East Kalimantan Offshore',
  '2025',
  'Full workshop refurbishment of 14 units of 24-inch ANSI 600 emergency repair clamps including sandblasting, coating, elastomer seal replacement, new B7 bolting, and hydrostatic recertification.',
  '["Incoming & Dimensional Inspection Report", "SA 2.5 Sandblasting & Marine Epoxy Coating", "Viton Seal & Stud Replacement", "Hydrostatic Test & Material Traceability Dossier"]',
  'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1000&q=80',
  TRUE
),
(
  'Emergency Split Sleeve Supply & Installation Supervision',
  'Petrochemical',
  'Installation Supervision',
  'Cilegon, Banten',
  '2025',
  'Rapid supply and on-site installation supervision of custom 16-inch split repair sleeve on a live process hydrocarbon header, eliminating unplanned plant turnaround.',
  '["24/7 Emergency Supply Dispatch", "Pre-Installation Surface & Fit-Up Verification", "Controlled Bolt Torque Sequencing", "Final QA/QC Acceptance Package"]',
  'https://images.unsplash.com/photo-1581094271901-8022df4466f9?auto=format&fit=crop&w=1000&q=80',
  TRUE
),
(
  'High-Pressure Chemical Injection Pump Package for LNG Train',
  'LNG Facilities',
  'Chemical Injection Pumps',
  'Bontang & Tangguh Region',
  '2024',
  'Supply and commissioning support of API 675 hydraulic diaphragm metering pumps for corrosion inhibitor and glycol injection duty on critical LNG gas conditioning lines.',
  '["API 675 Hydraulic Diaphragm Pumps (Ex d IIB T4)", "Calibration & Performance Acceptance Testing", "Spare Parts Kit & Operation Manual", "Field Commissioning Support"]',
  'https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1000&q=80',
  TRUE
),
(
  'Independent Clamp Installation Inspection Campaign',
  'Oil & Gas',
  'Installation Inspection',
  'Riau Onshore Pipeline',
  '2024',
  'Third-party installation quality assurance and bolt torque verification across 18 pipeline repair clamp installations to ensure zero-leak compliance.',
  '["Pre-Installation Coating & Ovality Check", "Calibrated Hydraulic Torque Verification", "Leak Test Witnessing", "Signed Final Inspection Certificates"]',
  'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=1000&q=80',
  TRUE
),
(
  'Cooling Water Chemical Dosing System Upgrade',
  'Power Generation',
  'Chemical Injection Pumps',
  'West Java Power Plant',
  '2024',
  'Supply of mechanical diaphragm metering pumps for biocide, scale inhibitor, and oxygen scavenger dosing across turbine cooling water circuits.',
  '["Duplex Mechanical Diaphragm Pumps", "4-20mA Automated Stroke Controllers", "PVDF Corrosion-Resistant Wetted Ends", "Site Calibration & Operator Training"]',
  'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1000&q=80',
  FALSE
),
(
  'Custom Valve Bonnet Encapsulation Box Engineering',
  'Water & Industrial',
  'Repair Clamp Supply',
  'Gresik Industrial Estate',
  '2025',
  'Field measurement, custom engineering, fabrication, and installation inspection of a split encapsulation box on a 12-inch high-pressure header valve.',
  '["On-Site Dimensional Survey", "Custom Split Encapsulation Enclosure", "Pressure Test Certificate", "Installation Guidance & Handover"]',
  'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1000&q=80',
  FALSE
);

INSERT INTO downloads (
  title, category, description, file_name, file_url, file_size, version, download_count
) VALUES
(
  'PT. Panah Jaya Sejahtera — Company Profile',
  'Company Profile',
  'Comprehensive overview of PJS corporate capabilities, pipeline integrity services, chemical injection pump portfolio, QA/QC standards, and industry coverage.',
  'PJS_Company_Profile_2026.html',
  '/docs/PJS_Company_Profile_2026.html',
  '1.8 MB (Printable PDF)',
  'v2026.1',
  142
),
(
  'Pipeline Repair & Chemical Injection Product Catalog',
  'Product Catalog',
  'Detailed technical specifications for Emergency Repair Clamps, Split Repair Sleeves, Encapsulation Systems, and API 675 Chemical Injection Pumps.',
  'PJS_Product_Catalog_2026.html',
  '/docs/PJS_Product_Catalog_2026.html',
  '2.4 MB (Printable PDF)',
  'v2026.1',
  98
),
(
  'Clamp Refurbishment & Installation Inspection Brochure',
  'Refurbishment Brochure',
  '8-step refurbishment scope of services, elastomer & bolting replacement standards, testing protocols, and inspection deliverables checklist.',
  'PJS_Refurbishment_Inspection_Brochure.html',
  '/docs/PJS_Refurbishment_Inspection_Brochure.html',
  '1.2 MB (Printable PDF)',
  'v2026.1',
  76
);

INSERT INTO inquiries (
  inquiry_code, company_name, contact_person, email, phone, industry, service_interest, product_reference, urgency, message, status
) VALUES
(
  'RFQ-2026-001',
  'PT Nusantara Energy Pipeline',
  'Budi Santoso',
  'budi.santoso@nusantaraenergy.co.id',
  '+62 811 9823 4410',
  'Oil & Gas',
  'Clamp Refurbishment',
  'Emergency Pipeline Repair Clamp (18" ANSI 600)',
  'Planned Turnaround',
  'Mohon penawaran jasa refurbishment dan hydrotest recertification untuk 6 unit clamp 18 inch menjelang turnaround Q2.',
  'Quoted'
),
(
  'RFQ-2026-002',
  'PT Petrokimia Karya Mandiri',
  'Siti Rahmawati',
  's.rahmawati@petrokimia-km.co.id',
  '+62 812 3400 8891',
  'Petrochemical',
  'Chemical Injection Pumps',
  'Hydraulic Diaphragm High-Pressure Injection Pump',
  'Normal',
  'We require quotation for 2 units API 675 hydraulic diaphragm pump for corrosion inhibitor injection, flow 150 L/h at 85 bar.',
  'New'
);
