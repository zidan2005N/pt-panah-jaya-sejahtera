-- Database Schema for PT. Panah Jaya Sejahtera
-- Compatible with MySQL 8.0+ / MariaDB

CREATE DATABASE IF NOT EXISTS pjs_website
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE pjs_website;

-- 1. Products Catalog Table
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(120) NOT NULL UNIQUE,
  name VARCHAR(180) NOT NULL,
  category ENUM(
    'Repair Clamps',
    'Split Sleeves',
    'Encapsulation Systems',
    'Chemical Injection Pumps'
  ) NOT NULL,
  sub_category VARCHAR(120) DEFAULT NULL,
  short_description TEXT NOT NULL,
  full_description TEXT NOT NULL,
  pressure_rating VARCHAR(120) DEFAULT NULL,
  size_range VARCHAR(120) DEFAULT NULL,
  temperature_range VARCHAR(120) DEFAULT NULL,
  standards VARCHAR(180) DEFAULT NULL,
  applications JSON DEFAULT NULL,
  features JSON DEFAULT NULL,
  image_url VARCHAR(500) DEFAULT NULL,
  datasheet_url VARCHAR(500) DEFAULT NULL,
  is_featured BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 2. Projects Portfolio Table
CREATE TABLE IF NOT EXISTS projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  client_sector VARCHAR(120) NOT NULL,
  service_type VARCHAR(120) NOT NULL,
  location VARCHAR(150) NOT NULL,
  year VARCHAR(10) NOT NULL,
  summary TEXT NOT NULL,
  deliverables JSON DEFAULT NULL,
  image_url VARCHAR(500) DEFAULT NULL,
  datasheet_url VARCHAR(500) DEFAULT NULL,
  is_featured BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Download Center Documents Table
CREATE TABLE IF NOT EXISTS downloads (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(180) NOT NULL,
  category VARCHAR(100) NOT NULL,
  description TEXT NOT NULL,
  file_name VARCHAR(180) NOT NULL,
  file_url VARCHAR(500) NOT NULL,
  file_size VARCHAR(40) NOT NULL,
  version VARCHAR(30) DEFAULT 'v1.0',
  download_count INT DEFAULT 0,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 4. Client Inquiries / Request For Quotation (RFQ) Table
CREATE TABLE IF NOT EXISTS inquiries (
  id INT AUTO_INCREMENT PRIMARY KEY,
  inquiry_code VARCHAR(40) NOT NULL UNIQUE,
  company_name VARCHAR(180) NOT NULL,
  contact_person VARCHAR(150) NOT NULL,
  email VARCHAR(150) NOT NULL,
  phone VARCHAR(60) DEFAULT NULL,
  industry VARCHAR(100) DEFAULT NULL,
  service_interest VARCHAR(150) DEFAULT NULL,
  product_reference VARCHAR(180) DEFAULT NULL,
  urgency ENUM('Normal', 'Planned Turnaround', 'Emergency 24/7') DEFAULT 'Normal',
  message TEXT NOT NULL,
  status ENUM('New', 'Reviewed', 'Quoted', 'Closed') DEFAULT 'New',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
