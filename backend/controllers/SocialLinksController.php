<?php
/**
 * Social Links Controller
 */

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/response.php';
require_once __DIR__ . '/../helpers/validation.php';
require_once __DIR__ . '/../middleware/auth.php';

class SocialLinksController {
    /**
     * Get All Social Links
     */
    public static function getAll(): void {
        $db = Database::getConnection();
        $stmt = $db->query("SELECT * FROM social_links WHERE is_active = 1 ORDER BY display_order ASC, id ASC");
        $links = $stmt->fetchAll();
        Response::success($links, 'Social links retrieved successfully');
    }

    /**
     * Create Social Link (Admin Only)
     */
    public static function create(): void {
        AuthMiddleware::requireAuth();
        $input = Validator::getJsonInput();

        $errors = Validator::requireFields($input, ['platform', 'url']);
        if (!empty($errors)) {
            Response::error('Validation failed', 422, $errors);
        }

        $platform = trim($input['platform']);
        $url = trim($input['url']);
        $icon = trim($input['icon'] ?? 'Globe');
        $display_order = (int)($input['display_order'] ?? 0);
        $is_active = isset($input['is_active']) ? (int)$input['is_active'] : 1;

        $db = Database::getConnection();
        $stmt = $db->prepare("
            INSERT INTO social_links (platform, url, icon, display_order, is_active)
            VALUES (?, ?, ?, ?, ?)
        ");
        $stmt->execute([$platform, $url, $icon, $display_order, $is_active]);

        $id = $db->lastInsertId();
        $created = $db->query("SELECT * FROM social_links WHERE id = $id")->fetch();

        Response::success($created, 'Social link created successfully', 201);
    }

    /**
     * Update Social Link (Admin Only)
     */
    public static function update($id): void {
        AuthMiddleware::requireAuth();
        $id = (int)$id;
        $input = Validator::getJsonInput();

        $db = Database::getConnection();
        $stmt = $db->prepare("SELECT * FROM social_links WHERE id = ?");
        $stmt->execute([$id]);
        $existing = $stmt->fetch();

        if (!$existing) {
            Response::error('Social link not found', 404);
        }

        $platform = trim($input['platform'] ?? $existing['platform']);
        $url = trim($input['url'] ?? $existing['url']);
        $icon = trim($input['icon'] ?? $existing['icon']);
        $display_order = isset($input['display_order']) ? (int)$input['display_order'] : (int)$existing['display_order'];
        $is_active = isset($input['is_active']) ? (int)$input['is_active'] : (int)$existing['is_active'];

        $stmt = $db->prepare("
            UPDATE social_links SET
                platform = ?,
                url = ?,
                icon = ?,
                display_order = ?,
                is_active = ?
            WHERE id = ?
        ");
        $stmt->execute([$platform, $url, $icon, $display_order, $is_active, $id]);

        $updated = $db->query("SELECT * FROM social_links WHERE id = $id")->fetch();
        Response::success($updated, 'Social link updated successfully');
    }

    /**
     * Delete Social Link (Admin Only)
     */
    public static function delete($id): void {
        AuthMiddleware::requireAuth();
        $id = (int)$id;

        $db = Database::getConnection();
        $stmt = $db->prepare("DELETE FROM social_links WHERE id = ?");
        $stmt->execute([$id]);

        Response::success(['id' => $id], 'Social link deleted successfully');
    }
}
