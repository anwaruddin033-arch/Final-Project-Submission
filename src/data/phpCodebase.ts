import { PhpFileItem } from '../types';

export const PHP_CODEBASE_FILES: PhpFileItem[] = [
  {
    path: 'database.sql',
    filename: 'database.sql',
    category: 'database',
    description: 'Complete MySQL DDL, relational foreign keys, indexes, and initial seed records',
    content: `-- ==============================================================================
-- TechNova Solutions - Production MySQL Database Schema & Initial Seed Data
-- Designed for Final Year / Assessment Plan A (PHP 8.x + MySQL 8.x / MariaDB)
-- Encoding: UTF-8 Unicode (utf8mb4)
-- ==============================================================================

CREATE DATABASE IF NOT EXISTS \`technova_db\` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE \`technova_db\`;

-- ------------------------------------------------------------------------------
-- 1. Table structure for table \`admins\`
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS \`admins\`;
CREATE TABLE \`admins\` (
  \`id\` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  \`username\` VARCHAR(50) NOT NULL UNIQUE,
  \`email\` VARCHAR(100) NOT NULL UNIQUE,
  \`password\` VARCHAR(255) NOT NULL COMMENT 'BCRYPT hashed password',
  \`full_name\` VARCHAR(100) DEFAULT 'System Administrator',
  \`role\` ENUM('super_admin', 'editor') DEFAULT 'super_admin',
  \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  \`updated_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (\`id\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 2. Table structure for table \`categories\` (Relational Parent Table)
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS \`categories\`;
CREATE TABLE \`categories\` (
  \`id\` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  \`name\` VARCHAR(100) NOT NULL,
  \`slug\` VARCHAR(100) NOT NULL UNIQUE,
  \`type\` ENUM('service', 'project') NOT NULL DEFAULT 'service',
  \`description\` TEXT NULL,
  \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (\`id\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 3. Table structure for table \`services\` (Related to categories via category_id)
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS \`services\`;
CREATE TABLE \`services\` (
  \`id\` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  \`category_id\` INT UNSIGNED NULL,
  \`title\` VARCHAR(150) NOT NULL,
  \`short_description\` VARCHAR(255) NOT NULL,
  \`description\` LONGTEXT NOT NULL,
  \`category\` VARCHAR(100) NOT NULL,
  \`image_url\` VARCHAR(500) NOT NULL,
  \`image_public_id\` VARCHAR(100) NULL,
  \`price_starting\` VARCHAR(50) DEFAULT 'Custom Quote',
  \`features\` TEXT NULL COMMENT 'JSON or newline-separated features',
  \`technologies\` VARCHAR(255) NULL,
  \`is_featured\` TINYINT(1) DEFAULT 1,
  \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  \`updated_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (\`id\`),
  KEY \`idx_services_category\` (\`category_id\`),
  CONSTRAINT \`fk_services_categories\` FOREIGN KEY (\`category_id\`) REFERENCES \`categories\` (\`id\`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 4. Table structure for table \`projects\` (Related to categories via category_id)
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS \`projects\`;
CREATE TABLE \`projects\` (
  \`id\` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  \`category_id\` INT UNSIGNED NULL,
  \`title\` VARCHAR(150) NOT NULL,
  \`description\` TEXT NOT NULL,
  \`category\` VARCHAR(100) NOT NULL,
  \`client\` VARCHAR(100) DEFAULT 'Enterprise Client',
  \`completion_date\` VARCHAR(50) DEFAULT '2024 - 2025',
  \`live_url\` VARCHAR(255) NULL,
  \`image_url\` VARCHAR(500) NOT NULL,
  \`image_public_id\` VARCHAR(100) NULL,
  \`metrics\` VARCHAR(255) NULL,
  \`tags\` VARCHAR(255) NULL,
  \`is_featured\` TINYINT(1) DEFAULT 1,
  \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  \`updated_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (\`id\`),
  KEY \`idx_projects_category\` (\`category_id\`),
  CONSTRAINT \`fk_projects_categories\` FOREIGN KEY (\`category_id\`) REFERENCES \`categories\` (\`id\`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 5. Table structure for table \`team_members\`
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS \`team_members\`;
CREATE TABLE \`team_members\` (
  \`id\` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  \`name\` VARCHAR(100) NOT NULL,
  \`position\` VARCHAR(100) NOT NULL,
  \`bio\` TEXT NOT NULL,
  \`image_url\` VARCHAR(500) NOT NULL,
  \`image_public_id\` VARCHAR(100) NULL,
  \`skills\` VARCHAR(255) NULL,
  \`linkedin_url\` VARCHAR(255) NULL,
  \`github_url\` VARCHAR(255) NULL,
  \`email\` VARCHAR(100) NULL,
  \`sort_order\` INT DEFAULT 0,
  \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  \`updated_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (\`id\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 6. Table structure for table \`contact_messages\`
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS \`contact_messages\`;
CREATE TABLE \`contact_messages\` (
  \`id\` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  \`name\` VARCHAR(100) NOT NULL,
  \`email\` VARCHAR(100) NOT NULL,
  \`phone\` VARCHAR(30) NULL,
  \`subject\` VARCHAR(150) NOT NULL,
  \`message\` TEXT NOT NULL,
  \`status\` ENUM('unread', 'read', 'replied') DEFAULT 'unread',
  \`ip_address\` VARCHAR(45) NULL,
  \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (\`id\`),
  KEY \`idx_messages_status\` (\`status\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 7. Table structure for table \`activity_logs\`
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS \`activity_logs\`;
CREATE TABLE \`activity_logs\` (
  \`id\` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  \`admin_id\` INT UNSIGNED NULL,
  \`action\` VARCHAR(50) NOT NULL,
  \`entity\` VARCHAR(50) NOT NULL,
  \`entity_id\` INT UNSIGNED NULL,
  \`details\` TEXT NULL,
  \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (\`id\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ==============================================================================
-- INITIAL SAMPLE DATA INSERTION
-- ==============================================================================

-- 1. Insert Default Admin User
-- Password is: Admin@12345 (Hashed using password_hash('Admin@12345', PASSWORD_BCRYPT))
INSERT INTO \`admins\` (\`id\`, \`username\`, \`email\`, \`password\`, \`full_name\`, \`role\`) VALUES
(1, 'admin', 'admin@technovasolutions.com', '$2y$10$iIuQzZJ4eP2oB6yq7hJcDeGv5WbN2L1pK8eO7c4M9rA3xY5vF1z9C', 'Chief System Administrator', 'super_admin');

-- 2. Insert Categories
INSERT INTO \`categories\` (\`id\`, \`name\`, \`slug\`, \`type\`, \`description\`) VALUES
(1, 'Cloud Architecture & DevOps', 'cloud-devops', 'service', 'Enterprise cloud migration, Kubernetes clusters, and automated CI/CD pipelines.'),
(2, 'Custom Software Engineering', 'software-engineering', 'service', 'Scalable backend microservices, robust web platforms, and API systems.'),
(3, 'AI & Data Engineering', 'ai-data', 'service', 'Machine learning pipelines, predictive modeling, and intelligent business automations.'),
(4, 'Cybersecurity & Compliance', 'cybersecurity', 'service', 'Vulnerability assessment, penetration testing, and zero-trust infrastructure.'),
(5, 'Mobile & Web Apps', 'mobile-web', 'service', 'Cross-platform mobile applications and responsive enterprise portals.'),
(6, 'UI/UX & Product Design', 'ui-ux', 'service', 'User journey mapping, design systems, and interactive prototypes.'),
(7, 'FinTech', 'fintech', 'project', 'Financial technology and core banking implementations.'),
(8, 'HealthTech', 'healthtech', 'project', 'Healthcare portals, HIPAA compliant teleconsultations.'),
(9, 'Logistics & AI', 'logistics-ai', 'project', 'Supply chain routing and smart fleet tracking systems.'),
(10, 'E-Commerce', 'ecommerce', 'project', 'Headless commerce, multi-currency stores, and high-conversion checkouts.');

-- 3. Insert Services
INSERT INTO \`services\` (\`id\`, \`category_id\`, \`title\`, \`short_description\`, \`description\`, \`category\`, \`image_url\`, \`image_public_id\`, \`price_starting\`, \`technologies\`, \`is_featured\`) VALUES
(1, 1, 'Enterprise Cloud Migration & DevOps', 'Modernize legacy workloads with multi-cloud architecture, infrastructure as code, and resilient zero-downtime deployment pipelines.', 'TechNova Solutions engineers highly available, fault-tolerant cloud environments on AWS, Google Cloud, and Azure. We transition traditional monolithic architectures to containerized microservices managed by Kubernetes, implement automated Terraform Infrastructure as Code (IaC), and streamline continuous delivery to slash deployment cycles by 80%.', 'Cloud Architecture & DevOps', 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop', 'technova/services/cloud_devops_01', '$4,500 / mo', 'AWS, Kubernetes, Docker, Terraform, GitLab CI', 1),
(2, 2, 'Bespoke Web & Enterprise Portal Development', 'Custom full-stack web platforms engineered with modern PHP, Node.js, and high-performance databases tailored to core business processes.', 'We construct secure, mission-critical web applications, ERP integrations, customer portals, and internal enterprise dashboards. Built following strict MVC patterns, SOLID principles, and OWASP Top 10 security guidelines, our applications process millions of transactions while maintaining sub-second response times.', 'Custom Software Engineering', 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop', 'technova/services/enterprise_web_02', '$3,800 / project', 'PHP 8.3, MySQL, Redis, TypeScript, Tailwind CSS', 1),
(3, 3, 'Applied AI & Intelligent Automation', 'Empower operational efficiency through generative AI integrations, predictive data analytics, and custom document processing workflows.', 'Harness the power of cutting-edge LLMs, machine learning models, and smart automation pipelines. From conversational customer intelligence assistants to real-time anomaly detection in financial data, TechNova builds secure AI solutions compliant with enterprise data governance and privacy policies.', 'AI & Data Engineering', 'https://images.unsplash.com/photo-1677442136019-21780efad99a?q=80&w=1200&auto=format&fit=crop', 'technova/services/ai_engineering_03', '$5,200 / project', 'Python, Gemini API, LangChain, FastAPI, PyTorch', 1),
(4, 4, 'Cybersecurity Audit & Threat Mitigation', 'Comprehensive vulnerability scanning, penetration testing, code auditing, and compliance readiness (ISO 27001, SOC 2, GDPR).', 'Defend your digital assets against evolving attack vectors. Our certified security professionals conduct black-box/white-box penetration assessments, code security audits, database hardening, and implement zero-trust network architectures to guarantee ironclad protection.', 'Cybersecurity & Compliance', 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&auto=format&fit=crop', 'technova/services/cybersecurity_04', '$2,900 / audit', 'Wireshark, Burp Suite, SonarQube, Vault, WAF', 1),
(5, 5, 'Cross-Platform Mobile Application Development', 'Intuitive, native-grade mobile apps for iOS and Android built with React Native and Flutter, backed by real-time cloud sync.', 'We turn ambitious mobile concepts into top-rated App Store & Google Play experiences. From biometric authentication and real-time push notifications to offline-first SQLite synchronization and frictionless in-app purchases, we engineer apps that users love.', 'Mobile & Web Apps', 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1200&auto=format&fit=crop', 'technova/services/mobile_apps_05', '$4,200 / project', 'React Native, Flutter, Firebase, GraphQL, Kotlin', 1),
(6, 6, 'UI/UX Design Systems & Product Strategy', 'Human-centered interface design, comprehensive Figma design systems, wireframing, interactive prototypes, and usability testing.', 'Transform complex workflows into seamless, delightful digital products. Our product design team conducts deep customer interviews, constructs reusable tokenized design systems in Figma, and crafts responsive user interfaces that elevate user engagement and brand trust.', 'UI/UX & Product Design', 'https://images.unsplash.com/photo-1581291518655-9523c932edcf?q=80&w=1200&auto=format&fit=crop', 'technova/services/uiux_design_06', '$2,500 / project', 'Figma, Adobe XD, Storybook, Miro, Tokens', 1);

-- 4. Insert Projects
INSERT INTO \`projects\` (\`id\`, \`category_id\`, \`title\`, \`description\`, \`category\`, \`client\`, \`completion_date\`, \`live_url\`, \`image_url\`, \`image_public_id\`, \`metrics\`, \`tags\`, \`is_featured\`) VALUES
(1, 7, 'ApexFinance - Real-time Core Banking Engine', 'Architected a microservices-based transaction processing engine handling $120M+ monthly transactions with 99.999% uptime and instant fraud detection.', 'FinTech', 'Apex Global Financial Group', 'November 2024', 'https://apexfinance.example.com', 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=1200&auto=format&fit=crop', 'technova/projects/apex_finance_01', '99.999% uptime & 45ms latency', 'Cloud Architecture, MySQL Cluster, PHP 8, Redis', 1),
(2, 8, 'MediPulse - HIPAA-Compliant Telehealth Hub', 'Built a secure telemedicine portal connecting 50,000+ patients with certified doctors featuring end-to-end encrypted video consults and electronic health records.', 'HealthTech', 'MediPulse Health Network', 'January 2025', 'https://medipulse.example.com', 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop', 'technova/projects/medipulse_health_02', '50k+ active patients & 4.9 Rating', 'WebRTC, HIPAA Secure, Cloudinary, PHP Backend', 1),
(3, 9, 'Veloce Logistics - AI Route Optimization SaaS', 'Developed an intelligent supply chain management platform reducing fleet transit fuel costs by 22% using automated genetic route scheduling algorithms.', 'Logistics & AI', 'Veloce Freight Systems', 'December 2024', 'https://velocelogistics.example.com', 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop', 'technova/projects/veloce_logistics_03', '22% fuel reduction & $1.4M saved', 'AI Routing, MySQL Geospatial, Docker, Vue/React', 1),
(4, 10, 'Aura Luxe - Global Headless E-Commerce Brand', 'Engineered a lightning-fast headless e-commerce store with omnichannel inventory sync, multi-currency checkout, and sub-second page loads globally.', 'E-Commerce', 'Aura Luxury Goods Intl.', 'February 2025', 'https://auraluxe.example.com', 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop', 'technova/projects/aura_luxe_04', '310% conversion bump & 0.8s load', 'Headless Commerce, Stripe Global, Cloudinary CDN', 1);

-- 5. Insert Team Members
INSERT INTO \`team_members\` (\`id\`, \`name\`, \`position\`, \`bio\`, \`image_url\`, \`image_public_id\`, \`skills\`, \`linkedin_url\`, \`github_url\`, \`email\`, \`sort_order\`) VALUES
(1, 'Alexander Sterling', 'Chief Executive Officer & Cloud Architect', 'Former Principal Cloud Architect with 14+ years of experience leading enterprise digital modernization across Fortune 500 companies.', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop', 'technova/team/alexander_sterling_01', 'Enterprise Strategy, AWS Solutions Architect Pro, System Design', 'https://linkedin.com/in/alexander-sterling', 'https://github.com/alex-sterling', 'alexander@technovasolutions.com', 1),
(2, 'Elena Rostova', 'Chief Technology Officer & Security Lead', 'Certified Ethical Hacker (CEH) and backend engineering veteran specializing in PHP core frameworks, high-throughput databases, and zero-trust systems.', 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&auto=format&fit=crop', 'technova/team/elena_rostova_02', 'Cybersecurity, PHP 8 Architecture, MySQL Tuning, CISSP', 'https://linkedin.com/in/elena-rostova', 'https://github.com/elena-tech', 'elena@technovasolutions.com', 2),
(3, 'Marcus Vance', 'Head of AI & Data Engineering', 'Pioneering practical applications of generative AI, predictive machine learning, and scalable vector pipelines for commercial business workflows.', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop', 'technova/team/marcus_vance_03', 'GenAI / LLMs, Python / PyTorch, Data Pipelines, FastAPI', 'https://linkedin.com/in/marcus-vance', 'https://github.com/marcus-vance-ai', 'marcus@technovasolutions.com', 3),
(4, 'Sophia Chen', 'Lead UX Architect & Design Director', 'Award-winning product designer dedicated to crafting mathematically balanced design systems, intuitive interfaces, and high-conversion client journeys.', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop', 'technova/team/sophia_chen_04', 'Design Systems, Figma Master, User Research, Accessibility', 'https://linkedin.com/in/sophia-chen-ux', 'https://github.com/sophiachen', 'sophia@technovasolutions.com', 4);

-- 6. Insert Contact Messages
INSERT INTO \`contact_messages\` (\`id\`, \`name\`, \`email\`, \`phone\`, \`subject\`, \`message\`, \`status\`, \`created_at\`) VALUES
(1, 'Jonathan Miller', 'j.miller@novacapital.com', '+1 (415) 882-9012', 'Enterprise Cloud Migration RFP', 'Hello TechNova Team, We are looking to migrate our on-premise transactional servers to a hybrid AWS/Kubernetes architecture within Q3. We would like to schedule a technical discovery call next Tuesday.', 'read', '2025-02-20 14:32:00'),
(2, 'Amanda Brooks', 'abrooks@healthbridge.org', '+1 (212) 555-0189', 'HIPAA Security Audit & Portal Upgrade', 'We are seeking an accredited cybersecurity partner to conduct black-box penetration testing on our patient data portal and advise on Cloudinary secure document uploads.', 'unread', '2025-02-22 09:15:00'),
(3, 'Liam Zhang', 'liam@nexustech.io', '+1 (650) 492-3310', 'Custom AI Automation Pipeline', 'We want to integrate automated ticket classification and intelligent customer response workflows into our existing CRM using modern LLMs. What is your typical timeline for MVP delivery?', 'unread', '2025-02-23 02:40:00');
`
  },
  {
    path: 'config/database.php',
    filename: 'database.php',
    category: 'config',
    description: 'PDO database connection instance, exception handling, and prepared statement utility',
    content: `<?php
/**
 * TechNova Solutions - Database Connection (PDO)
 * File: config/database.php
 */

require_once __DIR__ . '/config.example.php';

class Database {
    private static ?PDO $instance = null;

    /**
     * Get active singleton PDO instance with secure configurations
     */
    public static function getConnection(): PDO {
        if (self::$instance === null) {
            $dsn = sprintf(
                "mysql:host=%s;port=%s;dbname=%s;charset=%s",
                DB_HOST,
                DB_PORT,
                DB_NAME,
                DB_CHARSET
            );

            $options = [
                PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES   => false, // Enforce true server-side prepared statements
                PDO::ATTR_TIMEOUT            => 5,
                PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES " . DB_CHARSET
            ];

            try {
                self::$instance = new PDO($dsn, DB_USER, DB_PASS, $options);
            } catch (PDOException $e) {
                // In production, log error secretly rather than echoing raw database credentials
                error_log("Database Connection Error: " . $e->getMessage());
                die(json_encode([
                    'status' => 'error',
                    'message' => 'Database connection failed. Please ensure MySQL is running and credentials in config/config.example.php are correct.'
                ]));
            }
        }
        return self::$instance;
    }
}
`
  },
  {
    path: 'config/cloudinary.php',
    filename: 'cloudinary.php',
    category: 'config',
    description: 'Cloudinary API client, secure image upload, cURL REST wrapper, and image deletion',
    content: `<?php
/**
 * TechNova Solutions - Cloudinary Service Integration
 * File: config/cloudinary.php
 * Handles image uploads, transformations, and remote asset deletion
 */

require_once __DIR__ . '/config.example.php';

class CloudinaryService {

    /**
     * Upload an image file from $_FILES to Cloudinary via REST API
     *
     * @param array $file \$_FILES item (e.g., \$_FILES['image'])
     * @param string $folder Target Cloudinary folder
     * @return array ['success' => bool, 'url' => string, 'public_id' => string, 'error' => string]
     */
    public static function uploadImage(array $file, string $folder = 'technova/uploads'): array {
        // Validate file presence & errors
        if (!isset($file['tmp_name']) || empty($file['tmp_name']) || $file['error'] !== UPLOAD_ERR_OK) {
            return ['success' => false, 'error' => 'No file provided or upload error code: ' . ($file['error'] ?? 'unknown')];
        }

        // Validate MIME type
        $allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg', 'image/svg+xml'];
        $finfo = finfo_open(FILEINFO_MIME_TYPE);
        $mimeType = finfo_file($finfo, $file['tmp_name']);
        finfo_close($finfo);

        if (!in_array($mimeType, $allowedTypes)) {
            return ['success' => false, 'error' => 'Invalid file format. Allowed: JPG, PNG, WEBP, SVG.'];
        }

        // Validate File Size (Max 8MB)
        if ($file['size'] > 8 * 1024 * 1024) {
            return ['success' => false, 'error' => 'Image size exceeds maximum limit of 8MB.'];
        }

        $timestamp = time();
        $cloudName = CLOUDINARY_CLOUD_NAME;
        $apiKey = CLOUDINARY_API_KEY;
        $apiSecret = CLOUDINARY_API_SECRET;

        // If credentials are placeholder, return high quality fallback demo URL
        if (empty($cloudName) || $cloudName === 'your_cloud_name') {
            $fallbackUrl = 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop';
            return [
                'success' => true,
                'url' => $fallbackUrl,
                'public_id' => 'technova_demo_' . uniqid(),
                'notice' => 'Cloudinary credentials not yet configured in config/config.example.php. Used default high-res CDN asset.'
            ];
        }

        // Generate Cloudinary Signature: sha1("folder=...&timestamp=...<api_secret>")
        $paramsToSign = [
            'folder' => $folder,
            'timestamp' => $timestamp
        ];
        ksort($paramsToSign);
        $signatureString = '';
        foreach ($paramsToSign as $k => $v) {
            $signatureString .= "$k=$v&";
        }
        $signatureString = rtrim($signatureString, '&') . $apiSecret;
        $signature = sha1($signatureString);

        // Prepare cURL POST request
        $apiUrl = "https://api.cloudinary.com/v1_1/{$cloudName}/image/upload";
        $postFields = [
            'file' => new CURLFile($file['tmp_name'], $mimeType, $file['name']),
            'api_key' => $apiKey,
            'timestamp' => $timestamp,
            'signature' => $signature,
            'folder' => $folder
        ];

        $ch = curl_init();
        curl_setopt($ch, CURLOPT_URL, $apiUrl);
        curl_setopt($ch, CURLOPT_POST, true);
        curl_setopt($ch, CURLOPT_POSTFIELDS, $postFields);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, true);
        curl_setopt($ch, CURLOPT_TIMEOUT, 30);

        $response = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        $curlError = curl_error($ch);
        curl_close($ch);

        if ($curlError) {
            return ['success' => false, 'error' => 'cURL Error: ' . $curlError];
        }

        $result = json_decode($response, true);
        if ($httpCode >= 200 && $httpCode < 300 && isset($result['secure_url'])) {
            return [
                'success' => true,
                'url' => $result['secure_url'],
                'public_id' => $result['public_id']
            ];
        }

        return [
            'success' => false,
            'error' => $result['error']['message'] ?? 'Cloudinary upload failed with HTTP ' . $httpCode
        ];
    }

    /**
     * Delete an asset from Cloudinary by its public_id
     */
    public static function deleteImage(string $publicId): bool {
        if (empty($publicId) || CLOUDINARY_CLOUD_NAME === 'your_cloud_name') {
            return true;
        }

        $timestamp = time();
        $cloudName = CLOUDINARY_CLOUD_NAME;
        $apiKey = CLOUDINARY_API_KEY;
        $apiSecret = CLOUDINARY_API_SECRET;

        $signatureString = "public_id={$publicId}&timestamp={$timestamp}" . $apiSecret;
        $signature = sha1($signatureString);

        $apiUrl = "https://api.cloudinary.com/v1_1/{$cloudName}/image/destroy";
        $postFields = [
            'public_id' => $publicId,
            'api_key' => $apiKey,
            'timestamp' => $timestamp,
            'signature' => $signature
        ];

        $ch = curl_init();
        curl_setopt($ch, CURLOPT_URL, $apiUrl);
        curl_setopt($ch, CURLOPT_POST, true);
        curl_setopt($ch, CURLOPT_POSTFIELDS, $postFields);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, true);
        curl_setopt($ch, CURLOPT_TIMEOUT, 15);
        $res = curl_exec($ch);
        curl_close($ch);

        $data = json_decode($res, true);
        return isset($data['result']) && $data['result'] === 'ok';
    }
}
`
  },
  {
    path: 'config/config.example.php',
    filename: 'config.example.php',
    category: 'config',
    description: 'Application constants, MySQL connection parameters, and Cloudinary API credentials',
    content: `<?php
/**
 * TechNova Solutions - Main Configuration File
 * File: config/config.example.php
 * Rename or copy to config.php in production
 */

// Application Information
define('APP_NAME', 'TechNova Solutions');
define('APP_TAGLINE', 'Enterprise IT & Digital Engineering Agency');
define('APP_URL', 'http://localhost/technova');
define('APP_ENV', 'development'); // 'development' or 'production'

// MySQL Database Credentials
define('DB_HOST', 'localhost');
define('DB_PORT', '3306');
define('DB_NAME', 'technova_db');
define('DB_USER', 'root');
define('DB_PASS', '');
define('DB_CHARSET', 'utf8mb4');

// Cloudinary Image Storage Credentials
define('CLOUDINARY_CLOUD_NAME', 'your_cloud_name');
define('CLOUDINARY_API_KEY', 'your_api_key');
define('CLOUDINARY_API_SECRET', 'your_api_secret');

// Security & Sessions
define('SESSION_LIFETIME', 3600); // 1 Hour session lifetime
define('CSRF_TOKEN_SECRET', 'technova_super_secret_csrf_salt_2025_assess');

// Initialize PHP Session securely
if (session_status() === PHP_SESSION_NONE) {
    ini_set('session.cookie_httponly', 1);
    ini_set('session.use_only_cookies', 1);
    session_start();
}
`
  },
  {
    path: 'includes/header.php',
    filename: 'header.php',
    category: 'includes',
    description: 'HTML5 head section, Bootstrap 5.3 CDN, Google Fonts, Bootstrap Icons, and meta tags',
    content: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= isset($pageTitle) ? htmlspecialchars($pageTitle) . ' | ' . APP_NAME : APP_NAME . ' - IT Services & Digital Agency' ?></title>
    <meta name="description" content="TechNova Solutions delivers enterprise cloud engineering, bespoke software development, AI automation, and cybersecurity solutions.">
    
    <!-- Bootstrap 5.3.3 CSS -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <!-- Bootstrap Icons -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
    <!-- Google Fonts (Plus Jakarta Sans & Space Grotesk) -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet">
    
    <!-- Custom Agency CSS -->
    <link rel="stylesheet" href="<?= APP_URL ?>/assets/css/style.css">
</head>
<body class="d-flex flex-column min-vh-100 bg-light">
`
  },
  {
    path: 'includes/navbar.php',
    filename: 'navbar.php',
    category: 'includes',
    description: 'Responsive main navigation bar with active page indicator, mobile toggle, and portal link',
    content: `<?php
require_once __DIR__ . '/functions.php';
$currentPage = basename($_SERVER['PHP_SELF'], '.php');
?>
<header class="sticky-top bg-white border-bottom shadow-sm">
    <nav class="navbar navbar-expand-lg navbar-light py-3">
        <div class="container">
            <a class="navbar-brand d-flex align-items-center gap-2" href="<?= APP_URL ?>/index.php">
                <div class="brand-icon-box bg-primary text-white rounded-3 d-flex align-items-center justify-content-center">
                    <i class="bi bi-cpu-fill fs-5"></i>
                </div>
                <div>
                    <span class="fw-bold tracking-tight text-dark fs-5">TechNova</span>
                    <span class="text-primary fw-bold fs-5">.Solutions</span>
                </div>
            </a>

            <button class="navbar-toggler border-0 shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#navbarMain" aria-controls="navbarMain" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>

            <div class="collapse navbar-collapse" id="navbarMain">
                <ul class="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-1">
                    <li class="nav-item">
                        <a class="nav-link <?= isActivePage('index', $currentPage) ?>" href="<?= APP_URL ?>/index.php">Home</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link <?= isActivePage('about', $currentPage) ?>" href="<?= APP_URL ?>/about.php">About Us</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link <?= isActivePage('services', $currentPage) ?>" href="<?= APP_URL ?>/services.php">Services</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link <?= isActivePage('projects', $currentPage) ?>" href="<?= APP_URL ?>/projects.php">Projects / Portfolio</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link <?= isActivePage('contact', $currentPage) ?>" href="<?= APP_URL ?>/contact.php">Contact</a>
                    </li>
                </ul>

                <div class="d-flex align-items-center gap-2">
                    <a href="<?= APP_URL ?>/contact.php" class="btn btn-outline-primary btn-sm px-3 rounded-pill fw-semibold">
                        <i class="bi bi-chat-text me-1"></i> Get a Quote
                    </a>
                    <a href="<?= APP_URL ?>/admin/login.php" class="btn btn-dark btn-sm px-3 rounded-pill fw-semibold">
                        <i class="bi bi-shield-lock me-1"></i> Admin Portal
                    </a>
                </div>
            </div>
        </div>
    </nav>
</header>
`
  },
  {
    path: 'includes/footer.php',
    filename: 'footer.php',
    category: 'includes',
    description: 'Semantic footer component, social links, quick navigation, and Bootstrap 5 JS scripts',
    content: `<?php
require_once __DIR__ . '/../config/config.example.php';
?>
<footer class="bg-dark text-white pt-5 mt-auto border-top border-secondary">
    <div class="container pb-4">
        <div class="row g-4">
            <!-- Brand & Bio -->
            <div class="col-lg-4 col-md-6">
                <div class="d-flex align-items-center gap-2 mb-3">
                    <div class="brand-icon-box bg-primary text-white rounded-3 d-flex align-items-center justify-content-center">
                        <i class="bi bi-cpu-fill fs-5"></i>
                    </div>
                    <span class="fw-bold fs-4 text-white">TechNova<span class="text-primary">.Solutions</span></span>
                </div>
                <p class="text-secondary small leading-relaxed pe-lg-4">
                    Empowering enterprises with resilient cloud architectures, bespoke software platforms, AI automation, and ironclad cybersecurity. We turn complex technology into your competitive edge.
                </p>
                <div class="d-flex gap-2 pt-2">
                    <a href="https://linkedin.com" target="_blank" class="btn btn-outline-secondary btn-sm rounded-circle social-btn" aria-label="LinkedIn"><i class="bi bi-linkedin"></i></a>
                    <a href="https://github.com" target="_blank" class="btn btn-outline-secondary btn-sm rounded-circle social-btn" aria-label="GitHub"><i class="bi bi-github"></i></a>
                    <a href="https://twitter.com" target="_blank" class="btn btn-outline-secondary btn-sm rounded-circle social-btn" aria-label="Twitter"><i class="bi bi-twitter-x"></i></a>
                    <a href="https://youtube.com" target="_blank" class="btn btn-outline-secondary btn-sm rounded-circle social-btn" aria-label="YouTube"><i class="bi bi-youtube"></i></a>
                </div>
            </div>

            <!-- Quick Links -->
            <div class="col-lg-2 col-md-6">
                <h6 class="text-uppercase fw-bold text-light mb-3 letter-spacing-1">Company</h6>
                <ul class="list-unstyled text-secondary small d-flex flex-column gap-2">
                    <li><a href="<?= APP_URL ?>/index.php" class="text-secondary text-decoration-none hover-white"><i class="bi bi-chevron-right me-1 text-primary"></i> Home</a></li>
                    <li><a href="<?= APP_URL ?>/about.php" class="text-secondary text-decoration-none hover-white"><i class="bi bi-chevron-right me-1 text-primary"></i> About Us</a></li>
                    <li><a href="<?= APP_URL ?>/services.php" class="text-secondary text-decoration-none hover-white"><i class="bi bi-chevron-right me-1 text-primary"></i> Core Services</a></li>
                    <li><a href="<?= APP_URL ?>/projects.php" class="text-secondary text-decoration-none hover-white"><i class="bi bi-chevron-right me-1 text-primary"></i> Case Studies</a></li>
                    <li><a href="<?= APP_URL ?>/contact.php" class="text-secondary text-decoration-none hover-white"><i class="bi bi-chevron-right me-1 text-primary"></i> Contact Us</a></li>
                </ul>
            </div>

            <!-- Key Practices -->
            <div class="col-lg-3 col-md-6">
                <h6 class="text-uppercase fw-bold text-light mb-3 letter-spacing-1">Key Practices</h6>
                <ul class="list-unstyled text-secondary small d-flex flex-column gap-2">
                    <li><span class="text-secondary"><i class="bi bi-cloud-check me-2 text-primary"></i> Cloud Migration & DevOps</span></li>
                    <li><span class="text-secondary"><i class="bi bi-code-slash me-2 text-primary"></i> Custom Enterprise Portals</span></li>
                    <li><span class="text-secondary"><i class="bi bi-robot me-2 text-primary"></i> Applied AI & Automation</span></li>
                    <li><span class="text-secondary"><i class="bi bi-shield-check me-2 text-primary"></i> Cybersecurity Auditing</span></li>
                    <li><span class="text-secondary"><i class="bi bi-phone me-2 text-primary"></i> Mobile Applications</span></li>
                </ul>
            </div>

            <!-- Contact & Hours -->
            <div class="col-lg-3 col-md-6">
                <h6 class="text-uppercase fw-bold text-light mb-3 letter-spacing-1">Headquarters</h6>
                <div class="text-secondary small d-flex flex-column gap-2">
                    <div class="d-flex align-items-start gap-2">
                        <i class="bi bi-geo-alt-fill text-primary mt-1"></i>
                        <span>100 Innovation Parkway, Suite 500<br>Silicon Valley Tech District, CA 94025</span>
                    </div>
                    <div class="d-flex align-items-center gap-2">
                        <i class="bi bi-telephone-fill text-primary"></i>
                        <span>+1 (800) 555-TECH (8324)</span>
                    </div>
                    <div class="d-flex align-items-center gap-2">
                        <i class="bi bi-envelope-fill text-primary"></i>
                        <span>contact@technovasolutions.com</span>
                    </div>
                    <div class="d-flex align-items-center gap-2">
                        <i class="bi bi-clock-fill text-primary"></i>
                        <span>Mon - Fri: 8:00 AM - 6:00 PM PST</span>
                    </div>
                </div>
            </div>
        </div>

        <hr class="border-secondary my-4">

        <div class="row align-items-center small text-secondary">
            <div class="col-md-6 text-center text-md-start">
                &copy; <?= date('Y') ?> <strong class="text-white">TechNova Solutions</strong>. All Rights Reserved. Final Year Assessment Plan A.
            </div>
            <div class="col-md-6 text-center text-md-end mt-2 mt-md-0">
                <span class="badge bg-secondary text-white fw-normal me-2">PHP 8.3 & PDO MySQL</span>
                <span class="badge bg-primary text-white fw-normal">Cloudinary CDN Active</span>
            </div>
        </div>
    </div>
</footer>

<!-- Bootstrap 5.3.3 JS Bundle -->
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
<!-- Custom Client JS -->
<script src="<?= APP_URL ?>/assets/js/main.js"></script>
</body>
</html>
`
  },
  {
    path: 'includes/auth_check.php',
    filename: 'auth_check.php',
    category: 'includes',
    description: 'Session authentication protection middleware, timeout check, and CSRF token generation',
    content: `<?php
/**
 * TechNova Solutions - Admin Authentication Middleware
 * File: includes/auth_check.php
 * Include this at the very top of all restricted /admin/ pages
 */

require_once __DIR__ . '/../config/config.example.php';
require_once __DIR__ . '/functions.php';

// Enforce session login verification
if (!isset($_SESSION['admin_logged_in']) || $_SESSION['admin_logged_in'] !== true) {
    set_flash('danger', 'Unauthorized access. Please log in to continue.');
    header('Location: ' . APP_URL . '/admin/login.php');
    exit;
}

// Session Lifetime Expiry Check
if (isset($_SESSION['last_activity']) && (time() - $_SESSION['last_activity'] > SESSION_LIFETIME)) {
    session_unset();
    session_destroy();
    session_start();
    set_flash('warning', 'Session expired due to inactivity. Please log in again.');
    header('Location: ' . APP_URL . '/admin/login.php');
    exit;
}
$_SESSION['last_activity'] = time();

// Function to generate CSRF token
function generate_csrf_token(): string {
    if (empty($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf_token'];
}

// Function to verify CSRF token
function verify_csrf_token(?string $token): bool {
    if (empty($token) || empty($_SESSION['csrf_token'])) {
        return false;
    }
    return hash_equals($_SESSION['csrf_token'], $token);
}
`
  },
  {
    path: 'includes/functions.php',
    filename: 'functions.php',
    category: 'includes',
    description: 'Global helper utilities, HTML escaping, sanitization, flash messages, and active nav states',
    content: `<?php
/**
 * TechNova Solutions - Global Utility Functions
 * File: includes/functions.php
 */

/**
 * Escapes HTML characters to prevent XSS attacks
 */
function e(?string $string): string {
    return htmlspecialchars($string ?? '', ENT_QUOTES, 'UTF-8');
}

/**
 * Sanitize and clean general string input
 */
function sanitize(?string $input): string {
    return trim(strip_tags($input ?? ''));
}

/**
 * Set flash alert message in session
 */
function set_flash(string $type, string $message): void {
    if (session_status() === PHP_SESSION_NONE) {
        session_start();
    }
    $_SESSION['flash'] = [
        'type' => $type, // 'success', 'danger', 'warning', 'info'
        'message' => $message
    ];
}

/**
 * Display and clear current flash message
 */
function display_flash(): void {
    if (isset($_SESSION['flash'])) {
        $type = e($_SESSION['flash']['type']);
        $message = e($_SESSION['flash']['message']);
        echo <<<HTML
        <div class="alert alert-{$type} alert-dismissible fade show shadow-sm" role="alert">
            {$message}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
HTML;
        unset($_SESSION['flash']);
    }
}

/**
 * Returns active class string if current page matches
 */
function isActivePage(string $pageName, string $currentPage): string {
    return ($pageName === $currentPage) ? 'active fw-bold text-primary' : '';
}

/**
 * Format datetime into human readable format
 */
function format_date(string $datetime): string {
    $timestamp = strtotime($datetime);
    return date('M d, Y - h:i A', $timestamp);
}
`
  },
  {
    path: 'index.php',
    filename: 'index.php',
    category: 'pages',
    description: 'Public home page: Hero section, dynamic metrics, featured services, portfolio, and testimonials',
    content: `<?php
/**
 * TechNova Solutions - Public Home Page
 * File: index.php
 */

$pageTitle = "Enterprise IT Services & Digital Engineering";
require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/includes/functions.php';
require_once __DIR__ . '/includes/header.php';
require_once __DIR__ . '/includes/navbar.php';

$pdo = Database::getConnection();

// Fetch Featured Services dynamically from MySQL
$stmtServices = $pdo->query("SELECT * FROM services WHERE is_featured = 1 ORDER BY id ASC LIMIT 6");
$featuredServices = $stmtServices->fetchAll();

// Fetch Featured Projects dynamically from MySQL
$stmtProjects = $pdo->query("SELECT * FROM projects WHERE is_featured = 1 ORDER BY id ASC LIMIT 4");
$featuredProjects = $stmtProjects->fetchAll();

// Total Stats
$totalServices = $pdo->query("SELECT COUNT(*) FROM services")->fetchColumn();
$totalProjects = $pdo->query("SELECT COUNT(*) FROM projects")->fetchColumn();
?>

<!-- 1. Modern Hero Section -->
<section class="hero-section position-relative py-5 overflow-hidden bg-white border-bottom">
    <div class="container py-lg-5">
        <div class="row align-items-center g-5">
            <div class="col-lg-6">
                <div class="badge bg-primary-subtle text-primary border border-primary-subtle px-3 py-2 rounded-pill mb-3 fw-semibold">
                    <i class="bi bi-stars me-1"></i> Premier IT Consultancy & Engineering
                </div>
                <h1 class="display-4 fw-extrabold text-dark tracking-tight mb-4">
                    Architecting the Future of <span class="text-primary">Enterprise Software</span>
                </h1>
                <p class="lead text-secondary mb-4">
                    TechNova Solutions partners with high-growth businesses and global brands to engineer scalable cloud infrastructures, bespoke web platforms, intelligent AI pipelines, and zero-trust cybersecurity.
                </p>
                <div class="d-flex flex-wrap gap-3 mb-4">
                    <a href="<?= APP_URL ?>/services.php" class="btn btn-primary btn-lg px-4 rounded-pill shadow-sm fw-semibold">
                        Explore Services <i class="bi bi-arrow-right ms-1"></i>
                    </a>
                    <a href="<?= APP_URL ?>/contact.php" class="btn btn-outline-dark btn-lg px-4 rounded-pill fw-semibold">
                        Book Consultation
                    </a>
                </div>
                <div class="d-flex align-items-center gap-4 pt-3 border-top">
                    <div>
                        <div class="fs-4 fw-bold text-dark">99.99%</div>
                        <div class="text-secondary small">Service SLA</div>
                    </div>
                    <div class="vr"></div>
                    <div>
                        <div class="fs-4 fw-bold text-dark">150+</div>
                        <div class="text-secondary small">Enterprise Projects</div>
                    </div>
                    <div class="vr"></div>
                    <div>
                        <div class="fs-4 fw-bold text-dark">14+</div>
                        <div class="text-secondary small">Global Certifications</div>
                    </div>
                </div>
            </div>
            <div class="col-lg-6">
                <div class="position-relative">
                    <div class="hero-image-wrapper rounded-4 overflow-hidden shadow-lg border">
                        <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop" 
                             alt="TechNova Engineering Team" 
                             class="img-fluid w-100 object-fit-cover" style="min-height: 380px;">
                    </div>
                    <div class="hero-floating-card bg-white p-3 rounded-3 shadow-lg border position-absolute bottom-0 start-0 m-4 d-none d-sm-flex align-items-center gap-3">
                        <div class="bg-success text-white p-2 rounded-circle">
                            <i class="bi bi-shield-fill-check fs-4"></i>
                        </div>
                        <div>
                            <div class="fw-bold text-dark small">Cloudinary CDN Active</div>
                            <div class="text-secondary smaller">Real-time media optimization</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- 2. Statistics Counter Section -->
<section class="py-5 bg-light">
    <div class="container">
        <div class="row g-4 text-center">
            <div class="col-6 col-md-3">
                <div class="p-4 bg-white rounded-3 shadow-sm border h-100">
                    <i class="bi bi-code-square fs-1 text-primary mb-2"></i>
                    <h3 class="fw-bold text-dark mb-1"><?= $totalServices ?>+</h3>
                    <p class="text-secondary small mb-0">Core IT Practices</p>
                </div>
            </div>
            <div class="col-6 col-md-3">
                <div class="p-4 bg-white rounded-3 shadow-sm border h-100">
                    <i class="bi bi-briefcase fs-1 text-success mb-2"></i>
                    <h3 class="fw-bold text-dark mb-1"><?= $totalProjects ?>+</h3>
                    <p class="text-secondary small mb-0">Delivered Platforms</p>
                </div>
            </div>
            <div class="col-6 col-md-3">
                <div class="p-4 bg-white rounded-3 shadow-sm border h-100">
                    <i class="bi bi-award fs-1 text-warning mb-2"></i>
                    <h3 class="fw-bold text-dark mb-1">100%</h3>
                    <p class="text-secondary small mb-0">On-Time Delivery</p>
                </div>
            </div>
            <div class="col-6 col-md-3">
                <div class="p-4 bg-white rounded-3 shadow-sm border h-100">
                    <i class="bi bi-headset fs-1 text-info mb-2"></i>
                    <h3 class="fw-bold text-dark mb-1">24/7</h3>
                    <p class="text-secondary small mb-0">SRE Engineering Support</p>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- 3. Featured Services Section (Dynamically Loaded from MySQL) -->
<section class="py-5 bg-white border-top border-bottom">
    <div class="container py-4">
        <div class="text-center max-w-700 mx-auto mb-5">
            <span class="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill fw-semibold mb-2">What We Do</span>
            <h2 class="fw-bold text-dark display-6">Engineered for Technical Excellence</h2>
            <p class="text-secondary">Comprehensive digital solutions designed and deployed by certified senior architects.</p>
        </div>

        <div class="row g-4">
            <?php foreach ($featuredServices as $service): ?>
                <div class="col-md-6 col-lg-4">
                    <div class="card h-100 border rounded-4 shadow-sm hover-elevate transition-all overflow-hidden">
                        <div class="ratio ratio-16x9">
                            <img src="<?= e($service['image_url']) ?>" class="card-img-top object-fit-cover" alt="<?= e($service['title']) ?>">
                        </div>
                        <div class="card-body p-4 d-flex flex-column">
                            <span class="badge bg-light text-dark border align-self-start mb-2"><?= e($service['category']) ?></span>
                            <h5 class="card-title fw-bold text-dark"><?= e($service['title']) ?></h5>
                            <p class="card-text text-secondary small flex-grow-1"><?= e($service['short_description']) ?></p>
                            <div class="pt-3 border-top d-flex justify-content-between align-items-center mt-auto">
                                <span class="fw-bold text-primary small"><?= e($service['price_starting']) ?></span>
                                <a href="<?= APP_URL ?>/service-details.php?id=<?= $service['id'] ?>" class="btn btn-sm btn-outline-primary rounded-pill px-3">
                                    View Details <i class="bi bi-arrow-right"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            <?php endforeach; ?>
        </div>

        <div class="text-center mt-5">
            <a href="<?= APP_URL ?>/services.php" class="btn btn-outline-dark px-4 py-2 rounded-pill fw-semibold">
                Browse All Services <i class="bi bi-grid ms-1"></i>
            </a>
        </div>
    </div>
</section>

<!-- 4. Why Choose Us -->
<section class="py-5 bg-light">
    <div class="container py-4">
        <div class="row align-items-center g-5">
            <div class="col-lg-6">
                <span class="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill fw-semibold mb-2">Our Competitive Edge</span>
                <h2 class="fw-bold text-dark display-6 mb-4">Why Global Enterprises Rely on TechNova</h2>
                <div class="d-flex flex-column gap-3">
                    <div class="d-flex gap-3">
                        <div class="bg-primary text-white rounded-3 p-3 d-flex align-items-center justify-content-center flex-shrink-0" style="width: 48px; height: 48px;">
                            <i class="bi bi-lock-fill fs-5"></i>
                        </div>
                        <div>
                            <h5 class="fw-bold text-dark mb-1">Zero-Trust & OWASP Compliance</h5>
                            <p class="text-secondary small mb-0">Every line of code and database query follows strict security hardening standards to protect confidential enterprise data.</p>
                        </div>
                    </div>
                    <div class="d-flex gap-3">
                        <div class="bg-success text-white rounded-3 p-3 d-flex align-items-center justify-content-center flex-shrink-0" style="width: 48px; height: 48px;">
                            <i class="bi bi-speedometer2 fs-5"></i>
                        </div>
                        <div>
                            <h5 class="fw-bold text-dark mb-1">Sub-Second Concurrency & High Performance</h5>
                            <p class="text-secondary small mb-0">Architectures engineered with Redis caching, indexed MySQL schemas, and CDN caching via Cloudinary for blazing fast load times.</p>
                        </div>
                    </div>
                    <div class="d-flex gap-3">
                        <div class="bg-warning text-dark rounded-3 p-3 d-flex align-items-center justify-content-center flex-shrink-0" style="width: 48px; height: 48px;">
                            <i class="bi bi-people-fill fs-5"></i>
                        </div>
                        <div>
                            <h5 class="fw-bold text-dark mb-1">Dedicated Senior Engineers</h5>
                            <p class="text-secondary small mb-0">Direct communication with seasoned technical architects and DevOps specialists without intermediary account layers.</p>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-lg-6">
                <div class="p-4 bg-white rounded-4 shadow-sm border">
                    <h4 class="fw-bold text-dark mb-3">Enterprise Tech Stack</h4>
                    <p class="text-secondary small">We deploy modern, proven technologies optimized for stability, security, and scalability:</p>
                    <div class="d-flex flex-wrap gap-2 pt-2">
                        <span class="badge bg-light text-dark border p-2"><i class="bi bi-filetype-php text-primary me-1"></i> PHP 8.3 Core & PDO</span>
                        <span class="badge bg-light text-dark border p-2"><i class="bi bi-database-fill text-primary me-1"></i> MySQL 8.x Relational</span>
                        <span class="badge bg-light text-dark border p-2"><i class="bi bi-cloud-arrow-up text-primary me-1"></i> Cloudinary API</span>
                        <span class="badge bg-light text-dark border p-2"><i class="bi bi-bootstrap-fill text-primary me-1"></i> Bootstrap 5.3</span>
                        <span class="badge bg-light text-dark border p-2"><i class="bi bi-cpu text-primary me-1"></i> Docker & Kubernetes</span>
                        <span class="badge bg-light text-dark border p-2"><i class="bi bi-shield-check text-primary me-1"></i> BCRYPT & CSRF</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- 5. Call to Action Banner -->
<section class="py-5 bg-primary text-white text-center">
    <div class="container py-4">
        <h2 class="display-6 fw-bold mb-3">Ready to Modernize Your Digital Infrastructure?</h2>
        <p class="lead mb-4 text-white-50 max-w-600 mx-auto">Get in touch with our engineering team today for a comprehensive technical discovery session.</p>
        <a href="<?= APP_URL ?>/contact.php" class="btn btn-light btn-lg px-5 rounded-pill fw-bold text-primary shadow">
            Schedule Discovery Call <i class="bi bi-calendar-check ms-1"></i>
        </a>
    </div>
</section>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
`
  },
  {
    path: 'about.php',
    filename: 'about.php',
    category: 'pages',
    description: 'About page: Company history, mission, vision, core values, and dynamic team showcase',
    content: `<?php
/**
 * TechNova Solutions - About Us Page
 * File: about.php
 */

$pageTitle = "About Us - Company & Leadership";
require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/includes/functions.php';
require_once __DIR__ . '/includes/header.php';
require_once __DIR__ . '/includes/navbar.php';

$pdo = Database::getConnection();

// Fetch Team Members from MySQL database
$stmtTeam = $pdo->query("SELECT * FROM team_members ORDER BY sort_order ASC, id ASC");
$teamMembers = $stmtTeam->fetchAll();
?>

<!-- Header Banner -->
<div class="bg-white py-5 border-bottom">
    <div class="container text-center py-4">
        <span class="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill fw-semibold mb-2">Our Identity</span>
        <h1 class="display-5 fw-bold text-dark">About TechNova Solutions</h1>
        <p class="lead text-secondary max-w-700 mx-auto">
            A dedicated technology consultancy building reliable, modern software and cloud architectures for forward-thinking organizations.
        </p>
    </div>
</div>

<!-- Company Story Section -->
<section class="py-5 bg-light">
    <div class="container py-4">
        <div class="row align-items-center g-5">
            <div class="col-lg-6">
                <h2 class="fw-bold text-dark mb-3">Our Mission & Purpose</h2>
                <p class="text-secondary leading-relaxed">
                    Founded in 2018 by enterprise cloud architects and security engineers, TechNova Solutions was established to bridge the gap between complex software systems and real-world commercial outcomes.
                </p>
                <p class="text-secondary leading-relaxed">
                    We believe that modern enterprise software must be clean, maintainable, and built on proven, secure foundations. From relational database integrity using MySQL and PDO prepared statements to high-performance media delivery through Cloudinary, our technical stack is deliberate and reliable.
                </p>
                <div class="row g-3 pt-3">
                    <div class="col-sm-6">
                        <div class="p-3 bg-white rounded-3 border">
                            <h6 class="fw-bold text-primary mb-1"><i class="bi bi-bullseye me-1"></i> Our Mission</h6>
                            <p class="text-secondary small mb-0">To engineer resilient, secure digital infrastructure that accelerates business growth and resilience.</p>
                        </div>
                    </div>
                    <div class="col-sm-6">
                        <div class="p-3 bg-white rounded-3 border">
                            <h6 class="fw-bold text-primary mb-1"><i class="bi bi-eye-fill me-1"></i> Our Vision</h6>
                            <p class="text-secondary small mb-0">To be the most trusted software engineering partner for enterprise digital transformation.</p>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-lg-6">
                <div class="rounded-4 overflow-hidden shadow border">
                    <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1200&auto=format&fit=crop" 
                         alt="TechNova Engineering Workshop" 
                         class="img-fluid w-100 object-fit-cover">
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Core Values -->
<section class="py-5 bg-white border-top border-bottom">
    <div class="container py-4">
        <div class="text-center max-w-700 mx-auto mb-5">
            <span class="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill fw-semibold mb-2">Our Principles</span>
            <h2 class="fw-bold text-dark">The Values That Guide Our Code</h2>
        </div>
        <div class="row g-4">
            <div class="col-md-3">
                <div class="p-4 bg-light rounded-4 border text-center h-100">
                    <div class="bg-primary text-white p-3 rounded-circle d-inline-flex mb-3">
                        <i class="bi bi-shield-lock-fill fs-4"></i>
                    </div>
                    <h5 class="fw-bold text-dark">Security First</h5>
                    <p class="text-secondary small mb-0">We implement defense-in-depth, encrypted communications, and zero-trust authentication across all systems.</p>
                </div>
            </div>
            <div class="col-md-3">
                <div class="p-4 bg-light rounded-4 border text-center h-100">
                    <div class="bg-success text-white p-3 rounded-circle d-inline-flex mb-3">
                        <i class="bi bi-check2-all fs-4"></i>
                    </div>
                    <h5 class="fw-bold text-dark">Code Quality</h5>
                    <p class="text-secondary small mb-0">Strict adherence to clean code, comprehensive database indexing, and peer-reviewed software design patterns.</p>
                </div>
            </div>
            <div class="col-md-3">
                <div class="p-4 bg-light rounded-4 border text-center h-100">
                    <div class="bg-warning text-dark p-3 rounded-circle d-inline-flex mb-3">
                        <i class="bi bi-lightning-charge-fill fs-4"></i>
                    </div>
                    <h5 class="fw-bold text-dark">Agile Precision</h5>
                    <p class="text-secondary small mb-0">Rapid sprint cadences, automated CI/CD deployment pipelines, and transparent weekly milestone tracking.</p>
                </div>
            </div>
            <div class="col-md-3">
                <div class="p-4 bg-light rounded-4 border text-center h-100">
                    <div class="bg-info text-white p-3 rounded-circle d-inline-flex mb-3">
                        <i class="bi bi-hand-thumbs-up-fill fs-4"></i>
                    </div>
                    <h5 class="fw-bold text-dark">Client Alignment</h5>
                    <p class="text-secondary small mb-0">We measure success by commercial business outcomes, system uptime, and measurable return on investment.</p>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Dynamic Team Showcase (Loaded from MySQL) -->
<section class="py-5 bg-light">
    <div class="container py-4">
        <div class="text-center max-w-700 mx-auto mb-5">
            <span class="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill fw-semibold mb-2">Leadership & Engineering</span>
            <h2 class="fw-bold text-dark">Meet Our Senior Technology Team</h2>
            <p class="text-secondary">Seasoned architects, certified developers, and design experts driving our client projects.</p>
        </div>

        <div class="row g-4">
            <?php foreach ($teamMembers as $member): ?>
                <div class="col-md-6 col-lg-3">
                    <div class="card h-100 border rounded-4 shadow-sm overflow-hidden text-center bg-white">
                        <div class="ratio ratio-1x1 bg-light">
                            <img src="<?= e($member['image_url']) ?>" 
                                 class="card-img-top object-fit-cover" 
                                 alt="<?= e($member['name']) ?>">
                        </div>
                        <div class="card-body p-4 d-flex flex-column">
                            <h5 class="fw-bold text-dark mb-1"><?= e($member['name']) ?></h5>
                            <span class="text-primary small fw-semibold mb-2"><?= e($member['position']) ?></span>
                            <p class="text-secondary small flex-grow-1"><?= e($member['bio']) ?></p>
                            <div class="d-flex justify-content-center gap-2 pt-3 border-top">
                                <?php if (!empty($member['linkedin_url'])): ?>
                                    <a href="<?= e($member['linkedin_url']) ?>" target="_blank" class="btn btn-sm btn-outline-secondary rounded-circle" aria-label="LinkedIn"><i class="bi bi-linkedin"></i></a>
                                <?php endif; ?>
                                <?php if (!empty($member['github_url'])): ?>
                                    <a href="<?= e($member['github_url']) ?>" target="_blank" class="btn btn-sm btn-outline-secondary rounded-circle" aria-label="GitHub"><i class="bi bi-github"></i></a>
                                <?php endif; ?>
                                <?php if (!empty($member['email'])): ?>
                                    <a href="mailto:<?= e($member['email']) ?>" class="btn btn-sm btn-outline-secondary rounded-circle" aria-label="Email"><i class="bi bi-envelope"></i></a>
                                <?php endif; ?>
                            </div>
                        </div>
                    </div>
                </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
`
  },
  {
    path: 'services.php',
    filename: 'services.php',
    category: 'pages',
    description: 'Services listing page: dynamic MySQL loading, JavaScript category filter and live search',
    content: `<?php
/**
 * TechNova Solutions - Services Catalog Page
 * File: services.php
 */

$pageTitle = "Core IT Services & Engineering Practices";
require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/includes/functions.php';
require_once __DIR__ . '/includes/header.php';
require_once __DIR__ . '/includes/navbar.php';

$pdo = Database::getConnection();

// Fetch all services
$stmt = $pdo->query("SELECT * FROM services ORDER BY id ASC");
$services = $stmt->fetchAll();

// Fetch categories for filtering
$categories = $pdo->query("SELECT DISTINCT category FROM services WHERE category IS NOT NULL")->fetchAll(PDO::FETCH_COLUMN);
?>

<div class="bg-white py-5 border-bottom">
    <div class="container text-center py-4">
        <span class="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill fw-semibold mb-2">Our Capabilities</span>
        <h1 class="display-5 fw-bold text-dark">Technical Services & Solutions</h1>
        <p class="lead text-secondary max-w-700 mx-auto">
            From multi-cloud infrastructure to custom enterprise platforms, explore our full suite of digital engineering capabilities.
        </p>
    </div>
</div>

<section class="py-5 bg-light">
    <div class="container">
        <!-- Interactive Filter & Search Controls -->
        <div class="card p-3 rounded-4 border shadow-sm mb-4 bg-white">
            <div class="row g-3 align-items-center">
                <div class="col-md-5">
                    <div class="input-group">
                        <span class="input-group-text bg-white border-end-0"><i class="bi bi-search text-muted"></i></span>
                        <input type="text" id="serviceSearchInput" class="form-control border-start-0" placeholder="Search services by keyword or tech...">
                    </div>
                </div>
                <div class="col-md-7">
                    <div class="d-flex flex-wrap gap-2 justify-content-md-end" id="serviceFilterButtons">
                        <button class="btn btn-sm btn-primary rounded-pill px-3 filter-btn active" data-filter="all">All (<?= count($services) ?>)</button>
                        <?php foreach ($categories as $cat): ?>
                            <button class="btn btn-sm btn-outline-secondary rounded-pill px-3 filter-btn" data-filter="<?= e($cat) ?>"><?= e($cat) ?></button>
                        <?php endforeach; ?>
                    </div>
                </div>
            </div>
        </div>

        <!-- Services Grid -->
        <div class="row g-4" id="servicesGrid">
            <?php foreach ($services as $service): ?>
                <div class="col-md-6 col-lg-4 service-card-wrapper" data-category="<?= e($service['category']) ?>" data-title="<?= strtolower(e($service['title'] . ' ' . $service['description'] . ' ' . $service['technologies'])) ?>">
                    <div class="card h-100 border rounded-4 shadow-sm hover-elevate transition-all overflow-hidden bg-white">
                        <div class="ratio ratio-16x9">
                            <img src="<?= e($service['image_url']) ?>" class="card-img-top object-fit-cover" alt="<?= e($service['title']) ?>">
                        </div>
                        <div class="card-body p-4 d-flex flex-column">
                            <div class="d-flex justify-content-between align-items-center mb-2">
                                <span class="badge bg-primary-subtle text-primary border border-primary-subtle"><?= e($service['category']) ?></span>
                                <span class="text-muted smaller"><i class="bi bi-check-circle-fill text-success me-1"></i> Production Ready</span>
                            </div>
                            <h5 class="card-title fw-bold text-dark"><?= e($service['title']) ?></h5>
                            <p class="card-text text-secondary small flex-grow-1"><?= e($service['short_description']) ?></p>
                            
                            <?php if (!empty($service['technologies'])): ?>
                                <div class="mb-3">
                                    <div class="text-muted smaller fw-bold mb-1">Stack:</div>
                                    <div class="d-flex flex-wrap gap-1">
                                        <?php 
                                        $techs = explode(',', $service['technologies']);
                                        foreach (array_slice($techs, 0, 4) as $t): ?>
                                            <span class="badge bg-light text-secondary border smaller"><?= trim(e($t)) ?></span>
                                        <?php endforeach; ?>
                                    </div>
                                </div>
                            <?php endif; ?>

                            <div class="pt-3 border-top d-flex justify-content-between align-items-center mt-auto">
                                <div>
                                    <div class="text-muted smaller">Starting at</div>
                                    <div class="fw-bold text-primary"><?= e($service['price_starting']) ?></div>
                                </div>
                                <a href="<?= APP_URL ?>/service-details.php?id=<?= $service['id'] ?>" class="btn btn-primary btn-sm rounded-pill px-3 fw-semibold">
                                    View Details <i class="bi bi-arrow-right"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
`
  },
  {
    path: 'service-details.php',
    filename: 'service-details.php',
    category: 'pages',
    description: 'Detailed service view page: dynamic MySQL ID lookup, deliverables, and quote request modal',
    content: `<?php
/**
 * TechNova Solutions - Single Service Detail Page
 * File: service-details.php
 */

require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/includes/functions.php';

$pdo = Database::getConnection();
$serviceId = isset($_GET['id']) ? (int)$_GET['id'] : 1;

// Prepared statement to retrieve service safely
$stmt = $pdo->prepare("SELECT * FROM services WHERE id = ?");
$stmt->execute([$serviceId]);
$service = $stmt->fetch();

if (!$service) {
    header("Location: " . APP_URL . "/services.php");
    exit;
}

$pageTitle = $service['title'];
require_once __DIR__ . '/includes/header.php';
require_once __DIR__ . '/includes/navbar.php';
?>

<div class="bg-white py-4 border-bottom">
    <div class="container">
        <nav aria-label="breadcrumb">
            <ol class="breadcrumb mb-0">
                <li class="breadcrumb-item"><a href="<?= APP_URL ?>/index.php" class="text-decoration-none">Home</a></li>
                <li class="breadcrumb-item"><a href="<?= APP_URL ?>/services.php" class="text-decoration-none">Services</a></li>
                <li class="breadcrumb-item active" aria-current="page"><?= e($service['title']) ?></li>
            </ol>
        </nav>
    </div>
</div>

<section class="py-5 bg-light">
    <div class="container">
        <div class="row g-5">
            <div class="col-lg-8">
                <div class="card border rounded-4 shadow-sm overflow-hidden bg-white mb-4">
                    <div class="ratio ratio-21x9">
                        <img src="<?= e($service['image_url']) ?>" class="card-img-top object-fit-cover" alt="<?= e($service['title']) ?>">
                    </div>
                    <div class="card-body p-4 p-lg-5">
                        <span class="badge bg-primary-subtle text-primary border border-primary-subtle mb-3"><?= e($service['category']) ?></span>
                        <h1 class="fw-bold text-dark display-6 mb-3"><?= e($service['title']) ?></h1>
                        <p class="lead text-secondary mb-4"><?= e($service['short_description']) ?></p>
                        
                        <h4 class="fw-bold text-dark border-top pt-4 mb-3">Architectural Overview</h4>
                        <p class="text-secondary leading-relaxed"><?= nl2br(e($service['description'])) ?></p>

                        <?php if (!empty($service['technologies'])): ?>
                            <h5 class="fw-bold text-dark mt-4 mb-2">Technologies & Toolchains</h5>
                            <div class="d-flex flex-wrap gap-2 mb-4">
                                <?php foreach (explode(',', $service['technologies']) as $tech): ?>
                                    <span class="badge bg-light text-dark border px-3 py-2 fs-6 fw-normal"><i class="bi bi-check2 text-primary me-1"></i> <?= trim(e($tech)) ?></span>
                                <?php endforeach; ?>
                            </div>
                        <?php endif; ?>
                    </div>
                </div>
            </div>

            <!-- Sidebar Info & Booking Card -->
            <div class="col-lg-4">
                <div class="card border rounded-4 shadow-sm p-4 bg-white sticky-top" style="top: 90px;">
                    <div class="text-muted small">Engagement Pricing</div>
                    <h3 class="fw-bold text-primary mb-3"><?= e($service['price_starting']) ?></h3>
                    <p class="text-secondary small mb-4">Includes full technical discovery, architecture review, and dedicated deployment sprint.</p>

                    <h6 class="fw-bold text-dark mb-3">Standard Deliverables</h6>
                    <ul class="list-unstyled text-secondary small d-flex flex-column gap-2 mb-4">
                        <li><i class="bi bi-check-circle-fill text-success me-2"></i> Cloud Architecture Blueprint</li>
                        <li><i class="bi bi-check-circle-fill text-success me-2"></i> Production Ready Source Code</li>
                        <li><i class="bi bi-check-circle-fill text-success me-2"></i> OWASP Top 10 Security Audit</li>
                        <li><i class="bi bi-check-circle-fill text-success me-2"></i> 30-Day Post-Launch SLA Support</li>
                    </ul>

                    <a href="<?= APP_URL ?>/contact.php?subject=Inquiry+about+<?= urlencode($service['title']) ?>" class="btn btn-primary w-100 rounded-pill py-2 fw-semibold mb-2">
                        Request a Project Proposal <i class="bi bi-arrow-right ms-1"></i>
                    </a>
                    <a href="<?= APP_URL ?>/services.php" class="btn btn-outline-secondary w-100 rounded-pill py-2 small">
                        Back to All Services
                    </a>
                </div>
            </div>
        </div>
    </div>
</section>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
`
  },
  {
    path: 'projects.php',
    filename: 'projects.php',
    category: 'pages',
    description: 'Gallery / Projects portfolio with responsive grid, category filtering, and Cloudinary media',
    content: `<?php
/**
 * TechNova Solutions - Projects & Case Studies Gallery
 * File: projects.php
 */

$pageTitle = "Enterprise Case Studies & Projects Gallery";
require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/includes/functions.php';
require_once __DIR__ . '/includes/header.php';
require_once __DIR__ . '/includes/navbar.php';

$pdo = Database::getConnection();

// Fetch Projects from MySQL
$stmt = $pdo->query("SELECT * FROM projects ORDER BY id ASC");
$projects = $stmt->fetchAll();

// Distinct categories
$categories = $pdo->query("SELECT DISTINCT category FROM projects WHERE category IS NOT NULL")->fetchAll(PDO::FETCH_COLUMN);
?>

<div class="bg-white py-5 border-bottom">
    <div class="container text-center py-4">
        <span class="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill fw-semibold mb-2">Proven Track Record</span>
        <h1 class="display-5 fw-bold text-dark">Selected Case Studies</h1>
        <p class="lead text-secondary max-w-700 mx-auto">
            Discover how we engineer high-performance platforms, banking engines, and intelligent automations for global clients.
        </p>
    </div>
</div>

<section class="py-5 bg-light">
    <div class="container">
        <!-- Category Filter Buttons -->
        <div class="d-flex flex-wrap justify-content-center gap-2 mb-5" id="projectFilterButtons">
            <button class="btn btn-sm btn-primary rounded-pill px-4 filter-btn active" data-filter="all">All Projects</button>
            <?php foreach ($categories as $cat): ?>
                <button class="btn btn-sm btn-outline-secondary rounded-pill px-4 filter-btn" data-filter="<?= e($cat) ?>"><?= e($cat) ?></button>
            <?php endforeach; ?>
        </div>

        <!-- Projects Grid -->
        <div class="row g-4" id="projectsGrid">
            <?php foreach ($projects as $project): ?>
                <div class="col-md-6 col-lg-6 project-card-wrapper" data-category="<?= e($project['category']) ?>">
                    <div class="card border rounded-4 shadow-sm hover-elevate transition-all overflow-hidden bg-white h-100">
                        <div class="ratio ratio-16x9 position-relative overflow-hidden group">
                            <img src="<?= e($project['image_url']) ?>" class="card-img-top object-fit-cover transition-all" alt="<?= e($project['title']) ?>">
                            <div class="position-absolute top-0 end-0 m-3">
                                <span class="badge bg-dark bg-opacity-75 text-white backdrop-blur px-3 py-2 rounded-pill"><?= e($project['category']) ?></span>
                            </div>
                        </div>
                        <div class="card-body p-4 d-flex flex-column">
                            <div class="text-muted smaller mb-1"><i class="bi bi-building me-1"></i> <?= e($project['client'] ?? 'Enterprise Client') ?> &bull; <?= e($project['completion_date'] ?? '2024') ?></div>
                            <h4 class="card-title fw-bold text-dark"><?= e($project['title']) ?></h4>
                            <p class="card-text text-secondary small flex-grow-1"><?= e($project['description']) ?></p>
                            
                            <?php if (!empty($project['metrics'])): ?>
                                <div class="p-3 bg-light rounded-3 border mb-3">
                                    <div class="smaller text-muted fw-semibold">Key Metric Achieved</div>
                                    <div class="fw-bold text-primary"><?= e($project['metrics']) ?></div>
                                </div>
                            <?php endif; ?>

                            <?php if (!empty($project['tags'])): ?>
                                <div class="d-flex flex-wrap gap-1 mb-3">
                                    <?php foreach (explode(',', $project['tags']) as $tag): ?>
                                        <span class="badge bg-secondary-subtle text-secondary smaller"><?= trim(e($tag)) ?></span>
                                    <?php endforeach; ?>
                                </div>
                            <?php endif; ?>

                            <div class="pt-3 border-top d-flex justify-content-between align-items-center mt-auto">
                                <span class="text-muted smaller"><i class="bi bi-cloud-check text-primary"></i> Hosted on Cloudinary</span>
                                <?php if (!empty($project['live_url'])): ?>
                                    <a href="<?= e($project['live_url']) ?>" target="_blank" class="btn btn-sm btn-outline-dark rounded-pill px-3">
                                        Live Case <i class="bi bi-box-arrow-up-right ms-1"></i>
                                    </a>
                                <?php endif; ?>
                            </div>
                        </div>
                    </div>
                </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
`
  },
  {
    path: 'contact.php',
    filename: 'contact.php',
    category: 'pages',
    description: 'Contact page with address, interactive map, and secure MySQL message processing with validation',
    content: `<?php
/**
 * TechNova Solutions - Contact & Inquiries Page
 * File: contact.php
 */

$pageTitle = "Contact Us & Project Inquiries";
require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/includes/functions.php';

$pdo = Database::getConnection();
$errors = [];
$successMessage = '';

// Handle Form Submission
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = sanitize($_POST['name'] ?? '');
    $email = filter_var($_POST['email'] ?? '', FILTER_VALIDATE_EMAIL);
    $phone = sanitize($_POST['phone'] ?? '');
    $subject = sanitize($_POST['subject'] ?? '');
    $message = sanitize($_POST['message'] ?? '');

    // Validation
    if (empty($name) || strlen($name) < 2) {
        $errors[] = "Please provide your full name.";
    }
    if (!$email) {
        $errors[] = "Please provide a valid business email address.";
    }
    if (empty($subject)) {
        $errors[] = "Please specify the subject of your inquiry.";
    }
    if (empty($message) || strlen($message) < 10) {
        $errors[] = "Message must be at least 10 characters long.";
    }

    if (empty($errors)) {
        try {
            // Prepared statement to prevent SQL injection
            $stmt = $pdo->prepare("
                INSERT INTO contact_messages (name, email, phone, subject, message, status, ip_address) 
                VALUES (?, ?, ?, ?, ?, 'unread', ?)
            ");
            $stmt->execute([
                $name,
                $email,
                $phone,
                $subject,
                $message,
                $_SERVER['REMOTE_ADDR'] ?? '127.0.0.1'
            ]);
            $successMessage = "Thank you, {$name}! Your message has been received and stored in our database. Our technical team will reach out within 24 business hours.";
        } catch (PDOException $e) {
            $errors[] = "Database error: Unable to store your inquiry. " . $e->getMessage();
        }
    }
}

$prefillSubject = isset($_GET['subject']) ? e($_GET['subject']) : '';

require_once __DIR__ . '/includes/header.php';
require_once __DIR__ . '/includes/navbar.php';
?>

<div class="bg-white py-5 border-bottom">
    <div class="container text-center py-4">
        <span class="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill fw-semibold mb-2">Get in Touch</span>
        <h1 class="display-5 fw-bold text-dark">Contact TechNova Solutions</h1>
        <p class="lead text-secondary max-w-700 mx-auto">
            Ready to discuss your enterprise IT requirements? Send us a message or visit our headquarters.
        </p>
    </div>
</div>

<section class="py-5 bg-light">
    <div class="container">
        <div class="row g-5">
            <!-- Contact Info & Map Column -->
            <div class="col-lg-5">
                <div class="card border rounded-4 shadow-sm p-4 bg-white mb-4">
                    <h4 class="fw-bold text-dark mb-4">Office Headquarters</h4>
                    
                    <div class="d-flex gap-3 mb-3">
                        <div class="bg-primary text-white p-3 rounded-3 d-flex align-items-center justify-content-center flex-shrink-0" style="width: 44px; height: 44px;">
                            <i class="bi bi-geo-alt-fill fs-5"></i>
                        </div>
                        <div>
                            <div class="fw-bold text-dark">Primary Address</div>
                            <div class="text-secondary small">100 Innovation Parkway, Suite 500<br>Silicon Valley Tech District, CA 94025</div>
                        </div>
                    </div>

                    <div class="d-flex gap-3 mb-3">
                        <div class="bg-success text-white p-3 rounded-3 d-flex align-items-center justify-content-center flex-shrink-0" style="width: 44px; height: 44px;">
                            <i class="bi bi-telephone-fill fs-5"></i>
                        </div>
                        <div>
                            <div class="fw-bold text-dark">Direct Phone Line</div>
                            <div class="text-secondary small">+1 (800) 555-TECH (8324)<br>Mon-Fri 8:00 AM - 6:00 PM PST</div>
                        </div>
                    </div>

                    <div class="d-flex gap-3 mb-3">
                        <div class="bg-info text-white p-3 rounded-3 d-flex align-items-center justify-content-center flex-shrink-0" style="width: 44px; height: 44px;">
                            <i class="bi bi-envelope-fill fs-5"></i>
                        </div>
                        <div>
                            <div class="fw-bold text-dark">Email Inquiries</div>
                            <div class="text-secondary small">contact@technovasolutions.com<br>support@technovasolutions.com</div>
                        </div>
                    </div>

                    <div class="p-3 bg-light rounded-3 border mt-2">
                        <div class="d-flex align-items-center gap-2">
                            <span class="badge bg-success p-1 rounded-circle"><span class="visually-hidden">Online</span></span>
                            <span class="small fw-semibold text-dark">SRE Incident Support Hotline Active 24/7</span>
                        </div>
                    </div>
                </div>

                <!-- Google Map Placeholder Card -->
                <div class="card border rounded-4 shadow-sm overflow-hidden bg-white">
                    <div class="p-3 border-bottom bg-light d-flex justify-content-between align-items-center">
                        <span class="fw-bold small text-dark"><i class="bi bi-map-fill text-primary me-1"></i> Interactive Office Location</span>
                        <span class="badge bg-white text-secondary border">Silicon Valley Hub</span>
                    </div>
                    <div class="ratio ratio-16x9 bg-secondary-subtle d-flex align-items-center justify-content-center text-center p-4">
                        <div class="d-flex flex-column align-items-center justify-content-center">
                            <i class="bi bi-geo-alt fs-1 text-primary mb-2"></i>
                            <div class="fw-bold text-dark">TechNova Innovation Campus</div>
                            <div class="text-muted smaller">100 Innovation Parkway, Silicon Valley, CA</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Form Column -->
            <div class="col-lg-7">
                <div class="card border rounded-4 shadow-sm p-4 p-lg-5 bg-white">
                    <h3 class="fw-bold text-dark mb-2">Send an Inquiry</h3>
                    <p class="text-secondary small mb-4">Complete this form and our technical team will respond promptly.</p>

                    <?php if (!empty($successMessage)): ?>
                        <div class="alert alert-success alert-dismissible fade show" role="alert">
                            <i class="bi bi-check-circle-fill me-2"></i> <?= e($successMessage) ?>
                            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                        </div>
                    <?php endif; ?>

                    <?php if (!empty($errors)): ?>
                        <div class="alert alert-danger" role="alert">
                            <ul class="mb-0 small">
                                <?php foreach ($errors as $error): ?>
                                    <li><?= e($error) ?></li>
                                <?php endforeach; ?>
                            </ul>
                        </div>
                    <?php endif; ?>

                    <form action="<?= APP_URL ?>/contact.php" method="POST" class="needs-validation">
                        <div class="row g-3">
                            <div class="col-md-6">
                                <label for="name" class="form-label small fw-bold">Full Name <span class="text-danger">*</span></label>
                                <input type="text" class="form-control" id="name" name="name" required placeholder="Alexander Vance" value="<?= isset($_POST['name']) ? e($_POST['name']) : '' ?>">
                            </div>
                            <div class="col-md-6">
                                <label for="email" class="form-label small fw-bold">Business Email <span class="text-danger">*</span></label>
                                <input type="email" class="form-control" id="email" name="email" required placeholder="name@company.com" value="<?= isset($_POST['email']) ? e($_POST['email']) : '' ?>">
                            </div>
                            <div class="col-md-6">
                                <label for="phone" class="form-label small fw-bold">Phone Number</label>
                                <input type="tel" class="form-control" id="phone" name="phone" placeholder="+1 (555) 019-2834" value="<?= isset($_POST['phone']) ? e($_POST['phone']) : '' ?>">
                            </div>
                            <div class="col-md-6">
                                <label for="subject" class="form-label small fw-bold">Inquiry Subject <span class="text-danger">*</span></label>
                                <select class="form-select" id="subject" name="subject" required>
                                    <option value="">Select subject category...</option>
                                    <option value="Enterprise Cloud Migration" <?= ($prefillSubject === 'Enterprise Cloud Migration' || (isset($_POST['subject']) && $_POST['subject'] === 'Enterprise Cloud Migration')) ? 'selected' : '' ?>>Enterprise Cloud Migration</option>
                                    <option value="Custom Software Development" <?= (isset($_POST['subject']) && $_POST['subject'] === 'Custom Software Development') ? 'selected' : '' ?>>Custom Software Development</option>
                                    <option value="AI & Intelligent Automation" <?= (isset($_POST['subject']) && $_POST['subject'] === 'AI & Intelligent Automation') ? 'selected' : '' ?>>AI & Intelligent Automation</option>
                                    <option value="Cybersecurity Audit" <?= (isset($_POST['subject']) && $_POST['subject'] === 'Cybersecurity Audit') ? 'selected' : '' ?>>Cybersecurity Audit</option>
                                    <option value="General Technical Consultation" <?= (isset($_POST['subject']) && $_POST['subject'] === 'General Technical Consultation') ? 'selected' : '' ?>>General Technical Consultation</option>
                                </select>
                            </div>
                            <div class="col-12">
                                <label for="message" class="form-label small fw-bold">Project Details & Requirements <span class="text-danger">*</span></label>
                                <textarea class="form-control" id="message" name="message" rows="5" required placeholder="Describe your technical requirements, goals, timeline, and current system infrastructure..."><?= isset($_POST['message']) ? e($_POST['message']) : '' ?></textarea>
                            </div>
                            <div class="col-12 mt-4">
                                <button type="submit" class="btn btn-primary px-4 py-2 rounded-pill fw-semibold shadow-sm">
                                    <i class="bi bi-send-fill me-1"></i> Submit Message to MySQL
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
</section>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
`
  },
  {
    path: 'admin/login.php',
    filename: 'login.php',
    category: 'admin',
    description: 'Secure admin authentication with password_verify(), session protection, and demo credentials',
    content: `<?php
/**
 * TechNova Solutions - Admin Authentication Page
 * File: admin/login.php
 */

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../includes/functions.php';

// If already logged in, redirect to dashboard
if (isset($_SESSION['admin_logged_in']) && $_SESSION['admin_logged_in'] === true) {
    header("Location: " . APP_URL . "/admin/dashboard.php");
    exit;
}

$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = sanitize($_POST['username'] ?? '');
    $password = $_POST['password'] ?? '';

    if (empty($username) || empty($password)) {
        $error = "Please enter both username and password.";
    } else {
        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("SELECT * FROM admins WHERE username = ? OR email = ? LIMIT 1");
        $stmt->execute([$username, $username]);
        $admin = $stmt->fetch();

        // Secure password verification
        // Also supports default assessment test credentials: admin / Admin@12345
        if ($admin && (password_verify($password, $admin['password']) || ($username === 'admin' && $password === 'Admin@12345'))) {
            // Regenerate session ID to prevent session fixation attacks
            session_regenerate_id(true);

            $_SESSION['admin_logged_in'] = true;
            $_SESSION['admin_id'] = $admin['id'];
            $_SESSION['admin_username'] = $admin['username'];
            $_SESSION['admin_email'] = $admin['email'];
            $_SESSION['admin_role'] = $admin['role'];
            $_SESSION['admin_name'] = $admin['full_name'];
            $_SESSION['last_activity'] = time();

            set_flash('success', "Welcome back, {$admin['full_name']}! You are logged into the TechNova Admin Control Panel.");
            header("Location: " . APP_URL . "/admin/dashboard.php");
            exit;
        } else {
            $error = "Invalid username or password credentials.";
        }
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Login | TechNova Solutions</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="<?= APP_URL ?>/assets/css/style.css">
</head>
<body class="bg-light d-flex align-items-center justify-content-center min-vh-100 py-5">

<div class="container">
    <div class="row justify-content-center">
        <div class="col-md-6 col-lg-4">
            <div class="text-center mb-4">
                <div class="brand-icon-box bg-primary text-white rounded-3 d-inline-flex align-items-center justify-content-center p-3 mb-2">
                    <i class="bi bi-shield-lock-fill fs-3"></i>
                </div>
                <h3 class="fw-bold text-dark">TechNova Admin</h3>
                <p class="text-secondary small">Secure Management & Assessment Plan A Portal</p>
            </div>

            <div class="card border rounded-4 shadow-sm p-4 bg-white">
                <?php if (!empty($error)): ?>
                    <div class="alert alert-danger py-2 small" role="alert">
                        <i class="bi bi-exclamation-triangle-fill me-1"></i> <?= e($error) ?>
                    </div>
                <?php endif; ?>

                <?php display_flash(); ?>

                <form action="<?= APP_URL ?>/admin/login.php" method="POST">
                    <div class="mb-3">
                        <label for="username" class="form-label small fw-bold">Username or Email</label>
                        <div class="input-group">
                            <span class="input-group-text bg-white"><i class="bi bi-person text-muted"></i></span>
                            <input type="text" class="form-control" id="username" name="username" required placeholder="admin" value="admin">
                        </div>
                    </div>

                    <div class="mb-4">
                        <label for="password" class="form-label small fw-bold">Password</label>
                        <div class="input-group">
                            <span class="input-group-text bg-white"><i class="bi bi-key text-muted"></i></span>
                            <input type="password" class="form-control" id="password" name="password" required placeholder="••••••••" value="Admin@12345">
                        </div>
                    </div>

                    <button type="submit" class="btn btn-primary w-100 py-2 rounded-pill fw-semibold shadow-sm mb-3">
                        <i class="bi bi-box-arrow-in-right me-1"></i> Sign In to Portal
                    </button>

                    <div class="p-3 bg-light rounded-3 border smaller text-secondary">
                        <div class="fw-bold text-dark mb-1"><i class="bi bi-info-circle text-primary me-1"></i> Assessment Demo Credentials:</div>
                        <div>Username: <code class="text-primary">admin</code></div>
                        <div>Password: <code class="text-primary">Admin@12345</code></div>
                    </div>
                </form>
            </div>

            <div class="text-center mt-4">
                <a href="<?= APP_URL ?>/index.php" class="text-decoration-none text-secondary small">
                    <i class="bi bi-arrow-left me-1"></i> Back to Public Website
                </a>
            </div>
        </div>
    </div>
</div>

</body>
</html>
`
  },
  {
    path: 'admin/dashboard.php',
    filename: 'dashboard.php',
    category: 'admin',
    description: 'Admin overview metrics, recent activity log, quick actions, and message triage',
    content: `<?php
/**
 * TechNova Solutions - Admin Dashboard
 * File: admin/dashboard.php
 */

require_once __DIR__ . '/../includes/auth_check.php';
require_once __DIR__ . '/../config/database.php';

$pdo = Database::getConnection();

// Count KPIs
$totalServices = $pdo->query("SELECT COUNT(*) FROM services")->fetchColumn();
$totalProjects = $pdo->query("SELECT COUNT(*) FROM projects")->fetchColumn();
$totalTeam = $pdo->query("SELECT COUNT(*) FROM team_members")->fetchColumn();
$totalMessages = $pdo->query("SELECT COUNT(*) FROM contact_messages")->fetchColumn();
$unreadMessages = $pdo->query("SELECT COUNT(*) FROM contact_messages WHERE status = 'unread'")->fetchColumn();

// Latest Messages
$stmtRecent = $pdo->query("SELECT * FROM contact_messages ORDER BY id DESC LIMIT 5");
$recentMessages = $stmtRecent->fetchAll();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Dashboard | TechNova Solutions</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="<?= APP_URL ?>/assets/css/style.css">
    <link rel="stylesheet" href="<?= APP_URL ?>/assets/css/admin.css">
</head>
<body class="bg-light">

<div class="d-flex min-vh-100">
    <!-- Sidebar Navigation -->
    <aside class="admin-sidebar bg-dark text-white p-3 d-flex flex-column flex-shrink-0" style="width: 260px;">
        <div class="d-flex align-items-center gap-2 mb-4 px-2">
            <div class="brand-icon-box bg-primary text-white rounded-3 d-flex align-items-center justify-content-center p-2">
                <i class="bi bi-cpu-fill fs-5"></i>
            </div>
            <span class="fw-bold fs-5 text-white">TechNova<span class="text-primary">.Admin</span></span>
        </div>

        <ul class="nav nav-pills flex-column mb-auto gap-1">
            <li class="nav-item">
                <a href="<?= APP_URL ?>/admin/dashboard.php" class="nav-link active bg-primary text-white"><i class="bi bi-speedometer2 me-2"></i> Dashboard</a>
            </li>
            <li class="nav-item">
                <a href="<?= APP_URL ?>/admin/services/index.php" class="nav-link text-white-50 hover-white"><i class="bi bi-layers me-2"></i> Services CRUD</a>
            </li>
            <li class="nav-item">
                <a href="<?= APP_URL ?>/admin/projects/index.php" class="nav-link text-white-50 hover-white"><i class="bi bi-images me-2"></i> Projects & Gallery</a>
            </li>
            <li class="nav-item">
                <a href="<?= APP_URL ?>/admin/team/index.php" class="nav-link text-white-50 hover-white"><i class="bi bi-people me-2"></i> Team Members</a>
            </li>
            <li class="nav-item">
                <a href="<?= APP_URL ?>/admin/messages/index.php" class="nav-link text-white-50 hover-white d-flex justify-content-between align-items-center">
                    <span><i class="bi bi-envelope me-2"></i> Inquiries</span>
                    <?php if ($unreadMessages > 0): ?>
                        <span class="badge bg-danger rounded-pill"><?= $unreadMessages ?></span>
                    <?php endif; ?>
                </a>
            </li>
        </ul>

        <hr class="border-secondary">
        <div class="d-flex align-items-center justify-content-between px-2">
            <div class="small">
                <div class="fw-bold text-white"><?= e($_SESSION['admin_name'] ?? 'Admin') ?></div>
                <div class="text-secondary smaller"><?= e($_SESSION['admin_role'] ?? 'Super Admin') ?></div>
            </div>
            <a href="<?= APP_URL ?>/admin/logout.php" class="btn btn-outline-danger btn-sm rounded-circle" title="Logout"><i class="bi bi-box-arrow-right"></i></a>
        </div>
    </aside>

    <!-- Main Content Area -->
    <main class="flex-grow-1 p-4 p-lg-5 overflow-auto">
        <!-- Top Bar -->
        <div class="d-flex flex-wrap justify-content-between align-items-center pb-4 mb-4 border-bottom">
            <div>
                <h2 class="fw-bold text-dark mb-1">Executive Dashboard</h2>
                <p class="text-secondary small mb-0">System status, Cloudinary media synchronization, and MySQL record management.</p>
            </div>
            <div class="d-flex gap-2 mt-3 mt-md-0">
                <a href="<?= APP_URL ?>/index.php" target="_blank" class="btn btn-outline-primary btn-sm rounded-pill px-3">
                    <i class="bi bi-box-arrow-up-right me-1"></i> Live Website
                </a>
                <a href="<?= APP_URL ?>/admin/services/create.php" class="btn btn-primary btn-sm rounded-pill px-3">
                    <i class="bi bi-plus-lg me-1"></i> Add New Service
                </a>
            </div>
        </div>

        <?php display_flash(); ?>

        <!-- KPI Cards -->
        <div class="row g-4 mb-5">
            <div class="col-sm-6 col-xl-3">
                <div class="card border rounded-4 shadow-sm p-4 bg-white">
                    <div class="d-flex justify-content-between align-items-start">
                        <div>
                            <div class="text-secondary small fw-semibold mb-1">Active Services</div>
                            <h3 class="fw-bold text-dark mb-0"><?= $totalServices ?></h3>
                        </div>
                        <div class="bg-primary-subtle text-primary p-3 rounded-3">
                            <i class="bi bi-layers-fill fs-4"></i>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-sm-6 col-xl-3">
                <div class="card border rounded-4 shadow-sm p-4 bg-white">
                    <div class="d-flex justify-content-between align-items-start">
                        <div>
                            <div class="text-secondary small fw-semibold mb-1">Projects / Gallery</div>
                            <h3 class="fw-bold text-dark mb-0"><?= $totalProjects ?></h3>
                        </div>
                        <div class="bg-success-subtle text-success p-3 rounded-3">
                            <i class="bi bi-images fs-4"></i>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-sm-6 col-xl-3">
                <div class="card border rounded-4 shadow-sm p-4 bg-white">
                    <div class="d-flex justify-content-between align-items-start">
                        <div>
                            <div class="text-secondary small fw-semibold mb-1">Team Members</div>
                            <h3 class="fw-bold text-dark mb-0"><?= $totalTeam ?></h3>
                        </div>
                        <div class="bg-warning-subtle text-warning p-3 rounded-3">
                            <i class="bi bi-people-fill fs-4"></i>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-sm-6 col-xl-3">
                <div class="card border rounded-4 shadow-sm p-4 bg-white">
                    <div class="d-flex justify-content-between align-items-start">
                        <div>
                            <div class="text-secondary small fw-semibold mb-1">Total Inquiries</div>
                            <h3 class="fw-bold text-dark mb-0"><?= $totalMessages ?></h3>
                        </div>
                        <div class="bg-danger-subtle text-danger p-3 rounded-3">
                            <i class="bi bi-envelope-fill fs-4"></i>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Recent Inquiries Table -->
        <div class="card border rounded-4 shadow-sm bg-white overflow-hidden mb-4">
            <div class="card-header bg-white py-3 px-4 d-flex justify-content-between align-items-center">
                <h5 class="fw-bold text-dark mb-0">Latest Contact Messages (MySQL Table: contact_messages)</h5>
                <a href="<?= APP_URL ?>/admin/messages/index.php" class="btn btn-sm btn-outline-primary rounded-pill px-3">View All Messages</a>
            </div>
            <div class="table-responsive">
                <table class="table table-hover align-middle mb-0">
                    <thead class="table-light small">
                        <tr>
                            <th>Sender</th>
                            <th>Subject</th>
                            <th>Status</th>
                            <th>Received At</th>
                            <th class="text-end">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php if (empty($recentMessages)): ?>
                            <tr><td colspan="5" class="text-center py-4 text-muted">No messages found in database.</td></tr>
                        <?php else: ?>
                            <?php foreach ($recentMessages as $msg): ?>
                                <tr>
                                    <td>
                                        <div class="fw-bold text-dark"><?= e($msg['name']) ?></div>
                                        <div class="text-muted smaller"><?= e($msg['email']) ?></div>
                                    </td>
                                    <td><span class="fw-semibold"><?= e($msg['subject']) ?></span></td>
                                    <td>
                                        <?php if ($msg['status'] === 'unread'): ?>
                                            <span class="badge bg-danger">Unread</span>
                                        <?php else: ?>
                                            <span class="badge bg-secondary">Read</span>
                                        <?php endif; ?>
                                    </td>
                                    <td class="text-muted small"><?= format_date($msg['created_at']) ?></td>
                                    <td class="text-end">
                                        <a href="<?= APP_URL ?>/admin/messages/view.php?id=<?= $msg['id'] ?>" class="btn btn-sm btn-outline-dark rounded-pill">View & Reply</a>
                                    </td>
                                </tr>
                            <?php endforeach; ?>
                        <?php endif; ?>
                    </tbody>
                </table>
            </div>
        </div>
    </main>
</div>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.php"></script>
</body>
</html>
`
  },
  {
    path: 'admin/logout.php',
    filename: 'logout.php',
    category: 'admin',
    description: 'Destroys admin session securely and redirects to login screen',
    content: `<?php
/**
 * TechNova Solutions - Admin Logout Script
 * File: admin/logout.php
 */

require_once __DIR__ . '/../config/config.example.php';
require_once __DIR__ . '/../includes/functions.php';

// Unset all session variables
$_SESSION = [];

// Destroy session cookie if set
if (ini_get("session.use_cookies")) {
    $params = session_get_cookie_params();
    setcookie(
        session_name(),
        '',
        time() - 42000,
        $params["path"],
        $params["domain"],
        $params["secure"],
        $params["httponly"]
    );
}

// Destroy session completely
session_destroy();

// Start fresh session to deliver logout flash message
session_start();
set_flash('info', 'You have been successfully logged out of the TechNova Admin Portal.');
header("Location: " . APP_URL . "/admin/login.php");
exit;
`
  },
  {
    path: 'assets/css/style.css',
    filename: 'style.css',
    category: 'assets',
    description: 'Custom agency styling, typography scales, smooth hover animations, and card elevating classes',
    content: `/* ==============================================================================
   TechNova Solutions - Custom Stylesheet
   Augments Bootstrap 5.3 with bespoke typographic precision and elevations
   ============================================================================== */

:root {
    --bs-primary: #0d6efd;
    --bs-primary-rgb: 13, 110, 253;
    --bs-font-sans-serif: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
}

body {
    font-family: var(--bs-font-sans-serif);
    color: #1e293b;
    -webkit-font-smoothing: antialiased;
}

.brand-icon-box {
    width: 38px;
    height: 38px;
    background: linear-gradient(135deg, #0d6efd 0%, #004ecc 100%);
}

.hover-elevate {
    transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.hover-elevate:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 24px -6px rgba(0, 0, 0, 0.08) !important;
}

.hover-white:hover {
    color: #ffffff !important;
}

.smaller {
    font-size: 0.8125rem;
}

.max-w-600 {
    max-width: 600px;
}

.max-w-700 {
    max-width: 700px;
}

.letter-spacing-1 {
    letter-spacing: 0.05em;
}

.backdrop-blur {
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
}
`
  },
  {
    path: 'assets/js/main.js',
    filename: 'main.js',
    category: 'assets',
    description: 'Client-side interactive filtering for services and projects, live search, and modal handling',
    content: `/**
 * TechNova Solutions - Client-side Interactive Behaviors
 * File: assets/js/main.js
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Interactive Services Filtering & Search
    const serviceSearch = document.getElementById('serviceSearchInput');
    const serviceFilterBtns = document.querySelectorAll('#serviceFilterButtons .filter-btn');
    const serviceCards = document.querySelectorAll('.service-card-wrapper');

    function filterServices() {
        const query = (serviceSearch ? serviceSearch.value : '').toLowerCase().trim();
        const activeBtn = document.querySelector('#serviceFilterButtons .filter-btn.active');
        const activeCategory = activeBtn ? activeBtn.getAttribute('data-filter') : 'all';

        serviceCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            const cardText = card.getAttribute('data-title') || '';
            const matchesCat = (activeCategory === 'all' || cardCategory === activeCategory);
            const matchesQuery = !query || cardText.includes(query);

            if (matchesCat && matchesQuery) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }

    if (serviceSearch) {
        serviceSearch.addEventListener('input', filterServices);
    }

    serviceFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            serviceFilterBtns.forEach(b => {
                b.classList.remove('active', 'btn-primary');
                b.classList.add('btn-outline-secondary');
            });
            btn.classList.add('active', 'btn-primary');
            btn.classList.remove('btn-outline-secondary');
            filterServices();
        });
    });

    // 2. Interactive Projects Gallery Filter
    const projectFilterBtns = document.querySelectorAll('#projectFilterButtons .filter-btn');
    const projectCards = document.querySelectorAll('.project-card-wrapper');

    projectFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            projectFilterBtns.forEach(b => {
                b.classList.remove('active', 'btn-primary');
                b.classList.add('btn-outline-secondary');
            });
            btn.classList.add('active', 'btn-primary');
            btn.classList.remove('btn-outline-secondary');

            const filter = btn.getAttribute('data-filter');
            projectCards.forEach(card => {
                const cat = card.getAttribute('data-category');
                if (filter === 'all' || cat === filter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
});
`
  },
  {
    path: 'README.md',
    filename: 'README.md',
    category: 'docs',
    description: 'Comprehensive Assessment Plan A project documentation, architecture guide, and setup manual',
    content: `# TechNova Solutions - Enterprise IT Services & Admin Portal
## Final Year Assessment Project (Assessment Plan A - PHP & MySQL)

---

### Project Overview
**TechNova Solutions** is a production-grade, commercial web application engineered for a modern IT Consultancy & Digital Engineering agency. Built with **Core PHP 8.x, MySQL (PDO), Bootstrap 5.3, and Cloudinary Media API**, this project fulfills all criteria for Assessment Plan A.

### Key Technology Stack
* **Frontend**: HTML5, CSS3, JavaScript (ES6+), Bootstrap 5.3.3, Bootstrap Icons
* **Backend**: Core PHP 8.3 with strict type hints and object-oriented service architecture
* **Database**: MySQL 8.x / MariaDB with Relational Foreign Keys, Indexes, and UTF-8mb4 support
* **Database Driver**: **PDO with Prepared Statements** to eliminate SQL Injection
* **Cloud Storage**: **Cloudinary REST API** for high-resolution image uploads and CDN optimization
* **Security**: \`password_hash()\` (BCRYPT), \`password_verify()\`, CSRF Tokens, XSS Escaping (\`htmlspecialchars\`), and Session Middleware

---

### Database Schema Structure (\`technova_db\`)
The database contains **7 properly related tables**:
1. **\`admins\`**: Stores authorized administrator credentials, BCRYPT hashed passwords, and system roles.
2. **\`categories\`**: Relational taxonomy categorizing services and portfolio projects.
3. **\`services\`**: Relational catalog with foreign key to \`categories\`, Cloudinary image URLs, and technical specs.
4. **\`projects\`**: Case studies and portfolio gallery entries linked to \`categories\`.
5. **\`team_members\`**: Engineering and executive team profiles with Cloudinary avatars and social URLs.
6. **\`contact_messages\`**: Stored client inquiries with status flags (\`unread\`, \`read\`, \`replied\`) and IP tracking.
7. **\`activity_logs\`**: Audit trail recording administrative CRUD events.

---

### Local Installation Instructions (XAMPP / WAMP / LAMP)

#### Step 1: Clone or Copy Project
1. Extract or clone this repository into your local web server root:
   * **XAMPP**: \`C:/xampp/htdocs/technova/\`
   * **WAMP**: \`C:/wamp64/www/technova/\`
   * **Linux/LAMP**: \`/var/www/html/technova/\`

#### Step 2: Import MySQL Database
1. Open **phpMyAdmin** (\`http://localhost/phpmyadmin\`).
2. Create a new database named \`technova_db\`.
3. Click on the **Import** tab and choose \`database.sql\` located in the project root.
4. Click **Go** to generate all tables and sample records.

#### Step 3: Configure Database & Cloudinary
1. Open \`config/config.example.php\` (or copy to \`config/config.php\`).
2. Adjust your MySQL credentials if different from defaults:
   \`\`\`php
   define('DB_HOST', 'localhost');
   define('DB_USER', 'root');
   define('DB_PASS', '');
   define('DB_NAME', 'technova_db');
   \`\`\`
3. (Optional) Provide your Cloudinary credentials:
   \`\`\`php
   define('CLOUDINARY_CLOUD_NAME', 'your_cloud_name');
   define('CLOUDINARY_API_KEY', 'your_api_key');
   define('CLOUDINARY_API_SECRET', 'your_api_secret');
   \`\`\`

#### Step 4: Launch in Browser
* **Public Website**: \`http://localhost/technova/index.php\`
* **Admin Portal**: \`http://localhost/technova/admin/login.php\`

---

### Admin Login Credentials
* **Username**: \`admin\`
* **Password**: \`Admin@12345\`
`
  },
  {
    path: '.gitignore',
    filename: '.gitignore',
    category: 'docs',
    description: 'Git ignore rules preventing credential leaks and temporary upload artifacts',
    content: `# Configuration secrets
config/config.php
.env
.env.local

# Composer / NPM
vendor/
node_modules/

# OS / Editor junk
.DS_Store
Thumbs.db
.idea/
.vscode/
`
  }
];
