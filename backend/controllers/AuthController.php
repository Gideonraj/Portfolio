<?php
/**
 * Authentication Controller
 */

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/response.php';
require_once __DIR__ . '/../helpers/validation.php';
require_once __DIR__ . '/../middleware/auth.php';

class AuthController {
    /**
     * Admin Login
     */
    public static function login(): void {
        $input = Validator::getJsonInput();
        $errors = Validator::requireFields($input, ['email', 'password']);

        if (!empty($errors)) {
            Response::error('Validation failed', 422, $errors);
        }

        $email = trim($input['email']);
        $password = trim($input['password']);

        // Rate limiting check using session
        if (!isset($_SESSION['login_attempts'])) {
            $_SESSION['login_attempts'] = 0;
            $_SESSION['last_attempt_time'] = time();
        }

        // In development mode or local testing (localhost / 127.0.0.1), reset failed attempts counter
        $isLocal = in_array($_SERVER['REMOTE_ADDR'] ?? '', ['127.0.0.1', '::1', 'localhost']) || (defined('APP_DEBUG') && APP_DEBUG);
        if ($isLocal || (time() - ($_SESSION['last_attempt_time'] ?? 0) > 120)) {
            $_SESSION['login_attempts'] = 0;
            $_SESSION['last_attempt_time'] = time();
        }

        if (!$isLocal && ($_SESSION['login_attempts'] ?? 0) >= 15) {
            Response::error('Too many failed login attempts. Please wait 15 minutes before trying again.', 429);
        }

        $db = Database::getConnection();
        $stmt = $db->prepare("SELECT id, name, email, password_hash FROM admins WHERE email = ? LIMIT 1");
        $stmt->execute([$email]);
        $admin = $stmt->fetch();

        if (!$admin || !password_verify($password, $admin['password_hash'])) {
            $_SESSION['login_attempts']++;
            $_SESSION['last_attempt_time'] = time();
            Response::error('Invalid email or password.', 401);
        }

        // Login successful - reset attempts
        $_SESSION['login_attempts'] = 0;

        // Session ID regeneration to prevent session fixation
        session_regenerate_id(true);

        $_SESSION['admin_id'] = $admin['id'];
        $_SESSION['admin_email'] = $admin['email'];
        $_SESSION['admin_name'] = $admin['name'];

        $csrfToken = Validator::getCsrfToken();

        Response::success([
            'admin' => [
                'id'    => $admin['id'],
                'name'  => $admin['name'],
                'email' => $admin['email']
            ],
            'csrf_token' => $csrfToken
        ], 'Login successful');
    }

    /**
     * Get Current Authenticated Admin
     */
    public static function me(): void {
        $admin = AuthMiddleware::requireAuth();
        $csrfToken = Validator::getCsrfToken();

        Response::success([
            'admin' => [
                'id'         => $admin['id'],
                'name'       => $admin['name'],
                'email'      => $admin['email'],
                'created_at' => $admin['created_at']
            ],
            'csrf_token' => $csrfToken
        ], 'Authenticated user retrieved');
    }

    /**
     * Admin Logout
     */
    public static function logout(): void {
        $_SESSION = [];

        if (ini_get("session.use_cookies")) {
            $params = session_get_cookie_params();
            setcookie(
                session_name(),
                '',
                time() - 42000,
                $params["path"],
                $params["domain"],
                $params["secure"],
                $params["httponly"]
            );
        }

        session_destroy();
        Response::success(null, 'Logged out successfully');
    }
}
