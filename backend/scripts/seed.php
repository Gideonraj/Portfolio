<?php
/**
 * Database Migration & Seeder CLI Script
 * Usage: php backend/scripts/seed.php
 */

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/database.php';

echo "\n=======================================================\n";
echo "   Database Migration & Seeder: Portfolio MySQL\n";
echo "=======================================================\n\n";

try {
    $db = Database::getConnection();
    echo "[✓] Connected successfully to MySQL database: " . DB_NAME . "\n\n";

    $schemaFile = __DIR__ . '/../database/schema.sql';
    $seedFile = __DIR__ . '/../database/seed.sql';

    if (file_exists($schemaFile)) {
        echo "[*] Applying schema DDL from: database/schema.sql...\n";
        $schemaSql = file_get_contents($schemaFile);
        $db->exec($schemaSql);
        echo "[✓] Tables and views verified.\n\n";
    }

    if (file_exists($seedFile)) {
        echo "[*] Populating seed records from: database/seed.sql...\n";
        $seedSql = file_get_contents($seedFile);
        $db->exec($seedSql);
        echo "[✓] Seed data applied successfully.\n\n";
    }

    // Verify record counts
    $counts = [
        'hero' => $db->query("SELECT COUNT(*) FROM hero")->fetchColumn(),
        'about' => $db->query("SELECT COUNT(*) FROM about")->fetchColumn(),
        'site_settings' => $db->query("SELECT COUNT(*) FROM site_settings")->fetchColumn(),
        'skills' => $db->query("SELECT COUNT(*) FROM skills")->fetchColumn(),
        'skill_categories' => $db->query("SELECT COUNT(*) FROM skill_categories")->fetchColumn(),
        'projects' => $db->query("SELECT COUNT(*) FROM projects")->fetchColumn(),
        'experience' => $db->query("SELECT COUNT(*) FROM experience")->fetchColumn(),
        'education' => $db->query("SELECT COUNT(*) FROM education")->fetchColumn(),
        'certifications' => $db->query("SELECT COUNT(*) FROM certifications")->fetchColumn(),
        'social_links' => $db->query("SELECT COUNT(*) FROM social_links")->fetchColumn(),
        'admins' => $db->query("SELECT COUNT(*) FROM admins")->fetchColumn(),
    ];

    echo "-------------------------------------------------------\n";
    echo " Current Database Record Counts:\n";
    echo "-------------------------------------------------------\n";
    foreach ($counts as $table => $count) {
        printf(" • %-18s : %d records\n", $table, $count);
    }
    echo "-------------------------------------------------------\n";
    echo "\n[✓] Database seeding completed successfully!\n\n";

} catch (PDOException $e) {
    echo "\n[✗] Database Error: " . $e->getMessage() . "\n\n";
    exit(1);
} catch (Exception $e) {
    echo "\n[✗] Unexpected Error: " . $e->getMessage() . "\n\n";
    exit(1);
}
