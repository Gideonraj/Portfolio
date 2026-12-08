<?php
/**
 * Authentication Middleware
 */

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/response.php';

class AuthMiddleware {
    /**
     * Check if user is logged in
     */
    public static function isAuthenticated(): bool {
        return !empty($_SESSION['admin_id']);
    }

    /**
     * Require authentication or abort with 401
     */
    public static function requireAuth(): array {
        if (!self::isAuthenticated()) {
            Response::error('Unauthorized. Please log in to access this resource.', 401);
        }

        $db = Database::getConnection();
        $stmt = $db->prepare("SELECT id, name, email, created_at FROM admins WHERE id = ? LIMIT 1");
        $stmt->execute([$_SESSION['admin_id']]);
        $admin = $stmt->fetch();

        if (!$admin) {
            // Session admin ID not found in database
            session_unset();
            session_destroy();
            Response::error('Session invalid or expired. Please log in again.', 401);
        }

        return $admin;
    }

    /**
     * Get current admin or null
     */
    public static function getAdmin(): ?array {
        if (!self::isAuthenticated()) {
            return null;
        }

        $db = Database::getConnection();
        $stmt = $db->prepare("SELECT id, name, email, created_at FROM admins WHERE id = ? LIMIT 1");
        $stmt->execute([$_SESSION['admin_id']]);
        $admin = $stmt->fetch();

        return $admin ?: null;
    }
}
