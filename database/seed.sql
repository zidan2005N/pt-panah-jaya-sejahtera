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
  '/images/emergency-clamp-1.jpg',
  '["/images/emergency-clamp-1.jpg", "/images/emergency-clamp-2.jpg", "/images/emergency-clamp-3.jpg", "/images/emergency-clamp-4.jpg", "/images/emergency-clamp-5.jpg", "/images/emergency-clamp-6.jpg"]',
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
  '/images/plidco-authorised-refurbishment-certificate.png',
  '["/images/plidco-authorised-refurbishment-certificate.png", "/images/plidco-authorised-refurbishment-team.png", "/images/refurbishment-cover.jpg", "/images/refurbishment-1.jpg", "/images/refurbishment-2.jpg", "/images/refurbishment-3.jpg", "/images/refurbishment-4.jpg", "/images/refurbishment-5.jpg", "/images/refurbishment-6.jpg", "/images/refurbishment-7.jpg", "/images/refurbishment-8.jpg"]',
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
  '["/images/texsteam-logo-hd.png", "/images/texsteam-pump-1.jpg", "/images/texsteam-pump-2.jpg", "/images/texsteam-pump-3.jpg", "/images/texsteam-pump-4.jpg", "/images/texsteam-pump-5.jpg", "/images/texsteam-pump-6.jpg", "/images/texsteam-pump-7.jpg", "/images/texsteam-pump-8.jpg", "/images/texsteam-pump-9.jpg", "/images/texsteam-pump-10.jpg", "/images/texsteam-pump-11.jpg", "/images/texsteam-pump-12.jpg", "/images/texsteam-pump-13.jpg", "/images/texsteam-pump-14.jpg"]',
  'https://www.dresserutility.com/wp-content/uploads/NGS-IPG-0001.pdf',
  TRUE
),
(
  'rental-hydraulic-torque-wrench',
  'Rental Bolting Equipment',
  'Torque Wrench & ECITB',
  'Calibrated Bolting Equipment',
  'Reliable & Calibrated Bolting Equipment Rental',
  'PT Panah Jaya Sejahtera maintains a comprehensive fleet of calibrated bolting equipment—including hydraulic torque wrenches, bolt tensioners, pneumatic, electric, and hand torque tools—ready to support your turnaround, maintenance, and construction projects.',
  NULL,
  NULL,
  NULL,
  'Valid Calibration Certificates',
  '["Turnaround and shutdown projects", "Construction and maintenance activities", "Offshore and onshore operations"]',
  '["Equipment Only: Fully inspected and calibrated tools accompanied by valid calibration certificates", "Equipment with Certified Operators: Complete bolting execution handled by our ECITB-certified technicians and supervisors"]',
  '/images/rental-bolting-1.jpg',
  '["/images/rental-bolting-1.jpg", "/images/rental-bolting-2.jpg", "/images/rental-bolting-3.jpg", "/images/rental-bolting-4.jpg", "/images/rental-bolting-5.jpg"]',
  NULL,
  TRUE
),
(
  'ecitb-mechanical-joint-integrity-technician',
  'ECITB-Standard Training & Technical Testing (MJI / TMJI)',
  'Torque Wrench & ECITB',
  'ECITB Global MJI / TMJI',
  'Elevate your workforce competence and ensure leak-free operations with our comprehensive Mechanical Joint Integrity (MJI) training and certification programs. Aligned with international ECITB Global standards, our courses cover theoretical principles, hands-on practical training, and technical testing (Stage 1 to Stage 3) across Indonesia.',
  'Elevate your workforce competence and ensure leak-free operations with our comprehensive Mechanical Joint Integrity (MJI) training and certification programs. Aligned with international ECITB Global standards, our courses cover theoretical principles, hands-on practical training, and technical testing (Stage 1 to Stage 3) across Indonesia.',
  NULL,
  NULL,
  NULL,
  'ECITB Global MJI / TMJI',
  '["Theoretical principles and hands-on practical training", "Technical testing from Stage 1 to Stage 3", "Mechanical joint integrity training across Indonesia"]',
  '["MJI-01: Mechanical Joint Integrity First Principles", "MJI-10 / TMJI 10: Hand Torqued Flange Bolted Connections", "MJI-11 / TMJI 11: Hand Torqued Clamp Connectors", "MJI-18 / TMJI 18: Hydraulically Tensioned Bolted Connections", "MJI-19 / TMJI 19: Hydraulically Torqued Bolted Connections", "MJI-20 / TMJI 20: Hydraulically Torqued Clamp Connectors"]',
  '/images/ecitb-training-1.jpg',
  '["/images/ecitb-training-1.jpg", "/images/ecitb-training-2.jpg", "/images/ecitb-training-3.jpg"]',
  NULL,
  TRUE
);

