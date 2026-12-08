<?php
/**
 * Database Connection using PDO
 */

require_once __DIR__ . '/config.php';

class Database {
    private static ?PDO $instance = null;

    /**
     * Get singleton PDO connection
     */
    public static function getConnection(): PDO {
        if (self::$instance === null) {
            $dsn = sprintf(
                "mysql:host=%s;port=%s;dbname=%s;charset=%s",
                DB_HOST,
                DB_PORT,
                DB_NAME,
                DB_CHARSET
            );

            $options = [
                PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES   => false,
                PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES " . DB_CHARSET
            ];

            try {
                self::$instance = new PDO($dsn, DB_USER, DB_PASS, $options);
            } catch (PDOException $e) {
                // In production, do not leak DB details; log to file
                error_log("Database Connection Error: " . $e->getMessage());
                if (PHP_SAPI !== 'cli' && !headers_sent()) {
                    http_response_code(500);
                    header('Content-Type: application/json');
                }
                echo json_encode([
                    'success' => false,
                    'message' => APP_DEBUG ? 'Database connection failed. Please ensure MySQL is running.' : 'Database service is currently initializing or unavailable.',
                    'error'   => APP_DEBUG ? $e->getMessage() : 'Internal Server Error'
                ]);
                exit;
            }
        }

        return self::$instance;
    }
}
