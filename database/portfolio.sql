-- Portfolio Database Schema & Seed Data for Gideon Raj
-- Database: portfolio

CREATE DATABASE IF NOT EXISTS `portfolio` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `portfolio`;

-- 1. Admins Table
DROP TABLE IF EXISTS `admins`;
CREATE TABLE `admins` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(150) NOT NULL UNIQUE,
  `password_hash` VARCHAR(255) NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_admin_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Site & SEO Settings Table
DROP TABLE IF EXISTS `site_settings`;
CREATE TABLE `site_settings` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `site_name` VARCHAR(150) NOT NULL DEFAULT 'Gideon Raj — Software Developer Portfolio',
  `tagline` VARCHAR(255) NOT NULL DEFAULT 'Turning Ideas Into Digital Experiences.',
  `meta_description` TEXT NULL,
  `meta_keywords` VARCHAR(255) NULL,
  `author_name` VARCHAR(100) NOT NULL DEFAULT 'Gideon Raj',
  `contact_email` VARCHAR(150) NOT NULL DEFAULT 'gideongideon909@gmail.com',
  `github_url` VARCHAR(255) NULL DEFAULT 'https://github.com/Gideonraj',
  `linkedin_url` VARCHAR(255) NULL DEFAULT 'https://linkedin.com',
  `resume_url` VARCHAR(255) NULL DEFAULT '/Portfolie/backend/uploads/profile/Gideon_Raj_Resume.pdf',
  `is_maintenance` TINYINT(1) NOT NULL DEFAULT 0,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Profile Table
DROP TABLE IF EXISTS `profile`;
CREATE TABLE `profile` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `role` VARCHAR(150) NOT NULL,
  `tagline` VARCHAR(255) DEFAULT NULL,
  `about` TEXT DEFAULT NULL,
  `profile_image` VARCHAR(255) DEFAULT NULL,
  `resume_path` VARCHAR(255) DEFAULT NULL,
  `email` VARCHAR(150) DEFAULT NULL,
  `github_url` VARCHAR(255) DEFAULT NULL,
  `linkedin_url` VARCHAR(255) DEFAULT NULL,
  `location` VARCHAR(150) DEFAULT NULL,
  `availability` VARCHAR(100) DEFAULT 'OPEN TO INTERNSHIPS & FULL-TIME OPPORTUNITIES',
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Hero Section Table
DROP TABLE IF EXISTS `hero`;
CREATE TABLE `hero` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `badge_text` VARCHAR(150) NOT NULL DEFAULT 'OPEN TO INTERNSHIPS & FULL-TIME OPPORTUNITIES',
  `greeting` VARCHAR(100) NOT NULL DEFAULT 'Hello, I\'m Gideon Raj',
  `headline` VARCHAR(255) NOT NULL DEFAULT 'Turning Ideas Into Digital Experiences.',
  `subheadline` TEXT NOT NULL,
  `primary_cta_text` VARCHAR(50) NOT NULL DEFAULT 'Explore My Projects',
  `primary_cta_link` VARCHAR(100) NOT NULL DEFAULT '#projects',
  `secondary_cta_text` VARCHAR(50) NOT NULL DEFAULT 'Contact Me',
  `secondary_cta_link` VARCHAR(100) NOT NULL DEFAULT '#contact',
  `resume_button_text` VARCHAR(50) NOT NULL DEFAULT 'Download Resume',
  `profile_image` VARCHAR(255) NULL DEFAULT '',
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. About Section Table
DROP TABLE IF EXISTS `about`;
CREATE TABLE `about` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(150) NOT NULL DEFAULT 'Passionate About Technology. Focused on Building.',
  `intro` TEXT NOT NULL,
  `technical_background` TEXT NOT NULL,
  `software_interests` TEXT NOT NULL,
  `career_objectives` TEXT NOT NULL,
  `profile_image` VARCHAR(255) NULL DEFAULT '',
  `opportunity_availability` VARCHAR(150) NOT NULL DEFAULT 'OPEN TO INTERNSHIPS & FULL-TIME OPPORTUNITIES',
  `location` VARCHAR(150) NOT NULL DEFAULT 'Hyderabad, India',
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. Skill Categories Table
DROP TABLE IF EXISTS `skill_categories`;
CREATE TABLE `skill_categories` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(50) NOT NULL UNIQUE,
  `slug` VARCHAR(50) NOT NULL UNIQUE,
  `display_order` INT NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. Skills Table
