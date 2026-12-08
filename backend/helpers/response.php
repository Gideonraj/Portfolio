<?php
/**
 * Response and CORS Helper
 */

require_once __DIR__ . '/../config/config.php';

class Response {
    /**
     * Handle CORS headers and preflight requests
     */
    public static function handleCors(): void {
        $origin = $_SERVER['HTTP_ORIGIN'] ?? '';

        if (in_array($origin, CORS_ALLOWED_ORIGINS, true)) {
            header("Access-Control-Allow-Origin: $origin");
            header("Access-Control-Allow-Credentials: true");
        } else {
            // Default to first origin or wildcard if origin absent
            if (!empty($origin)) {
                header("Access-Control-Allow-Origin: $origin");
                header("Access-Control-Allow-Credentials: true");
            } else {
                header("Access-Control-Allow-Origin: *");
            }
        }

        header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
        header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With, X-CSRF-Token");
        header("Access-Control-Max-Age: 86400");

        // Production Security Headers
        header("X-Content-Type-Options: nosniff");
        header("X-Frame-Options: SAMEORIGIN");
        header("X-XSS-Protection: 1; mode=block");
        header("Referrer-Policy: strict-origin-when-cross-origin");

        // Handle preflight OPTIONS request
        if (isset($_SERVER['REQUEST_METHOD']) && $_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
            http_response_code(204);
            exit;
        }
    }

    /**
     * Standard JSON response
     */
    public static function json($data = null, int $statusCode = 200, string $message = '', bool $success = true): void {
        self::handleCors();
        http_response_code($statusCode);
        header('Content-Type: application/json; charset=utf-8');

        $response = [
            'success' => $success,
            'status'  => $statusCode,
            'message' => $message,
            'data'    => $data
        ];

        echo json_encode($response, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
        exit;
    }

    /**
     * Success shortcut
     */
    public static function success($data = null, string $message = 'Success', int $statusCode = 200): void {
        self::json($data, $statusCode, $message, true);
    }

    /**
     * Error shortcut
     */
    public static function error(string $message = 'An error occurred', int $statusCode = 400, $errors = null): void {
        self::handleCors();
        http_response_code($statusCode);
        header('Content-Type: application/json; charset=utf-8');

        $response = [
            'success' => false,
            'status'  => $statusCode,
            'message' => $message,
            'errors'  => $errors
        ];

        echo json_encode($response, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
        exit;
    }
}
