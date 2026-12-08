<?php
/**
 * Education Controller
 */

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/response.php';
require_once __DIR__ . '/../helpers/validation.php';
require_once __DIR__ . '/../middleware/auth.php';

class EducationController {
    /**
     * Get All Education (Public)
     */
    public static function getAll(): void {
        $db = Database::getConnection();
        $stmt = $db->query("SELECT * FROM education ORDER BY start_year DESC, id DESC");
        $education = $stmt->fetchAll();

        Response::success($education, 'Education records retrieved successfully');
    }

    /**
     * Create Education (Admin Only)
     */
    public static function create(): void {
        AuthMiddleware::requireAuth();
        $input = Validator::getJsonInput();

        $errors = Validator::requireFields($input, ['institution', 'degree', 'field']);
        if (!empty($errors)) {
            Response::error('Validation failed', 422, $errors);
        }

        $institution = trim($input['institution']);
        $degree = trim($input['degree']);
        $field = trim($input['field']);
        $start_year = trim($input['start_year'] ?? '');
        $end_year = trim($input['end_year'] ?? '');
        $description = trim($input['description'] ?? '');

        $db = Database::getConnection();
        $stmt = $db->prepare("
            INSERT INTO education (institution, degree, field, start_year, end_year, description)
            VALUES (?, ?, ?, ?, ?, ?)
        ");
        $stmt->execute([$institution, $degree, $field, $start_year, $end_year, $description]);

        $newId = (int)$db->lastInsertId();
        $newEdu = $db->query("SELECT * FROM education WHERE id = " . $newId)->fetch();

        Response::success($newEdu, 'Education entry created successfully', 201);
    }

    /**
     * Update Education (Admin Only)
     */
    public static function update($id): void {
        AuthMiddleware::requireAuth();
        $input = Validator::getJsonInput();
        $id = (int)$id;

        $db = Database::getConnection();
        $checkStmt = $db->prepare("SELECT * FROM education WHERE id = ? LIMIT 1");
        $checkStmt->execute([$id]);
        $existing = $checkStmt->fetch();

        if (!$existing) {
            Response::error('Education entry not found', 404);
        }

        $institution = trim($input['institution'] ?? $existing['institution']);
        $degree = trim($input['degree'] ?? $existing['degree']);
        $field = trim($input['field'] ?? $existing['field']);
        $start_year = isset($input['start_year']) ? trim($input['start_year']) : $existing['start_year'];
        $end_year = isset($input['end_year']) ? trim($input['end_year']) : $existing['end_year'];
        $description = isset($input['description']) ? trim($input['description']) : $existing['description'];

        $stmt = $db->prepare("
            UPDATE education SET
                institution = ?,
                degree = ?,
                field = ?,
                start_year = ?,
                end_year = ?,
                description = ?
            WHERE id = ?
        ");
        $stmt->execute([$institution, $degree, $field, $start_year, $end_year, $description, $id]);

        $updated = $db->query("SELECT * FROM education WHERE id = " . $id)->fetch();
        Response::success($updated, 'Education entry updated successfully');
    }

    /**
     * Delete Education (Admin Only)
     */
    public static function delete($id): void {
        AuthMiddleware::requireAuth();
        $id = (int)$id;
        $db = Database::getConnection();

        $delStmt = $db->prepare("DELETE FROM education WHERE id = ?");
        $delStmt->execute([$id]);

        Response::success(null, 'Education entry deleted successfully');
    }
}
