<?php
/**
 * Settings & SEO Controller
 */

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/response.php';
require_once __DIR__ . '/../helpers/validation.php';
require_once __DIR__ . '/../middleware/auth.php';

class SettingsController {
    /**
     * Get Public Settings & SEO info
     */
    public static function get(): void {
        $db = Database::getConnection();
        $stmt = $db->query("SELECT * FROM site_settings ORDER BY id ASC LIMIT 1");
        $settings = $stmt->fetch();

        if (!$settings) {
            $settings = [
                'site_name' => 'Software Developer Portfolio',
                'tagline' => 'Building Digital Experiences Through Code & Creativity.',
                'meta_description' => 'Portfolio of Full-Stack Software Developer.',
                'meta_keywords' => 'Software Developer, React, PHP, MySQL',
                'author_name' => 'Software Developer',
                'contact_email' => '',
                'github_url' => '',
                'linkedin_url' => '',
                'resume_url' => '',
                'is_maintenance' => 0
            ];
        }

        Response::success($settings, 'Settings retrieved successfully');
    }

    /**
     * Update Settings (Admin Only)
     */
    public static function update(): void {
        AuthMiddleware::requireAuth();
        $input = Validator::getJsonInput();

        $db = Database::getConnection();
        $stmt = $db->query("SELECT id FROM site_settings LIMIT 1");
        $existing = $stmt->fetch();

        $site_name = trim($input['site_name'] ?? 'Portfolio');
        $tagline = trim($input['tagline'] ?? '');
        $meta_description = trim($input['meta_description'] ?? '');
        $meta_keywords = trim($input['meta_keywords'] ?? '');
        $author_name = trim($input['author_name'] ?? '');
        $contact_email = trim($input['contact_email'] ?? '');
        $github_url = trim($input['github_url'] ?? '');
        $linkedin_url = trim($input['linkedin_url'] ?? '');
        $resume_url = trim($input['resume_url'] ?? '');
        $is_maintenance = !empty($input['is_maintenance']) ? 1 : 0;

        if ($existing) {
            $stmt = $db->prepare("
                UPDATE site_settings SET
                    site_name = ?,
                    tagline = ?,
                    meta_description = ?,
                    meta_keywords = ?,
                    author_name = ?,
                    contact_email = ?,
                    github_url = ?,
                    linkedin_url = ?,
                    resume_url = ?,
                    is_maintenance = ?
                WHERE id = ?
            ");
            $stmt->execute([
                $site_name, $tagline, $meta_description, $meta_keywords,
                $author_name, $contact_email, $github_url, $linkedin_url,
                $resume_url, $is_maintenance, $existing['id']
            ]);
        } else {
            $stmt = $db->prepare("
                INSERT INTO site_settings (
                    site_name, tagline, meta_description, meta_keywords,
                    author_name, contact_email, github_url, linkedin_url,
                    resume_url, is_maintenance
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ");
            $stmt->execute([
                $site_name, $tagline, $meta_description, $meta_keywords,
                $author_name, $contact_email, $github_url, $linkedin_url,
                $resume_url, $is_maintenance
            ]);
        }

        $updated = $db->query("SELECT * FROM site_settings ORDER BY id ASC LIMIT 1")->fetch();
        Response::success($updated, 'Settings updated successfully');
    }
}
