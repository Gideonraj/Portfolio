<?php
/**
 * Hero Section Controller
 */

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/response.php';
require_once __DIR__ . '/../helpers/validation.php';
require_once __DIR__ . '/../middleware/auth.php';

class HeroController {
    /**
     * Get Public Hero Content
     */
    public static function get(): void {
        $db = Database::getConnection();
        $stmt = $db->query("SELECT * FROM hero ORDER BY id ASC LIMIT 1");
        $hero = $stmt->fetch();

        if (!$hero) {
            $hero = [
                'badge_text' => 'Open to Internship & Full-Time Opportunities',
                'greeting' => 'Hello, I\'m a Software Developer',
                'headline' => 'Building Digital Experiences Through Code & Creativity.',
                'subheadline' => 'Passionate full-stack developer dedicated to crafting scalable web applications, intuitive user interfaces, and robust APIs.',
                'primary_cta_text' => 'View Projects',
                'primary_cta_link' => '#projects',
                'secondary_cta_text' => 'Contact Me',
                'secondary_cta_link' => '#contact',
                'resume_button_text' => 'Download Resume',
                'profile_image' => ''
            ];
        }

        Response::success($hero, 'Hero content retrieved successfully');
    }

    /**
     * Update Hero Content (Admin Only)
     */
    public static function update(): void {
        AuthMiddleware::requireAuth();
        $input = Validator::getJsonInput();

        $errors = Validator::requireFields($input, ['headline']);
        if (!empty($errors)) {
            Response::error('Validation failed', 422, $errors);
        }

        $db = Database::getConnection();
        $stmt = $db->query("SELECT id FROM hero LIMIT 1");
        $existing = $stmt->fetch();

        $badge_text = trim($input['badge_text'] ?? 'Open to Internship & Full-Time Opportunities');
        $greeting = trim($input['greeting'] ?? 'Hello, I\'m a Software Developer');
        $headline = trim($input['headline'] ?? 'Building Digital Experiences Through Code & Creativity.');
        $subheadline = trim($input['subheadline'] ?? '');
        $primary_cta_text = trim($input['primary_cta_text'] ?? 'View Projects');
        $primary_cta_link = trim($input['primary_cta_link'] ?? '#projects');
        $secondary_cta_text = trim($input['secondary_cta_text'] ?? 'Contact Me');
        $secondary_cta_link = trim($input['secondary_cta_link'] ?? '#contact');
        $resume_button_text = trim($input['resume_button_text'] ?? 'Download Resume');
        $profile_image = trim($input['profile_image'] ?? '');

        if ($existing) {
            $stmt = $db->prepare("
                UPDATE hero SET
                    badge_text = ?,
                    greeting = ?,
                    headline = ?,
                    subheadline = ?,
                    primary_cta_text = ?,
                    primary_cta_link = ?,
                    secondary_cta_text = ?,
                    secondary_cta_link = ?,
                    resume_button_text = ?,
                    profile_image = ?
                WHERE id = ?
            ");
            $stmt->execute([
                $badge_text, $greeting, $headline, $subheadline,
                $primary_cta_text, $primary_cta_link,
                $secondary_cta_text, $secondary_cta_link,
                $resume_button_text, $profile_image, $existing['id']
            ]);
        } else {
            $stmt = $db->prepare("
                INSERT INTO hero (
                    badge_text, greeting, headline, subheadline,
                    primary_cta_text, primary_cta_link,
                    secondary_cta_text, secondary_cta_link,
                    resume_button_text, profile_image
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ");
            $stmt->execute([
                $badge_text, $greeting, $headline, $subheadline,
                $primary_cta_text, $primary_cta_link,
                $secondary_cta_text, $secondary_cta_link,
                $resume_button_text, $profile_image
            ]);
        }

        $updated = $db->query("SELECT * FROM hero ORDER BY id ASC LIMIT 1")->fetch();
        Response::success($updated, 'Hero content updated successfully');
    }
}
