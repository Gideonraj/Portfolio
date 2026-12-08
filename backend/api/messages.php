<?php
/**
 * Direct Endpoint: Messages
 */
$_GET['request_uri'] = 'messages' . (isset($_GET['id']) ? '/' . $_GET['id'] : '');
require_once __DIR__ . '/index.php';
