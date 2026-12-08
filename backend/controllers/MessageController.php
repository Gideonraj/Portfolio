<?php
/**
 * Message / Contact Controller
 */

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/response.php';
require_once __DIR__ . '/../helpers/validation.php';
require_once __DIR__ . '/../middleware/auth.php';

class MessageController {
    /**
     * Public Contact Form Submission
     */
    public static function submit(): void {
        $input = Validator::getJsonInput();

        $errors = Validator::requireFields($input, ['name', 'email', 'subject', 'message']);

        $name = trim($input['name'] ?? '');
        $email = trim($input['email'] ?? '');
        $subject = trim($input['subject'] ?? '');
        $message = trim($input['message'] ?? '');

        if (!empty($email) && !Validator::isValidEmail($email)) {
            $errors['email'] = 'Please provide a valid email address.';
        }

        if (strlen($name) < 2) {
            $errors['name'] = 'Name must be at least 2 characters.';
        }

        if (strlen($message) < 10) {
            $errors['message'] = 'Message must be at least 10 characters long.';
        }

        if (!empty($errors)) {
            Response::error('Validation failed. Please correct the highlighted errors.', 422, $errors);
        }

        $db = Database::getConnection();
        $stmt = $db->prepare("
            INSERT INTO messages (name, email, subject, message, status)
            VALUES (?, ?, ?, ?, 'unread')
        ");
        $stmt->execute([$name, $email, $subject, $message]);

        Response::success([
            'id' => (int)$db->lastInsertId()
        ], 'Thank you for reaching out! Your message has been received successfully and I will get back to you promptly.', 201);
    }

    /**
     * Get All Contact Messages (Admin Only)
     */
    public static function getAll(): void {
        AuthMiddleware::requireAuth();
        $db = Database::getConnection();

        $status = $_GET['status'] ?? null;
        $sql = "SELECT * FROM messages WHERE 1=1";
        $params = [];

        if (!empty($status) && in_array($status, ['unread', 'read'], true)) {
            $sql .= " AND status = ?";
            $params[] = $status;
        }

        $sql .= " ORDER BY created_at DESC";

        $stmt = $db->prepare($sql);
        $stmt->execute($params);
        $messages = $stmt->fetchAll();

        // Also get counts
        $unreadCount = (int)$db->query("SELECT COUNT(*) FROM messages WHERE status = 'unread'")->fetchColumn();
        $totalCount = (int)$db->query("SELECT COUNT(*) FROM messages")->fetchColumn();

        Response::success([
            'messages'     => $messages,
            'unread_count' => $unreadCount,
            'total_count'  => $totalCount
        ], 'Messages retrieved successfully');
    }

    /**
     * Update Message Status (Admin Only)
     */
    public static function updateStatus($id): void {
        AuthMiddleware::requireAuth();
        $id = (int)$id;
        $input = Validator::getJsonInput();

        $status = $input['status'] ?? 'read';
        if (!in_array($status, ['unread', 'read'], true)) {
            $status = 'read';
        }

        $db = Database::getConnection();
        $stmt = $db->prepare("UPDATE messages SET status = ? WHERE id = ?");
        $stmt->execute([$status, $id]);

        $updated = $db->query("SELECT * FROM messages WHERE id = " . $id)->fetch();
        Response::success($updated, "Message marked as {$status}");
    }

    /**
     * Delete Message (Admin Only)
     */
    public static function delete($id): void {
        AuthMiddleware::requireAuth();
        $id = (int)$id;
        $db = Database::getConnection();

        $delStmt = $db->prepare("DELETE FROM messages WHERE id = ?");
        $delStmt->execute([$id]);

        Response::success(null, 'Message deleted successfully');
    }
}