DROP TABLE IF EXISTS `skills`;
CREATE TABLE `skills` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `category` VARCHAR(50) NOT NULL,
  `category_id` INT NULL,
  `icon` VARCHAR(50) DEFAULT 'Code',
  `proficiency` INT DEFAULT NULL,
  `display_order` INT NOT NULL DEFAULT 0,
  INDEX `idx_skill_category` (`category`),
  INDEX `idx_skill_order` (`display_order`),
  CONSTRAINT `fk_skills_category` FOREIGN KEY (`category_id`) REFERENCES `skill_categories` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. Projects Table
DROP TABLE IF EXISTS `projects`;
CREATE TABLE `projects` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(200) NOT NULL,
  `slug` VARCHAR(220) NOT NULL UNIQUE,
  `description` TEXT NOT NULL,
  `long_description` TEXT DEFAULT NULL,
  `image` VARCHAR(255) DEFAULT NULL,
  `tech_stack` VARCHAR(255) DEFAULT NULL,
  `github_url` VARCHAR(255) DEFAULT NULL,
  `live_url` VARCHAR(255) DEFAULT NULL,
  `category` VARCHAR(100) NOT NULL DEFAULT 'Full Stack',
  `featured` TINYINT(1) NOT NULL DEFAULT 0,
  `display_order` INT NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_category` (`category`),
  INDEX `idx_featured` (`featured`),
  INDEX `idx_order` (`display_order`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 9. Experience Table
DROP TABLE IF EXISTS `experience`;
CREATE TABLE `experience` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `organization` VARCHAR(150) NOT NULL,
  `position` VARCHAR(150) NOT NULL,
  `type` VARCHAR(100) NOT NULL DEFAULT 'Virtual Training / Industry Simulation',
  `technologies` VARCHAR(255) NULL,
  `start_date` VARCHAR(50) NOT NULL,
  `end_date` VARCHAR(50) DEFAULT NULL,
  `description` TEXT DEFAULT NULL,
  `currently_working` TINYINT(1) NOT NULL DEFAULT 0,
  `display_order` INT NOT NULL DEFAULT 0,
  INDEX `idx_exp_order` (`display_order`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 10. Education Table
DROP TABLE IF EXISTS `education`;
CREATE TABLE `education` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `institution` VARCHAR(150) NOT NULL,
  `degree` VARCHAR(150) NOT NULL,
  `field` VARCHAR(150) NOT NULL,
  `start_year` VARCHAR(20) DEFAULT NULL,
  `end_year` VARCHAR(20) DEFAULT NULL,
  `description` TEXT DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 11. Certifications Table
DROP TABLE IF EXISTS `certifications`;
CREATE TABLE `certifications` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(150) NOT NULL,
  `organization` VARCHAR(150) NOT NULL,
  `issue_date` VARCHAR(50) DEFAULT NULL,
  `description` TEXT DEFAULT NULL,
  `certificate_image` VARCHAR(255) DEFAULT NULL,
  `credential_url` VARCHAR(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 12. Social Links Table
DROP TABLE IF EXISTS `social_links`;
CREATE TABLE `social_links` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `platform` VARCHAR(50) NOT NULL,
  `url` VARCHAR(255) NOT NULL,
  `icon` VARCHAR(50) NOT NULL,
  `display_order` INT NOT NULL DEFAULT 0,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 13. Messages Table
DROP TABLE IF EXISTS `messages`;
CREATE TABLE `messages` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(150) NOT NULL,
  `subject` VARCHAR(200) NOT NULL,
  `message` TEXT NOT NULL,
  `status` ENUM('unread', 'read') NOT NULL DEFAULT 'unread',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_message_status` (`status`),
  INDEX `idx_message_created` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ===================================================================
