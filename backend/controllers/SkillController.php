<?php
/**
 * Skill Controller
 */

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/response.php';
require_once __DIR__ . '/../helpers/validation.php';
require_once __DIR__ . '/../middleware/auth.php';

class SkillController {
    /**
     * Get All Skills (Public)
     */
    public static function getAll(): void {
        $db = Database::getConnection();
        $stmt = $db->query("SELECT * FROM skills ORDER BY category ASC, display_order ASC, id ASC");
        $skills = $stmt->fetchAll();

        // Also group by category for convenience
        $grouped = [];
        foreach ($skills as $skill) {
            $cat = $skill['category'];
            if (!isset($grouped[$cat])) {
                $grouped[$cat] = [];
            }
            $grouped[$cat][] = $skill;
        }

        Response::success([
            'all'     => $skills,
            'grouped' => $grouped
        ], 'Skills retrieved successfully');
    }

    /**
     * Create Skill (Admin Only)
     */
    public static function create(): void {
        AuthMiddleware::requireAuth();
        $input = Validator::getJsonInput();

        $errors = Validator::requireFields($input, ['name', 'category']);
        if (!empty($errors)) {
            Response::error('Validation failed', 422, $errors);
        }

        $name = trim($input['name']);
        $category = trim($input['category']);
        $icon = trim($input['icon'] ?? 'Code');
        $proficiency = isset($input['proficiency']) && $input['proficiency'] !== '' ? (int)$input['proficiency'] : null;
        $display_order = isset($input['display_order']) ? (int)$input['display_order'] : 0;

        $db = Database::getConnection();
        $stmt = $db->prepare("
            INSERT INTO skills (name, category, icon, proficiency, display_order)
            VALUES (?, ?, ?, ?, ?)
        ");
        $stmt->execute([$name, $category, $icon, $proficiency, $display_order]);

        $newId = (int)$db->lastInsertId();
        $newSkill = $db->query("SELECT * FROM skills WHERE id = " . $newId)->fetch();

        Response::success($newSkill, 'Skill created successfully', 201);
    }

    /**
     * Update Skill (Admin Only)
     */
    public static function update($id): void {
        AuthMiddleware::requireAuth();
        $input = Validator::getJsonInput();
        $id = (int)$id;

        $db = Database::getConnection();
        $checkStmt = $db->prepare("SELECT * FROM skills WHERE id = ? LIMIT 1");
        $checkStmt->execute([$id]);
        $existing = $checkStmt->fetch();

        if (!$existing) {
            Response::error('Skill not found', 404);
        }

        $name = trim($input['name'] ?? $existing['name']);
        $category = trim($input['category'] ?? $existing['category']);
        $icon = trim($input['icon'] ?? $existing['icon']);
        $proficiency = isset($input['proficiency']) && $input['proficiency'] !== '' ? (int)$input['proficiency'] : null;
        $display_order = isset($input['display_order']) ? (int)$input['display_order'] : $existing['display_order'];

        $stmt = $db->prepare("
            UPDATE skills SET
                name = ?,
                category = ?,
                icon = ?,
                proficiency = ?,
                display_order = ?
            WHERE id = ?
        ");
        $stmt->execute([$name, $category, $icon, $proficiency, $display_order, $id]);

        $updated = $db->query("SELECT * FROM skills WHERE id = " . $id)->fetch();
        Response::success($updated, 'Skill updated successfully');
    }

    /**
     * Delete Skill (Admin Only)
     */
    public static function delete($id): void {
        AuthMiddleware::requireAuth();
        $id = (int)$id;
        $db = Database::getConnection();

        $delStmt = $db->prepare("DELETE FROM skills WHERE id = ?");
        $delStmt->execute([$id]);

        Response::success(null, 'Skill deleted successfully');
    }
}
