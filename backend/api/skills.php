<?php
/**
 * Direct Endpoint: Skills
 */
$_GET['request_uri'] = 'skills' . (isset($_GET['id']) ? '/' . $_GET['id'] : '');
require_once __DIR__ . '/index.php';
