<?php
/**
 * Certification Controller
 */

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/response.php';
require_once __DIR__ . '/../helpers/validation.php';
require_once __DIR__ . '/../middleware/auth.php';

class CertificationController {
    /**
     * Get All Certifications (Public)
     */
    public static function getAll(): void {
        $db = Database::getConnection();
        $stmt = $db->query("SELECT * FROM certifications ORDER BY issue_date DESC, id DESC");
        $certs = $stmt->fetchAll();

        Response::success($certs, 'Certifications retrieved successfully');
    }

    /**
     * Create Certification (Admin Only)
     */
    public static function create(): void {
        AuthMiddleware::requireAuth();
        $input = Validator::getJsonInput();

        $errors = Validator::requireFields($input, ['title', 'organization']);
        if (!empty($errors)) {
            Response::error('Validation failed', 422, $errors);
        }

        $title = trim($input['title']);
        $organization = trim($input['organization']);
        $issue_date = trim($input['issue_date'] ?? '');
        $description = trim($input['description'] ?? '');
        $certificate_image = trim($input['certificate_image'] ?? '');
        $credential_url = trim($input['credential_url'] ?? '');

        $db = Database::getConnection();
        $stmt = $db->prepare("
            INSERT INTO certifications (title, organization, issue_date, description, certificate_image, credential_url)
            VALUES (?, ?, ?, ?, ?, ?)
        ");
        $stmt->execute([$title, $organization, $issue_date, $description, $certificate_image, $credential_url]);

        $newId = (int)$db->lastInsertId();
        $newCert = $db->query("SELECT * FROM certifications WHERE id = " . $newId)->fetch();

        Response::success($newCert, 'Certification created successfully', 201);
    }

    /**
     * Update Certification (Admin Only)
     */
    public static function update($id): void {
        AuthMiddleware::requireAuth();
        $input = Validator::getJsonInput();
        $id = (int)$id;

        $db = Database::getConnection();
        $checkStmt = $db->prepare("SELECT * FROM certifications WHERE id = ? LIMIT 1");
        $checkStmt->execute([$id]);
        $existing = $checkStmt->fetch();

        if (!$existing) {
            Response::error('Certification not found', 404);
        }

        $title = trim($input['title'] ?? $existing['title']);
        $organization = trim($input['organization'] ?? $existing['organization']);
        $issue_date = isset($input['issue_date']) ? trim($input['issue_date']) : $existing['issue_date'];
        $description = isset($input['description']) ? trim($input['description']) : ($existing['description'] ?? '');
        $certificate_image = isset($input['certificate_image']) ? trim($input['certificate_image']) : ($existing['certificate_image'] ?? '');
        $credential_url = isset($input['credential_url']) ? trim($input['credential_url']) : $existing['credential_url'];

        $stmt = $db->prepare("
            UPDATE certifications SET
                title = ?,
                organization = ?,
                issue_date = ?,
                description = ?,
                certificate_image = ?,
                credential_url = ?
            WHERE id = ?
        ");
        $stmt->execute([$title, $organization, $issue_date, $description, $certificate_image, $credential_url, $id]);

        $updated = $db->query("SELECT * FROM certifications WHERE id = " . $id)->fetch();
        Response::success($updated, 'Certification updated successfully');
    }

    /**
     * Delete Certification (Admin Only)
     */
    public static function delete($id): void {
        AuthMiddleware::requireAuth();
        $id = (int)$id;
        $db = Database::getConnection();

        $delStmt = $db->prepare("DELETE FROM certifications WHERE id = ?");
        $delStmt->execute([$id]);

        Response::success(null, 'Certification deleted successfully');
    }
}
