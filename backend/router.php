<?php
/**
 * PHP Built-in Development Server Router
 * Usage: php -S localhost:8000 backend/router.php
 */

$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$file = __DIR__ . $uri;

// If requested file exists (e.g. uploads/projects/xxx.jpg), serve directly
if ($uri !== '/' && file_exists($file) && !is_dir($file)) {
    return false;
}

// Otherwise route request into master API router
require_once __DIR__ . '/api/index.php';