-- SEED DATA
-- ===================================================================
INSERT INTO `admins` (`id`, `name`, `email`, `password_hash`) VALUES
(1, 'Portfolio Admin', 'admin@portfolio.local', '$2y$12$cuXowVWKECBE.SWpR44IwuH4mFcEFtjYDSE.os0/n6TslpDVSEHY2'),
(2, 'Gideon Raj', 'gideongideon909@gmail.com', '$2y$12$cuXowVWKECBE.SWpR44IwuH4mFcEFtjYDSE.os0/n6TslpDVSEHY2');

INSERT INTO `site_settings` (`id`, `site_name`, `tagline`, `meta_description`, `meta_keywords`, `author_name`, `contact_email`, `github_url`, `linkedin_url`, `resume_url`, `is_maintenance`)
VALUES (
  1,
  'Gideon Raj — Software Developer Portfolio',
  'Turning Ideas Into Digital Experiences.',
  'Portfolio of Gideon Raj — Software Developer, Web & Mobile Application Developer, and Data Analytics Enthusiast. Experience with React.js, PHP, Laravel, MySQL, Flutter, Dart, and Python.',
  'Gideon Raj, Software Developer, Web Developer, Mobile Developer, Data Analytics, React, PHP, Laravel, MySQL, Flutter, Dart, Python, Tableau, Hyderabad',
  'Gideon Raj',
  'gideongideon909@gmail.com',
  'https://github.com/Gideonraj',
  'https://linkedin.com',
  '/Portfolie/backend/uploads/profile/Gideon_Raj_Resume.pdf',
  0
);

INSERT INTO `profile` (`id`, `name`, `role`, `tagline`, `about`, `profile_image`, `resume_path`, `email`, `github_url`, `linkedin_url`, `location`, `availability`)
VALUES (
  1,
  'Dakkumalla Gideon Raj',
  'Software Developer | Web & Mobile Application Developer | Data Analytics Enthusiast',
  'Turning Ideas Into Digital Experiences.',
  'I am a Software Developer and aspiring Data Analytics professional passionate about building responsive web applications, developing backend systems, creating mobile applications and transforming data into meaningful insights.\n\nWith experience working with React.js, PHP, Laravel, MySQL, Flutter, Dart and Python, I enjoy developing practical digital solutions, exploring new technologies and solving real-world problems.\n\nI am continuously improving my technical skills and looking for opportunities to contribute to real-world projects, collaborate with development teams and grow as a software professional.',
  '/Portfolie/backend/uploads/profile/profile_64650263da6f7efdddf7eeee.jpg',
  '/Portfolie/backend/uploads/profile/Gideon_Raj_Resume.pdf',
  'gideongideon909@gmail.com',
  'https://github.com/Gideonraj',
  'https://linkedin.com',
  'Hyderabad, India',
  'OPEN TO INTERNSHIPS & FULL-TIME OPPORTUNITIES'
);

INSERT INTO `hero` (`id`, `badge_text`, `greeting`, `headline`, `subheadline`, `primary_cta_text`, `primary_cta_link`, `secondary_cta_text`, `secondary_cta_link`, `resume_button_text`, `profile_image`)
VALUES (
  1,
  'OPEN TO INTERNSHIPS & FULL-TIME OPPORTUNITIES',
  'Hello, I\'m Gideon Raj',
  'Turning Ideas Into Digital Experiences.',
  'I build responsive web applications, develop backend solutions, explore mobile technologies and transform data into meaningful insights.',
  'Explore My Projects',
  '#projects',
  'Contact Me',
  '#contact',
  'Download Resume',
  '/Portfolie/backend/uploads/profile/profile_64650263da6f7efdddf7eeee.jpg'
);

