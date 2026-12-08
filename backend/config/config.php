<?php
/**
 * Application Configuration & Environment Loader
 */

// Prevent multiple declarations
if (!defined('APP_CONFIG_LOADED')) {
    define('APP_CONFIG_LOADED', true);

    // Simple built-in .env parser
    $envFiles = [
        dirname(__DIR__) . DIRECTORY_SEPARATOR . '.env',
        dirname(__DIR__, 2) . DIRECTORY_SEPARATOR . '.env'
    ];

    foreach ($envFiles as $envFile) {
        if (file_exists($envFile) && is_readable($envFile)) {
            $lines = file($envFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
            foreach ($lines as $line) {
                $line = trim($line);
                if (empty($line) || str_starts_with($line, '#') || !str_contains($line, '=')) {
                    continue;
                }
                list($key, $val) = explode('=', $line, 2);
                $key = trim($key);
                $val = trim($val);
                // Strip inline comments if any
                if (str_contains($val, '#') && !str_starts_with($val, '"') && !str_starts_with($val, "'")) {
                    $parts = explode('#', $val, 2);
                    $val = trim($parts[0]);
                }
                // Strip wrapping quotes
                if ((str_starts_with($val, '"') && str_ends_with($val, '"')) ||
                    (str_starts_with($val, "'") && str_ends_with($val, "'"))) {
                    $val = substr($val, 1, -1);
                }
                if (!array_key_exists($key, $_SERVER) && !array_key_exists($key, $_ENV)) {
                    putenv("$key=$val");
                    $_ENV[$key] = $val;
                    $_SERVER[$key] = $val;
                }
            }
            break;
        }
    }

    $getEnvVal = function(string $key, $default = null) {
        $val = getenv($key);
        if ($val === false) {
            $val = $_ENV[$key] ?? $_SERVER[$key] ?? $default;
        }
        if ($val === 'true' || $val === '(true)') return true;
        if ($val === 'false' || $val === '(false)') return false;
        return $val ?? $default;
    };

    // Environment and debugging
    define('APP_ENV', $getEnvVal('APP_ENV', 'production'));
    define('APP_DEBUG', (bool)$getEnvVal('APP_DEBUG', false));
    define('APP_URL', rtrim($getEnvVal('APP_URL', 'https://gideonraj.com'), '/'));

    // Production error reporting and logging
    if (APP_ENV === 'production' || !APP_DEBUG) {
        ini_set('display_errors', '0');
        ini_set('display_startup_errors', '0');
        ini_set('log_errors', '1');
        error_reporting(E_ALL);
    } else {
        ini_set('display_errors', '1');
        ini_set('display_startup_errors', '1');
        error_reporting(E_ALL);
    }

    // Database Credentials from .env (supports both DB_NAME/DB_DATABASE, DB_USER/DB_USERNAME, DB_PASS/DB_PASSWORD)
    define('DB_HOST', $getEnvVal('DB_HOST', '127.0.0.1'));
    define('DB_PORT', $getEnvVal('DB_PORT', '3306'));
    define('DB_NAME', $getEnvVal('DB_NAME', $getEnvVal('DB_DATABASE', 'portfolio')));
    define('DB_USER', $getEnvVal('DB_USER', $getEnvVal('DB_USERNAME', 'root')));
    define('DB_PASS', $getEnvVal('DB_PASS', $getEnvVal('DB_PASSWORD', '')));
    define('DB_CHARSET', $getEnvVal('DB_CHARSET', 'utf8mb4'));

    // Path definitions
    define('BASE_PATH', dirname(__DIR__));
    define('UPLOAD_DIR', BASE_PATH . DIRECTORY_SEPARATOR . 'uploads');
    define('UPLOAD_PROJECTS_DIR', UPLOAD_DIR . DIRECTORY_SEPARATOR . 'projects');
    define('UPLOAD_PROFILE_DIR', UPLOAD_DIR . DIRECTORY_SEPARATOR . 'profile');

    // Web URLs for uploaded assets
    define('UPLOAD_BASE_URL', $getEnvVal('UPLOAD_BASE_URL', '/uploads'));

    // Allowed CORS Origins (Supports production domain gideonraj.com and local development)
    $configuredOrigins = [
        'https://gideonraj.com',
        'https://www.gideonraj.com',
        'http://gideonraj.com',
        'http://www.gideonraj.com',
        'http://localhost:5173',
        'http://127.0.0.1:5173',
        'http://localhost',
        'http://127.0.0.1',
        'http://localhost:3000',
        'http://localhost:8000',
        'http://127.0.0.1:8000'
    ];
    if (defined('APP_URL') && !in_array(APP_URL, $configuredOrigins, true)) {
        $configuredOrigins[] = APP_URL;
    }
    define('CORS_ALLOWED_ORIGINS', array_unique($configuredOrigins));

    // Maximum file upload sizes
    define('MAX_IMAGE_SIZE_BYTES', 5 * 1024 * 1024); // 5 MB
    define('MAX_RESUME_SIZE_BYTES', 10 * 1024 * 1024); // 10 MB

    // Allowed MIME types
    define('ALLOWED_IMAGE_MIMES', [
        'image/jpeg' => 'jpg',
        'image/png'  => 'png',
        'image/webp' => 'webp',
        'image/gif'  => 'gif'
    ]);

    define('ALLOWED_DOCUMENT_MIMES', [
        'application/pdf' => 'pdf'
    ]);

    // Session settings with secure cookie configuration
    if (session_status() === PHP_SESSION_NONE) {
        $isHttps = (isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on')
            || (isset($_SERVER['HTTP_X_FORWARDED_PROTO']) && $_SERVER['HTTP_X_FORWARDED_PROTO'] === 'https')
            || (isset($_SERVER['SERVER_PORT']) && $_SERVER['SERVER_PORT'] == 443)
            || APP_ENV === 'production';

        $cookieParams = [
            'lifetime' => 86400 * 7, // 7 days
            'path'     => '/',
            'domain'   => '',
            'secure'   => $isHttps,
            'httponly' => true,
            'samesite' => 'Lax'
        ];
        session_set_cookie_params($cookieParams);
        session_start();
    }

    // Set default timezone
    date_default_timezone_set('UTC');
}
