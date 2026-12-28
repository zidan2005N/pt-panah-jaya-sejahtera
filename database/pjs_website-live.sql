-- MySQL dump 10.13  Distrib 8.0.30, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: pjs_website
-- ------------------------------------------------------
-- Server version	8.0.30

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Current Database: `pjs_website`
--

CREATE DATABASE /*!32312 IF NOT EXISTS*/ `pjs_website` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;

USE `pjs_website`;

--
-- Table structure for table `downloads`
--

DROP TABLE IF EXISTS `downloads`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `downloads` (
  `id` int NOT NULL AUTO_INCREMENT,
  `title` varchar(180) COLLATE utf8mb4_unicode_ci NOT NULL,
  `category` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `file_name` varchar(180) COLLATE utf8mb4_unicode_ci NOT NULL,
  `file_url` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `file_size` varchar(40) COLLATE utf8mb4_unicode_ci NOT NULL,
  `version` varchar(30) COLLATE utf8mb4_unicode_ci DEFAULT 'v1.0',
  `download_count` int DEFAULT '0',
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `downloads`
--

LOCK TABLES `downloads` WRITE;
/*!40000 ALTER TABLE `downloads` DISABLE KEYS */;
INSERT INTO `downloads` VALUES (1,'PT. Panah Jaya Sejahtera — Company Profile','Company Profile','Comprehensive overview of PJS corporate capabilities, pipeline integrity services, chemical injection pump portfolio, QA/QC standards, and industry coverage.','PJS_Company_Profile_2026.html','/docs/PJS_Company_Profile_2026.html','1.8 MB (Printable PDF)','v2026.1',142,'2026-12-28 04:41:40'),(2,'Pipeline Repair & Chemical Injection Product Catalog','Product Catalog','Detailed technical specifications for Emergency Repair Clamps, Split Repair Sleeves, Encapsulation Systems, and API 675 Chemical Injection Pumps.','PJS_Product_Catalog_2026.html','/docs/PJS_Product_Catalog_2026.html','2.4 MB (Printable PDF)','v2026.1',98,'2026-12-28 04:41:40'),(3,'Clamp Refurbishment & Installation Inspection Brochure','Refurbishment Brochure','8-step refurbishment scope of services, elastomer & bolting replacement standards, testing protocols, and inspection deliverables checklist.','PJS_Refurbishment_Inspection_Brochure.html','/docs/PJS_Refurbishment_Inspection_Brochure.html','1.2 MB (Printable PDF)','v2026.1',76,'2026-12-28 04:41:40');
/*!40000 ALTER TABLE `downloads` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `inquiries`
--

DROP TABLE IF EXISTS `inquiries`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `inquiries` (
  `id` int NOT NULL AUTO_INCREMENT,
  `inquiry_code` varchar(40) COLLATE utf8mb4_unicode_ci NOT NULL,
  `company_name` varchar(180) COLLATE utf8mb4_unicode_ci NOT NULL,
  `contact_person` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(60) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `industry` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `service_interest` varchar(150) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `product_reference` varchar(180) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `urgency` enum('Normal','Planned Turnaround','Emergency 24/7') COLLATE utf8mb4_unicode_ci DEFAULT 'Normal',
  `message` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` enum('New','Reviewed','Quoted','Closed') COLLATE utf8mb4_unicode_ci DEFAULT 'New',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `inquiry_code` (`inquiry_code`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `inquiries`
--

LOCK TABLES `inquiries` WRITE;
/*!40000 ALTER TABLE `inquiries` DISABLE KEYS */;
INSERT INTO `inquiries` VALUES (1,'RFQ-2026-001','PT Nusantara Energy Pipeline','Budi Santoso','budi.santoso@nusantaraenergy.co.id','+62 811 9823 4410','Oil & Gas','Clamp Refurbishment','Emergency Pipeline Repair Clamp (18\" ANSI 600)','Planned Turnaround','Mohon penawaran jasa refurbishment dan hydrotest recertification untuk 6 unit clamp 18 inch menjelang turnaround Q2.','Quoted','2026-12-28 04:41:40','2026-12-28 04:41:40'),(2,'RFQ-2026-002','PT Petrokimia Karya Mandiri','Siti Rahmawati','s.rahmawati@petrokimia-km.co.id','+62 812 3400 8891','Petrochemical','Chemical Injection Pumps','Hydraulic Diaphragm High-Pressure Injection Pump','Normal','We require quotation for 2 units API 675 hydraulic diaphragm pump for corrosion inhibitor injection, flow 150 L/h at 85 bar.','New','2026-12-28 04:41:40','2026-12-28 04:41:40');
/*!40000 ALTER TABLE `inquiries` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `products`
--

DROP TABLE IF EXISTS `products`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `products` (
  `id` int NOT NULL AUTO_INCREMENT,
  `slug` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(180) COLLATE utf8mb4_unicode_ci NOT NULL,
  `category` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `sub_category` varchar(120) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `short_description` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `full_description` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `pressure_rating` varchar(120) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `size_range` varchar(120) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `temperature_range` varchar(120) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `standards` varchar(180) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `applications` json DEFAULT NULL,
  `features` json DEFAULT NULL,
  `image_url` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `gallery` json DEFAULT NULL,
  `datasheet_url` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `is_featured` tinyint(1) DEFAULT '1',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `slug` (`slug`)
) ENGINE=InnoDB AUTO_INCREMENT=75 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `products`
--

LOCK TABLES `products` WRITE;
/*!40000 ALTER TABLE `products` DISABLE KEYS */;
INSERT INTO `products` VALUES (1,'emergency-pipeline-repair-clamp','Emergency Pipeline Repair Clamp','Repair Clamps','Emergency Leak Sealing','High-integrity bolted repair clamp designed for rapid leak containment on pressurized oil, gas, and utility pipelines without shutdown.','Engineered for rapid emergency response on offshore and onshore pipelines. Precision-machined split housing with oil- and gas-resistant elastomer seals allows fast installation under live operating pressure, minimizing unplanned downtime and environmental risk.',NULL,NULL,'-29°C to +180°C',NULL,'[\"Pinhole leaks & corrosion defects\", \"Circumferential crack containment\", \"Offshore & onshore live pipelines\", \"Emergency turnaround repair\"]','[\"Hinged or two-piece bolted split design\", \"Viton or other elastomer seals\", \"High-tensile B7/L7 stud bolts with PTFE coating\", \"Hydrostatically tested & full MTR documentation\"]','/images/emergency-clamp-1.jpg','[\"/images/emergency-clamp-1.jpg\", \"/images/emergency-clamp-2.jpg\", \"/images/emergency-clamp-3.jpg\", \"/images/emergency-clamp-4.jpg\", \"/images/emergency-clamp-5.jpg\", \"/images/emergency-clamp-6.jpg\"]',NULL,1,'2026-12-28 04:41:40','2026-12-28 12:51:54'),(2,'custom-engineered-pipeline-accessories','Authorised Refurbishment Service Centre','Repair Clamps','PLIDCO® Authorised Centre','Audited and Authorised PLIDCO Refurbishment Service Center in Indonesia with certified technicians who are fully trained at PLIDCO.','Audited and Authorised PLIDCO Refurbishment Service Center in Indonesia with certified technicians who are fully trained at PLIDCO. Our workshop delivers incoming inspection, dimensional verification, surface preparation, sandblasting & coating, elastomer & hardware replacement, hydrostatic testing, and complete material traceability documentation.',NULL,NULL,'-40°C to +250°C',NULL,'[\"Clamp refurbishment spare parts\", \"Elastomer seal kit replacement\", \"Subsea & sour service bolting\", \"Pipe support & reinforcement saddles\"]','[\"Viton or other elastomer molded seals\", \"Xylan / PTFE coated fasteners\", \"Traceable heat numbers & MTC\", \"Fast emergency fabrication turnaround\"]','/images/refurbishment-1.jpg','[\"/images/refurbishment-cover.jpg\", \"/images/refurbishment-1.jpg\", \"/images/refurbishment-2.jpg\", \"/images/refurbishment-3.jpg\", \"/images/refurbishment-4.jpg\", \"/images/refurbishment-5.jpg\", \"/images/refurbishment-6.jpg\", \"/images/refurbishment-7.jpg\", \"/images/refurbishment-8.jpg\"]',NULL,1,'2026-12-28 04:41:40','2026-12-28 15:32:03'),(3,'texsteam-chemical-injection-pump','Texsteam Chemical Injection Pump','Chemical Injection Pumps','Texsteam™ (TXT) Series','Official Texsteam™ (TXT) pneumatic and electric chemical injection pumps for oil & gas production, wellhead dosing, and pipeline treatment.','Texsteam™ (TXT) positive-displacement chemical injection pumps are industry-proven for reliable metering in upstream oil & gas, gas gathering, and process facilities. Available in gas/air-driven pneumatic and electric motor configurations.',NULL,NULL,'-29°C to +120°C',NULL,'[\"Corrosion & scale inhibitor injection\", \"Methanol & glycol hydrate control\", \"Gas odorization & biocide dosing\", \"Offshore & remote wellhead skids\"]','[\"Gas/air-driven pneumatic & electric drives\", \"Adjustable stroke & variable injection rate\", \"316SS & corrosion-resistant wetted trims\", \"Official Dresser Utility / Texsteam™ Guide PDF\"]','/images/texsteam-logo-hd.png','[\"/images/texsteam-logo-hd.png\", \"/images/texsteam-pump-1.jpg\", \"/images/texsteam-pump-2.jpg\", \"/images/texsteam-pump-3.jpg\", \"/images/texsteam-pump-4.jpg\", \"/images/texsteam-pump-5.jpg\", \"/images/texsteam-pump-6.jpg\", \"/images/texsteam-pump-7.jpg\", \"/images/texsteam-pump-8.jpg\", \"/images/texsteam-pump-9.jpg\", \"/images/texsteam-pump-10.jpg\", \"/images/texsteam-pump-11.jpg\", \"/images/texsteam-pump-12.jpg\", \"/images/texsteam-pump-13.jpg\", \"/images/texsteam-pump-14.jpg\"]','https://www.dresserutility.com/wp-content/uploads/NGS-IPG-0001.pdf',1,'2026-12-28 04:41:40','2026-12-28 13:33:45'),(4,'rental-hydraulic-torque-wrench','Rental Bolting Equipment','Torque Wrench & ECITB','Calibrated Bolting Equipment','Reliable & Calibrated Bolting Equipment Rental','PT Panah Jaya Sejahtera maintains a comprehensive fleet of calibrated bolting equipment—including hydraulic torque wrenches, bolt tensioners, pneumatic, electric, and hand torque tools—ready to support your turnaround, maintenance, and construction projects.',NULL,NULL,NULL,NULL,'[\"Turnaround and shutdown projects\", \"Construction and maintenance activities\", \"Offshore and onshore operations\"]','[\"Equipment Only: Fully inspected and calibrated tools accompanied by valid calibration certificates\", \"Equipment with Certified Operators: Complete bolting execution handled by our ECITB-certified technicians and supervisors\"]','/images/rental-bolting-1.jpg','[\"/images/rental-bolting-1.jpg\", \"/images/rental-bolting-2.jpg\", \"/images/rental-bolting-3.jpg\", \"/images/rental-bolting-4.jpg\", \"/images/rental-bolting-5.jpg\"]',NULL,1,'2026-12-28 04:41:40','2026-12-28 11:00:18'),(5,'ecitb-mechanical-joint-integrity-technician','ECITB-Standard Training & Technical Testing (MJI / TMJI)','Torque Wrench & ECITB','ECITB Global MJI / TMJI','Elevate your workforce competence and ensure leak-free operations with our comprehensive Mechanical Joint Integrity (MJI) training and certification programs. Aligned with international ECITB Global standards, our courses cover theoretical principles, hands-on practical training, and technical testing (Stage 1 to Stage 3) across Indonesia.','Elevate your workforce competence and ensure leak-free operations with our comprehensive Mechanical Joint Integrity (MJI) training and certification programs. Aligned with international ECITB Global standards, our courses cover theoretical principles, hands-on practical training, and technical testing (Stage 1 to Stage 3) across Indonesia.',NULL,NULL,NULL,NULL,'[\"Theoretical principles and hands-on practical training\", \"Technical testing from Stage 1 to Stage 3\", \"Mechanical joint integrity training across Indonesia\"]','[\"MJI-01: Mechanical Joint Integrity First Principles\", \"MJI-10 / TMJI 10: Hand Torqued Flange Bolted Connections\", \"MJI-11 / TMJI 11: Hand Torqued Clamp Connectors\", \"MJI-18 / TMJI 18: Hydraulically Tensioned Bolted Connections\", \"MJI-19 / TMJI 19: Hydraulically Torqued Bolted Connections\", \"MJI-20 / TMJI 20: Hydraulically Torqued Clamp Connectors\"]','/images/ecitb-training-1.jpg','[\"/images/ecitb-training-1.jpg\", \"/images/ecitb-training-2.jpg\", \"/images/ecitb-training-3.jpg\"]',NULL,1,'2026-12-28 04:41:40','2026-12-28 10:21:12');
/*!40000 ALTER TABLE `products` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `projects`
--

DROP TABLE IF EXISTS `projects`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `projects` (
  `id` int NOT NULL AUTO_INCREMENT,
  `title` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL,
  `client_sector` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `service_type` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `location` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `year` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL,
  `summary` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `deliverables` json DEFAULT NULL,
  `image_url` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `gallery` json DEFAULT NULL,
  `datasheet_url` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `is_featured` tinyint(1) DEFAULT '1',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=266 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `projects`
--

LOCK TABLES `projects` WRITE;
/*!40000 ALTER TABLE `projects` DISABLE KEYS */;
INSERT INTO `projects` VALUES (254,'PLIDCO S+S Clamp Refurbishment - MEDCO','Oil & Gas','Clamp Refurbishment','PJS Workshop Jakarta','2023','Full workshop refurbishment of PLIDCO S+S 8\" MAOP 1000 PSIG and PLIDCO S+S 12\" MAOP 1000 PSIG, existing MEDCO PENINGGALAN SITE emergency repair clamps including sandblasting, painting, elastomer seal replacement, and new bolting.','[\"Sandblasting and Painting\", \"Elastomer Seal Replacement\", \"New Bolting\"]','https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1000&q=80',NULL,NULL,1,'2026-12-28 15:32:03'),(255,'PLIDCO S+S Clamp Refurbishment - PERTAGAS','Oil & Gas','Clamp Refurbishment','PJS Workshop Jakarta','2024','Full workshop refurbishment of PLIDCO S+S 6\", 10\", 14\", 18\", 12\", 22\", 24\", and 20\" MAOP 1000 PSIG, existing PERTAGAS emergency repair clamps including sandblasting, painting, elastomer seal replacement, and new bolting.','[\"Sandblasting and Painting\", \"Elastomer Seal Replacement\", \"New Bolting\"]','https://images.unsplash.com/photo-1581094271901-8022df4466f9?auto=format&fit=crop&w=1000&q=80',NULL,NULL,1,'2026-12-28 15:32:03'),(256,'PLIDCO S+S Clamp Refurbishment - TGI','Oil & Gas','Clamp Refurbishment','PJS Workshop Jakarta','2025','Full workshop refurbishment of PLIDCO S+S 28\" MAOP 1500 PSIG, existing TGI emergency repair clamps including sandblasting, painting, elastomer seal replacement, and new bolting.','[\"Sandblasting and Painting\", \"Elastomer Seal Replacement\", \"New Bolting\"]','https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1000&q=80',NULL,NULL,1,'2026-12-28 15:32:03'),(257,'PLIDCO Split Sleeve Supply - PHE Jambi Merang','Oil & Gas','Clamp Supply','Sungai Kenawang, Jambi','2023','Supply PLIDCO Clamp Split Sleeve 6\", 8\", 12\", and 16\", MAOP 1500 Psi for emergency stock pipe clamp maintenance - PHE Jambi Merang.','[\"PLIDCO Clamp Split Sleeve\", \"MAOP 1500 Psi\", \"Emergency Stock Supply\"]','https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=1000&q=80',NULL,NULL,1,'2026-12-28 15:32:03'),(258,'PLIDCO Bellied Split Sleeve & Ring Supply - TGI','Oil & Gas','Clamp Supply','Jambi, Pekanbaru, Batam','2024','Supply PLIDCO Clamp Bellied Split+Sleeve and Clamp+Ring 28\", MAOP 1500 Psi, for emergency stock pipe clamp maintenance - PT. Transportasi Gas Indonesia (TGI).','[\"Bellied Split Sleeve\", \"Clamp Ring\", \"MAOP 1500 Psi\"]','https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1000&q=80',NULL,NULL,1,'2026-12-28 15:32:03'),(259,'PLIDCO Repair Ring Supply - ExxonMobil Cepu','Oil & Gas','Clamp Supply','Bojonegoro','2025','Supply PLIDCO Clamp Repair Ring 2\", 3\", 4\", 6\", 8\", 10\", 12\", 14\", 16\", 18\", 20\", 24\", and 26\" for emergency stock pipe clamp maintenance - ExxonMobil Cepu Limited.','[\"Repair Ring Sizes 2\\\" to 26\\\"\", \"Emergency Stock Supply\", \"ExxonMobil Cepu Limited\"]','https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1000&q=80',NULL,NULL,1,'2026-12-28 15:32:03'),(260,'TEXSTEAM 5001 Chemical Injection Pump Supply - PERTAGAS','Oil & Gas','Chemical Injection Pumps','West Java','2023','Supply TEXSTEAM Chemical Injection Pump 5001 series with spare parts for PERTAGAS.','[\"TEXSTEAM 5001 Series\", \"Complete Spare Parts Package\"]','https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1000&q=80',NULL,NULL,1,'2026-12-28 15:32:03'),(261,'TEXSTEAM 4300 & 5000 Pump Supply - EMP Group','Oil & Gas','Chemical Injection Pumps','Pulau Padang, Riau','2024','Supply TEXSTEAM Chemical Injection Pump 4300 and 5000 series for PT. Imbang Tata Alam (EMP Group).','[\"TEXSTEAM 4300 Series\", \"TEXSTEAM 5000 Series\"]','https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1000&q=80',NULL,NULL,1,'2026-12-28 15:32:03'),(262,'TEXSTEAM Spare Parts Supply - PHEONWJ','Oil & Gas','Chemical Injection Pumps','Jakarta','2025','Supply TEXSTEAM spare parts for 3700, 4300, and 5000 series for PHEONWJ.','[\"3700 Series Spare Parts\", \"4300 Series Spare Parts\", \"5000 Series Spare Parts\"]','https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1000&q=80',NULL,NULL,1,'2026-12-28 15:32:03'),(263,'PLIDCO Split Sleeve Supply - Medco Power','Power Generation','Clamp Supply','Tenayan Raya, Pekanbaru','2023','Supply PLIDCO Clamp Split Sleeve 12\", MAOP 1500 Psi for PT. Medco Power Indonesia (PLTGU Riau 275 MW).','[\"PLIDCO Clamp Split Sleeve 12\\\"\", \"MAOP 1500 Psi\"]','https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1000&q=80',NULL,NULL,1,'2026-12-28 15:32:03'),(264,'Hydraulic Torque Wrench Rental - PAXOCEAN','Shipyard','Rental','Batam, Kepulauan Riau','2023 ~ Present','Rental hydraulic torque wrench for shipyard builder - PAXOCEAN Group.','[\"Hydraulic Torque Wrench Rental\", \"Shipyard Technical Support\"]','https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1000&q=80',NULL,NULL,1,'2026-12-28 15:32:03'),(265,'ECITB-Standard Training & Technical Testing (MJI / TMJI)','Training','ECITB','Batam, Kepulauan Riau','2023 ~ Present','Personnel and group ECITB-standard MJI / TMJI training for PAXOCEAN, WASCO, GLOBALINDO, MCDERMOTT, SANPIO, and TGI.','[\"PAXOCEAN\", \"WASCO\", \"GLOBALINDO\", \"MCDERMOTT\", \"SANPIO\", \"TGI\"]','/images/ecitb-project-training.jpg',NULL,NULL,1,'2026-12-28 15:32:03');
/*!40000 ALTER TABLE `projects` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping events for database 'pjs_website'
--

--
-- Dumping routines for database 'pjs_website'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-28 22:33:36
