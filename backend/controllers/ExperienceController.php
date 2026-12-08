<?php
/**
 * Experience Controller
 */

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/response.php';
require_once __DIR__ . '/../helpers/validation.php';
require_once __DIR__ . '/../middleware/auth.php';

class ExperienceController {
    /**
     * Get All Experience (Public)
     */
    public static function getAll(): void {
        $db = Database::getConnection();
        $stmt = $db->query("SELECT * FROM experience ORDER BY display_order ASC, id DESC");
        $experience = $stmt->fetchAll();

        Response::success($experience, 'Experience entries retrieved successfully');
    }

    /**
     * Create Experience (Admin Only)
     */
    public static function create(): void {
        AuthMiddleware::requireAuth();
        $input = Validator::getJsonInput();

        $errors = Validator::requireFields($input, ['organization', 'position', 'start_date']);
        if (!empty($errors)) {
            Response::error('Validation failed', 422, $errors);
        }

        $organization = trim($input['organization']);
        $position = trim($input['position']);
        $type = trim($input['type'] ?? 'Virtual Training / Industry Simulation');
        $technologies = trim($input['technologies'] ?? '');
        $start_date = trim($input['start_date']);
        $end_date = !empty($input['end_date']) ? trim($input['end_date']) : null;
        $description = trim($input['description'] ?? '');
        $currently_working = !empty($input['currently_working']) ? 1 : 0;
        $display_order = isset($input['display_order']) ? (int)$input['display_order'] : 0;

        $db = Database::getConnection();
        $stmt = $db->prepare("
            INSERT INTO experience (
                organization, position, type, technologies, start_date, end_date,
                description, currently_working, display_order
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        ");
        $stmt->execute([
            $organization, $position, $type, $technologies, $start_date, $end_date,
            $description, $currently_working, $display_order
        ]);

        $newId = (int)$db->lastInsertId();
        $newExp = $db->query("SELECT * FROM experience WHERE id = " . $newId)->fetch();

        Response::success($newExp, 'Experience created successfully', 201);
    }

    /**
     * Update Experience (Admin Only)
     */
    public static function update($id): void {
        AuthMiddleware::requireAuth();
        $input = Validator::getJsonInput();
        $id = (int)$id;

        $db = Database::getConnection();
        $checkStmt = $db->prepare("SELECT * FROM experience WHERE id = ? LIMIT 1");
        $checkStmt->execute([$id]);
        $existing = $checkStmt->fetch();

        if (!$existing) {
            Response::error('Experience entry not found', 404);
        }

        $organization = trim($input['organization'] ?? $existing['organization']);
        $position = trim($input['position'] ?? $existing['position']);
        $type = isset($input['type']) ? trim($input['type']) : ($existing['type'] ?? 'Virtual Training / Industry Simulation');
        $technologies = isset($input['technologies']) ? trim($input['technologies']) : ($existing['technologies'] ?? '');
        $start_date = trim($input['start_date'] ?? $existing['start_date']);
        $end_date = isset($input['end_date']) ? trim($input['end_date']) : $existing['end_date'];
        $description = isset($input['description']) ? trim($input['description']) : $existing['description'];
        $currently_working = isset($input['currently_working']) ? ($input['currently_working'] ? 1 : 0) : $existing['currently_working'];
        $display_order = isset($input['display_order']) ? (int)$input['display_order'] : $existing['display_order'];

        $stmt = $db->prepare("
            UPDATE experience SET
                organization = ?,
                position = ?,
                type = ?,
                technologies = ?,
                start_date = ?,
                end_date = ?,
                description = ?,
                currently_working = ?,
                display_order = ?
            WHERE id = ?
        ");
        $stmt->execute([
            $organization, $position, $type, $technologies, $start_date, $end_date,
            $description, $currently_working, $display_order, $id
        ]);

        $updated = $db->query("SELECT * FROM experience WHERE id = " . $id)->fetch();
        Response::success($updated, 'Experience updated successfully');
    }

    /**
     * Delete Experience (Admin Only)
     */
    public static function delete($id): void {
        AuthMiddleware::requireAuth();
        $id = (int)$id;
        $db = Database::getConnection();

        $delStmt = $db->prepare("DELETE FROM experience WHERE id = ?");
        $delStmt->execute([$id]);

        Response::success(null, 'Experience deleted successfully');
    }
}
