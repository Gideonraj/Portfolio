<?php
/**
 * Project Controller
 */

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/response.php';
require_once __DIR__ . '/../helpers/validation.php';
require_once __DIR__ . '/../middleware/auth.php';

class ProjectController {
    /**
     * Get All Projects (Public)
     */
    public static function getAll(): void {
        $db = Database::getConnection();

        $category = $_GET['category'] ?? null;
        $featured = isset($_GET['featured']) ? (int)$_GET['featured'] : null;

        $sql = "SELECT * FROM projects WHERE 1=1";
        $params = [];

        if (!empty($category) && $category !== 'All') {
            $sql .= " AND category = ?";
            $params[] = $category;
        }

        if ($featured !== null) {
            $sql .= " AND featured = ?";
            $params[] = $featured;
        }

        $sql .= " ORDER BY display_order ASC, created_at DESC";

        $stmt = $db->prepare($sql);
        $stmt->execute($params);
        $projects = $stmt->fetchAll();

        Response::success($projects, 'Projects retrieved successfully');
    }

    /**
     * Get Project By ID or Slug (Public)
     */
    public static function getById($identifier): void {
        $db = Database::getConnection();

        if (is_numeric($identifier)) {
            $stmt = $db->prepare("SELECT * FROM projects WHERE id = ? LIMIT 1");
        } else {
            $stmt = $db->prepare("SELECT * FROM projects WHERE slug = ? LIMIT 1");
        }

        $stmt->execute([$identifier]);
        $project = $stmt->fetch();

        if (!$project) {
            Response::error('Project not found', 404);
        }

        Response::success($project, 'Project retrieved successfully');
    }

    /**
     * Create Project (Admin Only)
     */
    public static function create(): void {
        AuthMiddleware::requireAuth();
        $input = Validator::getJsonInput();

        $errors = Validator::requireFields($input, ['title', 'description']);
        if (!empty($errors)) {
            Response::error('Validation failed', 422, $errors);
        }

        $title = trim($input['title']);
        $slug = !empty($input['slug']) ? Validator::slugify($input['slug']) : Validator::slugify($title);
        $description = trim($input['description']);
        $long_description = trim($input['long_description'] ?? '');
        $image = trim($input['image'] ?? '');
        $tech_stack = trim($input['tech_stack'] ?? '');
        $github_url = trim($input['github_url'] ?? '');
        $live_url = trim($input['live_url'] ?? '');
        $category = trim($input['category'] ?? 'Full Stack');
        $featured = !empty($input['featured']) ? 1 : 0;
        $display_order = isset($input['display_order']) ? (int)$input['display_order'] : 0;

        $db = Database::getConnection();

        // Ensure unique slug
        $origSlug = $slug;
        $counter = 1;
        while (true) {
            $checkStmt = $db->prepare("SELECT id FROM projects WHERE slug = ? LIMIT 1");
            $checkStmt->execute([$slug]);
            if (!$checkStmt->fetch()) break;
            $slug = $origSlug . '-' . $counter++;
        }

        $stmt = $db->prepare("
            INSERT INTO projects (
                title, slug, description, long_description, image,
                tech_stack, github_url, live_url, category, featured, display_order
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ");

        $stmt->execute([
            $title, $slug, $description, $long_description, $image,
            $tech_stack, $github_url, $live_url, $category, $featured, $display_order
        ]);

        $newId = (int)$db->lastInsertId();
        $newProject = $db->query("SELECT * FROM projects WHERE id = " . $newId)->fetch();

        Response::success($newProject, 'Project created successfully', 201);
    }

    /**
     * Update Project (Admin Only)
     */
    public static function update($id): void {
        AuthMiddleware::requireAuth();
        $input = Validator::getJsonInput();

        $id = (int)$id;
        $db = Database::getConnection();

        $checkStmt = $db->prepare("SELECT * FROM projects WHERE id = ? LIMIT 1");
        $checkStmt->execute([$id]);
        $existing = $checkStmt->fetch();

        if (!$existing) {
            Response::error('Project not found', 404);
        }

        $title = trim($input['title'] ?? $existing['title']);
        $description = trim($input['description'] ?? $existing['description']);
        $long_description = isset($input['long_description']) ? trim($input['long_description']) : $existing['long_description'];
        $image = isset($input['image']) ? trim($input['image']) : $existing['image'];
        $tech_stack = isset($input['tech_stack']) ? trim($input['tech_stack']) : $existing['tech_stack'];
        $github_url = isset($input['github_url']) ? trim($input['github_url']) : $existing['github_url'];
        $live_url = isset($input['live_url']) ? trim($input['live_url']) : $existing['live_url'];
        $category = isset($input['category']) ? trim($input['category']) : $existing['category'];
        $featured = isset($input['featured']) ? ($input['featured'] ? 1 : 0) : $existing['featured'];
        $display_order = isset($input['display_order']) ? (int)$input['display_order'] : $existing['display_order'];

        $slug = $existing['slug'];
        if (!empty($input['slug']) && $input['slug'] !== $existing['slug']) {
            $slug = Validator::slugify($input['slug']);
            // Check uniqueness
            $slugCheck = $db->prepare("SELECT id FROM projects WHERE slug = ? AND id != ? LIMIT 1");
            $slugCheck->execute([$slug, $id]);
            if ($slugCheck->fetch()) {
                $slug .= '-' . time();
            }
        }

        $stmt = $db->prepare("
            UPDATE projects SET
                title = ?,
                slug = ?,
                description = ?,
                long_description = ?,
                image = ?,
                tech_stack = ?,
                github_url = ?,
                live_url = ?,
                category = ?,
                featured = ?,
                display_order = ?
            WHERE id = ?
        ");

        $stmt->execute([
            $title, $slug, $description, $long_description, $image,
            $tech_stack, $github_url, $live_url, $category, $featured, $display_order, $id
        ]);

        $updatedProject = $db->query("SELECT * FROM projects WHERE id = " . $id)->fetch();
        Response::success($updatedProject, 'Project updated successfully');
    }

    /**
     * Delete Project (Admin Only)
     */
    public static function delete($id): void {
        AuthMiddleware::requireAuth();
        $id = (int)$id;
        $db = Database::getConnection();

        $checkStmt = $db->prepare("SELECT * FROM projects WHERE id = ? LIMIT 1");
        $checkStmt->execute([$id]);
        $project = $checkStmt->fetch();

        if (!$project) {
            Response::error('Project not found', 404);
        }

        // Delete from database
        $delStmt = $db->prepare("DELETE FROM projects WHERE id = ?");
        $delStmt->execute([$id]);

        Response::success(null, 'Project deleted successfully');
    }
}