INSERT INTO `about` (`id`, `title`, `intro`, `technical_background`, `software_interests`, `career_objectives`, `opportunity_availability`, `location`, `profile_image`)
VALUES (
  1,
  'Passionate About Technology. Focused on Building.',
  'I am a Software Developer and aspiring Data Analytics professional passionate about building responsive web applications, developing backend systems, creating mobile applications and transforming data into meaningful insights.\n\nWith experience working with React.js, PHP, Laravel, MySQL, Flutter, Dart and Python, I enjoy developing practical digital solutions, exploring new technologies and solving real-world problems.\n\nI am continuously improving my technical skills and looking for opportunities to contribute to real-world projects, collaborate with development teams and grow as a software professional.',
  'Pursuing B.Tech in Computer Science & Data Science at Guru Nanak Institutions Technical Campus (JNTUH, 2024 – Present). Hands-on experience building full-stack applications with React.js, PHP MVC, Laravel, and MySQL database architectures, alongside mobile development with Flutter & Dart, and data analytics with Python, Pandas, Tableau, and Exploratory Data Analysis (EDA).',
  'Web Application Development, Backend & API Engineering, Cross-Platform Mobile Apps with Flutter, Data Analytics & Visualization, Exploratory Data Analysis, Predictive Modeling Concepts, and Responsible AI.',
  'Seeking internship and entry-level full-time opportunities in Software Development or Data Analytics to contribute to real-world projects, collaborate with cross-functional engineering teams, and grow as a software professional.',
  'OPEN TO INTERNSHIPS & FULL-TIME OPPORTUNITIES',
  'Hyderabad, India',
  '/Portfolie/backend/uploads/profile/profile_64650263da6f7efdddf7eeee.jpg'
);

INSERT INTO `skill_categories` (`id`, `name`, `slug`, `display_order`) VALUES
(1, 'Programming', 'programming', 1),
(2, 'Frontend', 'frontend', 2),
(3, 'Backend', 'backend', 3),
(4, 'Database', 'database', 4),
(5, 'Mobile', 'mobile', 5),
(6, 'Data Analytics & AI', 'data-analytics-ai', 6),
(7, 'Tools', 'tools', 7);

INSERT INTO `skills` (`name`, `category`, `category_id`, `icon`, `proficiency`, `display_order`) VALUES
('Python', 'Programming', 1, 'FileCode2', NULL, 1),
('JavaScript', 'Programming', 1, 'Code', NULL, 2),
('Dart', 'Programming', 1, 'Code2', NULL, 3),
('React.js', 'Frontend', 2, 'Layers', NULL, 1),
('Vite', 'Frontend', 2, 'Zap', NULL, 2),
('HTML5', 'Frontend', 2, 'FileCode', NULL, 3),
('CSS3', 'Frontend', 2, 'Palette', NULL, 4),
('Tailwind CSS', 'Frontend', 2, 'Brush', NULL, 5),
('PHP', 'Backend', 3, 'Server', NULL, 1),
('Laravel', 'Backend', 3, 'Boxes', NULL, 2),
('REST APIs', 'Backend', 3, 'Cpu', NULL, 3),
('MySQL', 'Database', 4, 'Database', NULL, 1),
('SQL queries', 'Database', 4, 'Table', NULL, 2),
('Database design', 'Database', 4, 'Workflow', NULL, 3),
('Flutter', 'Mobile', 5, 'Smartphone', NULL, 1),
('Dart', 'Mobile', 5, 'Code2', NULL, 2),
('Exploratory Data Analysis', 'Data Analytics & AI', 6, 'LineChart', NULL, 1),
('Data Visualization', 'Data Analytics & AI', 6, 'PieChart', NULL, 2),
('Tableau', 'Data Analytics & AI', 6, 'BarChart3', NULL, 3),
('Excel', 'Data Analytics & AI', 6, 'Sheet', NULL, 4),
('Pandas', 'Data Analytics & AI', 6, 'Binary', NULL, 5),
('GenAI-assisted Analytics', 'Data Analytics & AI', 6, 'Sparkles', NULL, 6),
('Predictive Modeling concepts', 'Data Analytics & AI', 6, 'BrainCircuit', NULL, 7),
('Git', 'Tools', 7, 'GitBranch', NULL, 1),
('GitHub', 'Tools', 7, 'Github', NULL, 2),
('VS Code', 'Tools', 7, 'Terminal', NULL, 3),
('XAMPP', 'Tools', 7, 'HardDrive', NULL, 4);

