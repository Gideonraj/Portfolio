<?php
/**
 * CLI Script: Create Administrator
 * Usage: php backend/scripts/create_admin.php
 */

if (php_sapi_name() !== 'cli') {
    http_response_code(403);
    echo "Forbidden: This script can only be run from the command line.\n";
    exit(1);
}

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/database.php';

echo "========================================\n";
echo "  PORTFOLIO ADMIN ACCOUNT CREATION CLI  \n";
echo "========================================\n\n";

// Function to prompt for input
function prompt(string $label, bool $required = true): string {
    while (true) {
        echo $label . ": ";
        $input = trim(fgets(STDIN));
        if (!empty($input) || !$required) {
            return $input;
        }
        echo "  Error: This field cannot be empty. Please try again.\n";
    }
}

$args = array_slice($argv, 1);
if (count($args) >= 3) {
    $name = trim($args[0]);
    $email = trim($args[1]);
    $password = trim($args[2]);
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo "Error: Invalid email format.\n";
        exit(1);
    }
    if (strlen($password) < 8) {
        echo "Error: Password must be at least 8 characters long.\n";
        exit(1);
    }
} else {
    $name = prompt("Enter Admin Full Name");

    // Email prompt with validation
    while (true) {
        $email = prompt("Enter Admin Email");
        if (filter_var($email, FILTER_VALIDATE_EMAIL)) {
            break;
        }
        echo "  Error: Invalid email format. Please enter a valid email address.\n";
    }

    // Password prompt
    while (true) {
        $password = prompt("Enter Admin Password (min 8 characters)");
        if (strlen($password) >= 8) {
            break;
        }
        echo "  Error: Password must be at least 8 characters long.\n";
    }

    $confirm = prompt("Confirm Admin Password");
    if ($password !== $confirm) {
        echo "\nError: Passwords do not match. Aborting.\n";
        exit(1);
    }
}

try {
    $db = Database::getConnection();

    // Check if email already exists
    $checkStmt = $db->prepare("SELECT id FROM admins WHERE email = ? LIMIT 1");
    $checkStmt->execute([$email]);
    if ($checkStmt->fetch()) {
        echo "\nError: An administrator with email '{$email}' already exists.\n";
        exit(1);
    }

    $hash = password_hash($password, PASSWORD_BCRYPT, ['cost' => 12]);

    $insertStmt = $db->prepare("
        INSERT INTO admins (name, email, password_hash)
        VALUES (?, ?, ?)
    ");
    $insertStmt->execute([$name, $email, $hash]);

    echo "\nSuccess! Administrator account created successfully.\n";
    echo "Name: {$name}\n";
    echo "Email: {$email}\n";
    echo "You may now log in via the Admin Dashboard at: /admin\n\n";

} catch (PDOException $e) {
    echo "\nDatabase Error: " . $e->getMessage() . "\n";
    exit(1);
}
