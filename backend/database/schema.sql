-- ===================================================================
-- DATABASE SCHEMA: Premium Dynamic Software Developer Portfolio
-- Engine: InnoDB, Charset: utf8mb4, Collation: utf8mb4_unicode_ci
-- Runs against the active database configured in .env
-- ===================================================================

-- 1. Admins Table
CREATE TABLE IF NOT EXISTS `admins` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(150) NOT NULL UNIQUE,
  `password_hash` VARCHAR(255) NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Site & SEO Settings Table
CREATE TABLE IF NOT EXISTS `site_settings` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `site_name` VARCHAR(150) NOT NULL DEFAULT 'Gideon K. Portfolio',
  `tagline` VARCHAR(255) NOT NULL DEFAULT 'Building Digital Experiences Through Code & Creativity.',
  `meta_description` TEXT NULL,
  `meta_keywords` VARCHAR(255) NULL DEFAULT 'Software Developer, React, PHP, MySQL, Full-Stack, Portfolio',
  `author_name` VARCHAR(100) NOT NULL DEFAULT 'Gideon K.',
  `contact_email` VARCHAR(150) NOT NULL DEFAULT 'gideon.dev@example.com',
  `github_url` VARCHAR(255) NULL DEFAULT 'https://github.com',
  `linkedin_url` VARCHAR(255) NULL DEFAULT 'https://linkedin.com',
  `resume_url` VARCHAR(255) NULL DEFAULT '',
  `is_maintenance` TINYINT(1) NOT NULL DEFAULT 0,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2b. Profile Table
CREATE TABLE IF NOT EXISTS `profile` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(150) NOT NULL,
  `role` VARCHAR(255) NOT NULL,
  `tagline` VARCHAR(255) NULL,
  `about` TEXT NULL,
  `profile_image` VARCHAR(255) NULL DEFAULT '',
  `resume_path` VARCHAR(255) NULL DEFAULT '',
  `email` VARCHAR(150) NULL,
  `github_url` VARCHAR(255) NULL,
  `linkedin_url` VARCHAR(255) NULL,
  `location` VARCHAR(150) NULL,
  `availability` VARCHAR(150) NULL,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Hero Section Table
CREATE TABLE IF NOT EXISTS `hero` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `badge_text` VARCHAR(150) NOT NULL DEFAULT 'Open to Internship & Full-Time Opportunities',
  `greeting` VARCHAR(100) NOT NULL DEFAULT 'Hello, I\'m a Software Developer',
  `headline` VARCHAR(255) NOT NULL DEFAULT 'Building Digital Experiences Through Code & Creativity.',
  `subheadline` TEXT NOT NULL,
  `primary_cta_text` VARCHAR(50) NOT NULL DEFAULT 'View Projects',
  `primary_cta_link` VARCHAR(100) NOT NULL DEFAULT '#projects',
  `secondary_cta_text` VARCHAR(50) NOT NULL DEFAULT 'Contact Me',
  `secondary_cta_link` VARCHAR(100) NOT NULL DEFAULT '#contact',
  `resume_button_text` VARCHAR(50) NOT NULL DEFAULT 'Download Resume',
  `profile_image` VARCHAR(255) NULL DEFAULT '',
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. About Section Table
CREATE TABLE IF NOT EXISTS `about` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(150) NOT NULL DEFAULT 'About Me',
  `intro` TEXT NOT NULL,
  `technical_background` TEXT NOT NULL,
  `software_interests` TEXT NOT NULL,
  `career_objectives` TEXT NOT NULL,
  `profile_image` VARCHAR(255) NULL DEFAULT '',
  `opportunity_availability` VARCHAR(150) NOT NULL DEFAULT 'Available for Full-Time & High-Impact Consulting',
  `location` VARCHAR(150) NOT NULL DEFAULT 'Kolkata, India (Remote & Worldwide)',
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Skill Categories Table
CREATE TABLE IF NOT EXISTS `skill_categories` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(50) NOT NULL UNIQUE,
  `slug` VARCHAR(50) NOT NULL UNIQUE,
  `display_order` INT NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. Skills Table