INSERT INTO projects (
  title, client_sector, service_type, location, year, summary, deliverables, image_url, is_featured
) VALUES
(
  'PLIDCO S+S Clamp Refurbishment - MEDCO',
  'Oil & Gas',
  'Clamp Refurbishment',
  'PJS Workshop Jakarta',
  '2023',
  'Full workshop refurbishment of PLIDCO S+S 8" MAOP 1000 PSIG and PLIDCO S+S 12" MAOP 1000 PSIG, existing MEDCO PENINGGALAN SITE emergency repair clamps including sandblasting, painting, elastomer seal replacement, and new bolting.',
  '["Sandblasting and Painting", "Elastomer Seal Replacement", "New Bolting"]',
  'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1000&q=80',
  TRUE
),
(
  'PLIDCO S+S Clamp Refurbishment - PERTAGAS',
  'Oil & Gas',
  'Clamp Refurbishment',
  'PJS Workshop Jakarta',
  '2024',
  'Full workshop refurbishment of PLIDCO S+S 6", 10", 14", 18", 12", 22", 24", and 20" MAOP 1000 PSIG, existing PERTAGAS emergency repair clamps including sandblasting, painting, elastomer seal replacement, and new bolting.',
  '["Sandblasting and Painting", "Elastomer Seal Replacement", "New Bolting"]',
  'https://images.unsplash.com/photo-1581094271901-8022df4466f9?auto=format&fit=crop&w=1000&q=80',
  TRUE
),
(
  'PLIDCO S+S Clamp Refurbishment - TGI',
  'Oil & Gas',
  'Clamp Refurbishment',
  'PJS Workshop Jakarta',
  '2025',
  'Full workshop refurbishment of PLIDCO S+S 28" MAOP 1500 PSIG, existing TGI emergency repair clamps including sandblasting, painting, elastomer seal replacement, and new bolting.',
  '["Sandblasting and Painting", "Elastomer Seal Replacement", "New Bolting"]',
  'https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1000&q=80',
  TRUE
),
(
  'PLIDCO Split Sleeve Supply - PHE Jambi Merang',
  'Oil & Gas',
  'Clamp Supply',
  'Sungai Kenawang, Jambi',
  '2023',
  'Supply PLIDCO Clamp Split Sleeve 6", 8", 12", and 16", MAOP 1500 Psi for emergency stock pipe clamp maintenance - PHE Jambi Merang.',
  '["PLIDCO Clamp Split Sleeve", "MAOP 1500 Psi", "Emergency Stock Supply"]',
  'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=1000&q=80',
  TRUE
),
(
  'PLIDCO Bellied Split Sleeve & Ring Supply - TGI',
  'Oil & Gas',
  'Clamp Supply',
  'Jambi, Pekanbaru, Batam',
  '2024',
  'Supply PLIDCO Clamp Bellied Split+Sleeve and Clamp+Ring 28", MAOP 1500 Psi, for emergency stock pipe clamp maintenance - PT. Transportasi Gas Indonesia (TGI).',
  '["Bellied Split Sleeve", "Clamp Ring", "MAOP 1500 Psi"]',
  'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1000&q=80',
  TRUE
),
(
  'PLIDCO Repair Ring Supply - ExxonMobil Cepu',
  'Oil & Gas',
  'Clamp Supply',
  'Bojonegoro',
  '2025',
  'Supply PLIDCO Clamp Repair Ring 2", 3", 4", 6", 8", 10", 12", 14", 16", 18", 20", 24", and 26" for emergency stock pipe clamp maintenance - ExxonMobil Cepu Limited.',
  '["Repair Ring Sizes 2 inch to 26 inch", "Emergency Stock Supply", "ExxonMobil Cepu Limited"]',
  'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1000&q=80',
  TRUE
),
(
  'TEXSTEAM 5001 Chemical Injection Pump Supply - PERTAGAS',
  'Oil & Gas',
  'Chemical Injection Pumps',
  'West Java',
  '2023',
  'Supply TEXSTEAM Chemical Injection Pump 5001 series with spare parts for PERTAGAS.',
  '["TEXSTEAM 5001 Series", "Complete Spare Parts Package"]',
  'https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1000&q=80',
  TRUE
),
(
  'TEXSTEAM 4300 & 5000 Pump Supply - EMP Group',
  'Oil & Gas',
  'Chemical Injection Pumps',
  'Pulau Padang, Riau',
  '2024',
  'Supply TEXSTEAM Chemical Injection Pump 4300 and 5000 series for PT. Imbang Tata Alam (EMP Group).',
  '["TEXSTEAM 4300 Series", "TEXSTEAM 5000 Series"]',
  'https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1000&q=80',
  TRUE
),
(
  'TEXSTEAM Spare Parts Supply - PHEONWJ',
  'Oil & Gas',
  'Chemical Injection Pumps',
  'Jakarta',
  '2025',
  'Supply TEXSTEAM spare parts for 3700, 4300, and 5000 series for PHEONWJ.',
  '["3700 Series Spare Parts", "4300 Series Spare Parts", "5000 Series Spare Parts"]',
  'https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1000&q=80',
  TRUE
),
(
  'PLIDCO Split Sleeve Supply - Medco Power',
  'Power Generation',
  'Clamp Supply',
  'Tenayan Raya, Pekanbaru',
  '2023',
  'Supply PLIDCO Clamp Split Sleeve 12", MAOP 1500 Psi for PT. Medco Power Indonesia (PLTGU Riau 275 MW).',
  '["PLIDCO Clamp Split Sleeve 12 inch", "MAOP 1500 Psi"]',
  'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1000&q=80',
  TRUE
),
(
  'Hydraulic Torque Wrench Rental - PAXOCEAN',
  'Shipyard',
  'Rental',
  'Batam, Kepulauan Riau',
  '2023 ~ Present',
  'Rental hydraulic torque wrench for shipyard builder - PAXOCEAN Group.',
  '["Hydraulic Torque Wrench Rental", "Shipyard Technical Support"]',
  'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1000&q=80',
  TRUE
),
(
  'ECITB-Standard Training & Technical Testing (MJI / TMJI)',
  'Training',
  'ECITB',
  'Batam, Kepulauan Riau',
  '2023 ~ Present',
  'Personnel and group ECITB-standard MJI / TMJI training for PAXOCEAN, WASCO, GLOBALINDO, MCDERMOTT, SANPIO, and TGI.',
  '["PAXOCEAN", "WASCO", "GLOBALINDO", "MCDERMOTT", "SANPIO", "TGI"]',
  '/images/ecitb-project-training.jpg',
  TRUE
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