INSERT INTO `projects` (
  `id`, `title`, `slug`, `description`, `long_description`, `image`, `tech_stack`,
  `github_url`, `live_url`, `category`, `featured`, `display_order`
) VALUES
(
  1,
  'AI Credit Card Delinquency Risk Analysis',
  'ai-credit-card-delinquency-risk-analysis',
  'An AI-powered analytics framework designed to analyze customer delinquency risk, identify important risk indicators, segment customers and develop an AI-assisted collections strategy.',
  'A comprehensive financial risk analytics framework developed using Python. It conducts Exploratory Data Analysis (EDA) on financial datasets, identifies key delinquent indicators, performs customer segmentation, implements predictive risk scoring concepts, and designs an AI-assisted collections workflow with responsible AI fairness considerations.',
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
  'Python, EDA, GenAI, Predictive Modeling, Responsible AI',
  'https://github.com/Gideonraj/ai-credit-card-delinquency-risk-analysis',
  '',
  'Data Analytics & AI',
  1,
  1
),
(
  2,
  'E-Commerce Website',
  'e-commerce-website',
  'A responsive multi-page e-commerce application with product listings, shopping cart and checkout functionality.',
  'An end-to-end e-commerce web platform built with a component-driven React.js frontend, styled with Tailwind CSS, and powered by relational MySQL persistence. Features product catalogs, multi-criteria filtering, cart state management, checkout validation, and responsive mobile layouts.',
  'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1000&q=80',
  'React.js, Tailwind CSS, JavaScript, MySQL',
  'https://github.com/Gideonraj',
  '',
  'Full Stack',
  1,
  2
),
(
  3,
  'To-Do List Web App',
  'todo-list-web-app',
  'Clean and intuitive task management web application with category filtering and local storage persistence.',
  'A responsive client-side task manager engineered in vanilla JavaScript, HTML5, and CSS3. Supports adding, editing, completing, and removing tasks with categorical status filters (All, Active, Completed) and persistent LocalStorage state retention across browser sessions.',
  'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=1000&q=80',
  'HTML, CSS, JavaScript',
  'https://github.com/Gideonraj',
  '',
  'Frontend',
  0,
  3
),
(
  4,
  'Expense Tracker App',
  'expense-tracker-app',
  'Personal finance tracking web application with interactive spending visualizations and category-wise summaries.',
  'An interactive budgeting and finance tracking application developed in React.js utilizing React hooks for centralized state management. Provides income and expense ledgering, category-wise breakdowns, and dynamic monthly spending trends visualized with Chart.js.',
  'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1000&q=80',
  'React.js, JavaScript, CSS, Chart.js',
  'https://github.com/Gideonraj',
  '',
  'Frontend',
  1,
  4
),
(
  5,
  'Financial Data Analysis',
  'financial-data-analysis',
  'Comprehensive financial dataset exploration featuring data cleaning, outlier detection, and Tableau dashboards.',
  'An analytical data pipeline executed using Python, Pandas, and Excel. Performs structured data wrangling, outlier detection, and statistical evaluation of spending and revenue trends, complemented by interactive visual dashboards designed in Tableau.',
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80',
  'Python, Pandas, EDA, Excel, Tableau',
  'https://github.com/Gideonraj',
  '',
  'Data Analytics & AI',
  1,
  5
),
(
  6,
  'Healthcare Data Analysis',
  'healthcare-data-analysis',
  'Exploratory data analysis on healthcare records to evaluate patient outcomes and identify key risk factors.',
  'An analytical investigation into clinical and patient outcome records using Python and Excel. Involves systematic data cleaning, outlier treatment, feature correlation, risk factor identification, and structured summary reporting.',
  'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1000&q=80',
  'Python, EDA, Excel',
  'https://github.com/Gideonraj',
  '',
  'Data Analytics & AI',
  0,
  6
);