CREATE TABLE IF NOT EXISTS `skills` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `category` VARCHAR(50) NOT NULL,
  `category_id` INT NULL,
  `icon` VARCHAR(50) DEFAULT 'Code',
  `proficiency` INT DEFAULT 90,
  `display_order` INT NOT NULL DEFAULT 0,
  INDEX idx_category (`category`),
  INDEX idx_display_order (`display_order`),
  CONSTRAINT fk_skills_category FOREIGN KEY (`category_id`) REFERENCES `skill_categories` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. Projects Table
CREATE TABLE IF NOT EXISTS `projects` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(200) NOT NULL,
  `slug` VARCHAR(220) NOT NULL UNIQUE,
  `description` TEXT NOT NULL,
  `long_description` TEXT NULL,
  `image` VARCHAR(255) NULL,
  `tech_stack` VARCHAR(255) NULL,
  `github_url` VARCHAR(255) NULL,
  `live_url` VARCHAR(255) NULL,
  `category` VARCHAR(100) NOT NULL DEFAULT 'Full Stack',
  `featured` TINYINT(1) NOT NULL DEFAULT 0,
  `display_order` INT NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_featured (`featured`),
  INDEX idx_category (`category`),
  INDEX idx_display_order (`display_order`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. Project Technologies Table (Pivot/Relational)
CREATE TABLE IF NOT EXISTS `project_technologies` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `project_id` INT NOT NULL,
  `tech_name` VARCHAR(50) NOT NULL,
  INDEX idx_project (`project_id`),
  CONSTRAINT fk_project_tech FOREIGN KEY (`project_id`) REFERENCES `projects` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 9. Experience Table
CREATE TABLE IF NOT EXISTS `experience` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `organization` VARCHAR(150) NOT NULL,
  `position` VARCHAR(150) NOT NULL,
  `type` VARCHAR(100) NOT NULL DEFAULT 'Virtual Training / Industry Simulation',
  `technologies` VARCHAR(255) NULL,
  `start_date` VARCHAR(50) NOT NULL,
  `end_date` VARCHAR(50) NULL,
  `description` TEXT NULL,
  `currently_working` TINYINT(1) NOT NULL DEFAULT 0,
  `display_order` INT NOT NULL DEFAULT 0,
  INDEX idx_display_order (`display_order`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 10. Education Table
CREATE TABLE IF NOT EXISTS `education` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `institution` VARCHAR(150) NOT NULL,
  `degree` VARCHAR(150) NOT NULL,
  `field` VARCHAR(150) NOT NULL,
  `start_year` VARCHAR(20) NULL,
  `end_year` VARCHAR(20) NULL,
  `description` TEXT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 11. Certifications Table
CREATE TABLE IF NOT EXISTS `certifications` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(150) NOT NULL,
  `organization` VARCHAR(150) NOT NULL,
  `issue_date` VARCHAR(50) NULL,
  `description` TEXT NULL,
  `certificate_image` VARCHAR(255) NULL,
  `credential_url` VARCHAR(255) NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 12. Social Links Table
CREATE TABLE IF NOT EXISTS `social_links` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `platform` VARCHAR(50) NOT NULL,
  `url` VARCHAR(255) NOT NULL,
  `icon` VARCHAR(50) DEFAULT 'Globe',
  `display_order` INT NOT NULL DEFAULT 0,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 13. Contact Messages Table
CREATE TABLE IF NOT EXISTS `messages` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(150) NOT NULL,
  `subject` VARCHAR(200) NOT NULL,
  `message` TEXT NOT NULL,
  `status` ENUM('unread', 'read') NOT NULL DEFAULT 'unread',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_status (`status`),
  INDEX idx_created_at (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Legacy View Aliases for Complete Compatibility
CREATE OR REPLACE VIEW `experiences` AS SELECT * FROM `experience`;
CREATE OR REPLACE VIEW `contact_messages` AS SELECT * FROM `messages`;
