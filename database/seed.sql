USE pjs_website;

-- Clear existing seed data safely if re-seeding
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE products;
TRUNCATE TABLE projects;
TRUNCATE TABLE downloads;
SET FOREIGN_KEY_CHECKS = 1;

INSERT INTO products (
  slug, name, category, sub_category, short_description, full_description,
  pressure_rating, size_range, temperature_range, standards, applications, features, image_url, datasheet_url, is_featured
) VALUES
(
  'emergency-pipeline-repair-clamp',
  'Emergency Pipeline Repair Clamp',
  'Repair Clamps',
  'Emergency Leak Sealing',
  'High-integrity bolted repair clamp designed for rapid leak containment on pressurized oil, gas, and utility pipelines without shutdown.',
  'Engineered for rapid emergency response on offshore and onshore pipelines. Precision-machined split housing with oil- and gas-resistant elastomer seals allows fast installation under live operating pressure, minimizing unplanned downtime and environmental risk.',
  'Up to ANSI Class 600 / 1500 PSI',
  '2" to 48" NPS (Custom sizes available)',
  '-29°C to +180°C',
  'ASME PCC-2, API, ASTM A216 WCB / A516 Gr.70',
  '["Pinhole leaks & corrosion defects", "Circumferential crack containment", "Offshore & onshore live pipelines", "Emergency turnaround repair"]',
  '["Hinged or two-piece bolted split design", "Buna-N, Viton, or EPDM elastomer seals", "High-tensile B7/L7 stud bolts with PTFE coating", "Hydrostatically tested & full MTR documentation"]',
  'https://images.unsplash.com/photo-1581094271901-8022df4466f9?auto=format&fit=crop&w=1000&q=80',
  TRUE
),
(
  'high-pressure-split-repair-sleeve',
  'Split Repair Sleeve (Weld / Mechanical)',
  'Split Sleeves',
  'Permanent Structural Repair',
  'Heavy-duty split repair sleeve providing structural reinforcement and permanent leak containment for damaged or corroded pipe sections.',
  'Designed to restore full design pressure integrity on weakened, dented, or externally corroded pipelines. Available in both mechanical bolt-on configurations and weld-plus-ends permanent encapsulation sleeves for critical transmission lines.',
  'Up to ANSI Class 900 / 2200 PSI',
  '4" to 56" NPS',
  '-40°C to +230°C',
  'ASME B31.4, ASME B31.8, ASME PCC-2',
  '["External & internal corrosion reinforcement", "Girth weld & seam defect repair", "Subsea & buried transmission lines", "High-pressure gas & crude headers"]',
  '["Full structural load transfer capability", "Optional seal-welding capability for permanent repair", "Lifting lugs & vent/injection ports included", "100% NDE & hydrotest verified"]',
  'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1000&q=80',
  TRUE
),
(
  'flange-valve-encapsulation-system',
  'Flange & Valve Encapsulation System',
  'Encapsulation Systems',
  'Custom Engineered Enclosures',
  'Custom-engineered pressure-retaining encapsulation boxes for leaking flanges, valves, tees, and irregular pipeline fittings.',
  'Tailor-made split encapsulation enclosures manufactured to exact field dimensions for complex piping geometries where standard clamps cannot fit. Designed for live leak sealing and injection-compound compatibility in refineries, LNG plants, and offshore platforms.',
  'Up to ANSI Class 1500',
  'Custom Field-Measured Dimensions',
  '-20°C to +260°C',
  'ASME Sec. VIII Div. 1, ASME PCC-2',
  '["Leaking flange joints & bonnets", "Tee, elbow & reducer leak sealing", "High-temperature steam & process lines", "LNG & petrochemical process units"]',
  '["3D laser or manual field dimensional verification", "Integrated sealant injection & vent ports", "Custom elastomer or graphite packing", "Full finite element & hydrotest certification"]',
  'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=1000&q=80',
  TRUE
),
(
  'custom-engineered-pipeline-accessories',
  'Custom Engineered Clamps & Pipeline Accessories',
  'Repair Clamps',
  'Custom & Accessories',
  'Bespoke clamps, hot-tap fittings, replacement elastomer seals, B7/L7 bolting kits, and clamp refurbishment spare parts.',
  'Complete range of engineered pipeline repair accessories and OEM-grade replacement components supporting planned maintenance and clamp refurbishment programs across Indonesia.',
  'Project Specific',
  '1" to 60" NPS',
  '-40°C to +250°C',
  'ASME, ASTM, NACE MR0175',
  '["Clamp refurbishment spare parts", "Elastomer seal kit replacement", "Subsea & sour service bolting", "Pipe support & reinforcement saddles"]',
  '["Viton / HNBR / Buna-N molded seals", "Xylan / PTFE coated fasteners", "Traceable heat numbers & MTC", "Fast emergency fabrication turnaround"]',
  'https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&w=1000&q=80',
  FALSE
),
(
  'mechanical-diaphragm-injection-pump',
  'Mechanical Diaphragm Chemical Injection Pump',
  'Chemical Injection Pumps',
  'Mechanical Diaphragm',
  'Compact, leak-free metering pump ideal for corrosion inhibitor, scale inhibitor, and biocide injection in water & process systems.',
  'Precision reciprocating metering pump featuring a mechanically actuated PTFE diaphragm. Delivers reliable, repeatable dosing accuracy with zero gland leakage for corrosive and hazardous chemicals.',
  'Up to 20 Bar (290 PSI)',
  'Flow: 2 L/h to 1,200 L/h',
  '-10°C to +80°C',
  'API 675 (Selected Models), CE, ISO 9001',
  '["Corrosion inhibitor injection", "Scale inhibitor injection", "Biocide & water treatment dosing", "Cooling tower & utility skids"]',
  '["±1% steady-state metering accuracy", "SS316L, PVC, PVDF, or Alloy liquid ends", "Manual or 4-20mA automatic stroke control", "Low maintenance & spare-part availability"]',
  'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80',
  TRUE
),
(
  'hydraulic-diaphragm-metering-pump',
  'Hydraulic Diaphragm High-Pressure Injection Pump',
  'Chemical Injection Pumps',
  'Hydraulic Diaphragm',
  'API 675 compliant double-diaphragm hydraulic metering pump for high-pressure offshore platforms, methanol, and glycol injection.',
  'Built for demanding upstream oil & gas and petrochemical duties. Balanced hydraulic actuation ensures extended diaphragm service life under high discharge pressures, equipped with integrated internal relief valve and diaphragm rupture detection.',
  'Up to 400 Bar (5,800 PSI)',
  'Flow: 0.5 L/h to 3,500 L/h',
  '-20°C to +120°C',
  'API 675, ATEX / IECEx Hazardous Area',
  '["Offshore wellhead chemical injection", "Methanol & MEG/TEG glycol injection", "Demulsifier & oxygen scavenger dosing", "High-pressure refinery process units"]',
  '["PTFE double diaphragm with rupture alarm", "Internal hydraulic pressure relief valve", "ATEX/IECEx explosion-proof motor options", "Available as complete skid package"]',
  'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1000&q=80',
  TRUE
),
(
  'plunger-piston-chemical-injection-pump',
  'Plunger / Piston High-Flow Metering Pump',
  'Chemical Injection Pumps',
  'Plunger / Piston',
  'Heavy-duty plunger metering pump engineered for ultra-high pressure and high-flow chemical transfer in oilfield and plant operations.',
  'Robust positive-displacement plunger pump delivering exceptional volumetric efficiency at extreme discharge pressures. Ideal for continuous-duty chemical transfer, boiler feed dosing, and multi-point injection headers.',
  'Up to 700 Bar (10,000+ PSI)',
  'Flow: 1 L/h to 10,000+ L/h',
  '-20°C to +150°C',
  'API 675, ASME, NACE MR0175',
  '["High-flow chemical transfer", "Ultra-high pressure wellhead dosing", "Boiler feed & steam condensate treatment", "Multi-head skid injection packages"]',
  '["Hardened ceramic or SS316L plungers", "Precision micrometer stroke adjustment", "Duplex & triplex multiplex configurations", "Complete instrumentation & pulsation dampeners"]',
  'https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1000&q=80',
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
  'Up to 10,000+ PSI (Model Dependent)',
  'Pneumatic & Electric Metering Series',
  '-29°C to +120°C',
  'API 675 / NACE MR0175 Options',
  '["Corrosion & scale inhibitor injection", "Methanol & glycol hydrate control", "Gas odorization & biocide dosing", "Offshore & remote wellhead skids"]',
  '["Gas/air-driven pneumatic & electric drives", "Adjustable stroke & variable injection rate", "316SS & corrosion-resistant wetted trims", "Official Dresser Utility / Texsteam™ Guide PDF"]',
  '/images/texsteam-logo-hd.png',
  'https://www.dresserutility.com/wp-content/uploads/NGS-IPG-0001.pdf',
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