INSERT INTO `experience` (
  `id`, `organization`, `position`, `type`, `technologies`,
  `start_date`, `end_date`, `description`, `currently_working`, `display_order`
) VALUES
(
  1,
  'Tata iQ - Tata GenAI Powered Data Analytics',
  'Virtual Training / Industry Simulation',
  'Virtual Training / Industry Simulation',
  'Python, EDA, GenAI, Predictive Modeling, Responsible AI',
  'February 2026',
  'February 2026',
  'Financial Services industry simulation. Performed Exploratory Data Analysis (EDA) on a simulated 10,000+ record financial dataset. Developed GenAI-assisted analytics, evaluated customer delinquency risk factors, constructed a predictive risk scoring framework, designed an agentic collections strategy, and integrated responsible AI fairness principles.',
  0,
  1
),
(
  2,
  'Deloitte Australia - Data Analytics Job Simulation',
  'Forensic Technology Practice Job Simulation',
  'Job Simulation',
  'Excel, Forensic Review, Tableau, Data Visualization',
  'February 2026',
  'February 2026',
  'Forensic Technology Practice simulation. Executed advanced Excel data cleaning, forensic data review, and business dataset analysis. Built interactive Tableau dashboards for stakeholder data visualization and participated in collaborative team-based analytical workflows.',
  0,
  2
);

INSERT INTO `education` (`id`, `institution`, `degree`, `field`, `start_year`, `end_year`, `description`) VALUES
(
  1,
  'Guru Nanak Institutions Technical Campus, JNTUH',
  'B.Tech',
  'Computer Science & Data Science',
  '2024',
  'Present',
  'Undergraduate program focused on Computer Science fundamentals, Data Science, Software Engineering, Algorithms, Web & Mobile Application Development, and Database Systems.'
),
(
  2,
  'Narayana Jr. College',
  'Class XII',
  'Intermediate (MPC)',
  '2022',
  '2024',
  'Senior Secondary Education with specialization in Mathematics, Physics, and Chemistry.'
),
(
  3,
  'Zenas High School',
  'Class X',
  'Secondary School Certificate',
  '2021',
  '2022',
  'Secondary School Certificate with strong academic foundation in Mathematics and Physical Sciences.'
);

INSERT INTO `certifications` (`id`, `title`, `organization`, `issue_date`, `description`, `certificate_image`, `credential_url`) VALUES
(
  1,
  'Tata GenAI Powered Data Analytics',
  'Tata iQ',
  'February 2026',
  'Industry virtual training program in financial services analytics, GenAI-powered delinquency risk evaluation, predictive scoring, and responsible AI.',
  NULL,
  ''
),
(
  2,
  'Data Analytics Job Simulation',
  'Deloitte Australia',
  'February 2026',
  'Forensic Technology Practice job simulation covering Excel forensic data cleaning, business analytics, and interactive Tableau dashboards.',
  NULL,
  ''
);

INSERT INTO `social_links` (`id`, `platform`, `url`, `icon`, `display_order`, `is_active`) VALUES
(1, 'GitHub', 'https://github.com/Gideonraj', 'Github', 1, 1),
(2, 'LinkedIn', 'https://linkedin.com', 'Linkedin', 2, 1),
(3, 'Email', 'mailto:gideongideon909@gmail.com', 'Mail', 3, 1);
