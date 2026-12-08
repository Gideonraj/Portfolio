<?php
/**
 * Profile Controller
 */

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/response.php';
require_once __DIR__ . '/../helpers/validation.php';
require_once __DIR__ . '/../middleware/auth.php';

class ProfileController {
    /**
     * Get Public Profile
     */
    public static function get(): void {
        $db = Database::getConnection();
        $stmt = $db->query("SELECT * FROM profile ORDER BY id ASC LIMIT 1");
        $profile = $stmt->fetch();

        if (!$profile) {
            // Fallback default
            $profile = [
                'name' => 'Software Developer',
                'role' => 'Full-Stack Developer',
                'tagline' => 'Building thoughtful digital experiences.',
                'about' => '',
                'profile_image' => '',
                'resume_path' => '',
                'email' => '',
                'github_url' => '',
                'linkedin_url' => '',
                'location' => '',
                'availability' => 'Available for new opportunities'
            ];
        }

        Response::success($profile, 'Profile retrieved successfully');
    }

    /**
     * Update Profile (Admin Only)
     */
    public static function update(): void {
        AuthMiddleware::requireAuth();
        $input = Validator::getJsonInput();

        $errors = Validator::requireFields($input, ['name', 'role']);
        if (!empty($errors)) {
            Response::error('Validation failed', 422, $errors);
        }

        $db = Database::getConnection();

        // Check if profile exists
        $stmt = $db->query("SELECT id FROM profile LIMIT 1");
        $existing = $stmt->fetch();

        $name = trim($input['name'] ?? '');
        $role = trim($input['role'] ?? '');
        $tagline = trim($input['tagline'] ?? '');
        $about = trim($input['about'] ?? '');
        $profile_image = trim($input['profile_image'] ?? '');
        $resume_path = trim($input['resume_path'] ?? '');
        $email = trim($input['email'] ?? '');
        $github_url = trim($input['github_url'] ?? '');
        $linkedin_url = trim($input['linkedin_url'] ?? '');
        $location = trim($input['location'] ?? '');
        $availability = trim($input['availability'] ?? 'Available for new opportunities');

        if ($existing) {
            $updateStmt = $db->prepare("
                UPDATE profile SET
                    name = ?,
                    role = ?,
                    tagline = ?,
                    about = ?,
                    profile_image = ?,
                    resume_path = ?,
                    email = ?,
                    github_url = ?,
                    linkedin_url = ?,
                    location = ?,
                    availability = ?
                WHERE id = ?
            ");
            $updateStmt->execute([
                $name, $role, $tagline, $about, $profile_image,
                $resume_path, $email, $github_url, $linkedin_url,
                $location, $availability, $existing['id']
            ]);
        } else {
            $insertStmt = $db->prepare("
                INSERT INTO profile (
                    name, role, tagline, about, profile_image,
                    resume_path, email, github_url, linkedin_url,
                    location, availability
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ");
            $insertStmt->execute([
                $name, $role, $tagline, $about, $profile_image,
                $resume_path, $email, $github_url, $linkedin_url,
                $location, $availability
            ]);
        }

        // Return updated profile
        $updated = $db->query("SELECT * FROM profile ORDER BY id ASC LIMIT 1")->fetch();
        Response::success($updated, 'Profile updated successfully');
    }
}
