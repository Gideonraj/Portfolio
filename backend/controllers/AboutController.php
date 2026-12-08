<?php
/**
 * About Section Controller
 */

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/response.php';
require_once __DIR__ . '/../helpers/validation.php';
require_once __DIR__ . '/../middleware/auth.php';

class AboutController {
    /**
     * Get Public About Content
     */
    public static function get(): void {
        $db = Database::getConnection();
        $stmt = $db->query("SELECT * FROM about ORDER BY id ASC LIMIT 1");
        $about = $stmt->fetch();

        if (!$about) {
            $about = [
                'title' => 'About Me',
                'intro' => 'I am a full-stack software engineer passionate about transforming complex business challenges into elegant digital solutions.',
                'technical_background' => 'Extensive background in architecting end-to-end web applications with React, PHP, Laravel, and MySQL.',
                'software_interests' => 'Modern Web Architecture, Cloud Infrastructure, Mobile Development, Clean Code & API Design.',
                'career_objectives' => 'To lead high-impact engineering teams and build resilient software products.',
                'profile_image' => '',
                'opportunity_availability' => 'Available for Full-Time & Consulting Roles',
                'location' => 'Kolkata, India (Remote & Worldwide)'
            ];
        }

        Response::success($about, 'About content retrieved successfully');
    }

    /**
     * Update About Content (Admin Only)
     */
    public static function update(): void {
        AuthMiddleware::requireAuth();
        $input = Validator::getJsonInput();

        $errors = Validator::requireFields($input, ['intro']);
        if (!empty($errors)) {
            Response::error('Validation failed', 422, $errors);
        }

        $db = Database::getConnection();
        $stmt = $db->query("SELECT id FROM about LIMIT 1");
        $existing = $stmt->fetch();

        $title = trim($input['title'] ?? 'About Me');
        $intro = trim($input['intro'] ?? '');
        $technical_background = trim($input['technical_background'] ?? '');
        $software_interests = trim($input['software_interests'] ?? '');
        $career_objectives = trim($input['career_objectives'] ?? '');
        $profile_image = trim($input['profile_image'] ?? '');
        $opportunity_availability = trim($input['opportunity_availability'] ?? 'Available for Full-Time Opportunities');
        $location = trim($input['location'] ?? 'Remote / Worldwide');

        if ($existing) {
            $stmt = $db->prepare("
                UPDATE about SET
                    title = ?,
                    intro = ?,
                    technical_background = ?,
                    software_interests = ?,
                    career_objectives = ?,
                    profile_image = ?,
                    opportunity_availability = ?,
                    location = ?
                WHERE id = ?
            ");
            $stmt->execute([
                $title, $intro, $technical_background, $software_interests,
                $career_objectives, $profile_image, $opportunity_availability,
                $location, $existing['id']
            ]);
        } else {
            $stmt = $db->prepare("
                INSERT INTO about (
                    title, intro, technical_background, software_interests,
                    career_objectives, profile_image, opportunity_availability, location
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            ");
            $stmt->execute([
                $title, $intro, $technical_background, $software_interests,
                $career_objectives, $profile_image, $opportunity_availability, $location
            ]);
        }

        $updated = $db->query("SELECT * FROM about ORDER BY id ASC LIMIT 1")->fetch();
        Response::success($updated, 'About content updated successfully');
    }
}
