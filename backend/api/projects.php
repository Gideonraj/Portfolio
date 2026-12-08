<?php
/**
 * Direct Endpoint: Projects
 */
$_GET['request_uri'] = 'projects' . (isset($_GET['id']) ? '/' . $_GET['id'] : '');
require_once __DIR__ . '/index.php';
