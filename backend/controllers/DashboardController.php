<?php
/**
 * Admin Dashboard Controller
 */

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/response.php';
require_once __DIR__ . '/../middleware/auth.php';

class DashboardController {
    /**
     * Get Aggregated Dashboard Overview Statistics
     */
    public static function getStats(): void {
        AuthMiddleware::requireAuth();
        $db = Database::getConnection();

        $totalProjects = (int)$db->query("SELECT COUNT(*) FROM projects")->fetchColumn();
        $featuredProjects = (int)$db->query("SELECT COUNT(*) FROM projects WHERE featured = 1")->fetchColumn();
        $totalSkills = (int)$db->query("SELECT COUNT(*) FROM skills")->fetchColumn();
        $totalExperience = (int)$db->query("SELECT COUNT(*) FROM experience")->fetchColumn();
        $totalEducation = (int)$db->query("SELECT COUNT(*) FROM education")->fetchColumn();
        $totalCertifications = (int)$db->query("SELECT COUNT(*) FROM certifications")->fetchColumn();
        $totalMessages = (int)$db->query("SELECT COUNT(*) FROM messages")->fetchColumn();
        $unreadMessages = (int)$db->query("SELECT COUNT(*) FROM messages WHERE status = 'unread'")->fetchColumn();

        // Recent 5 messages
        $recentMessages = $db->query("SELECT * FROM messages ORDER BY created_at DESC LIMIT 5")->fetchAll();

        // Recent projects
        $recentProjects = $db->query("SELECT id, title, category, featured, created_at FROM projects ORDER BY created_at DESC LIMIT 5")->fetchAll();

        Response::success([
            'counts' => [
                'projects'            => $totalProjects,
                'featured_projects'   => $featuredProjects,
                'skills'              => $totalSkills,
                'experience'          => $totalExperience,
                'education'           => $totalEducation,
                'certifications'      => $totalCertifications,
                'messages'            => $totalMessages,
                'unread_messages'     => $unreadMessages
            ],
            'recent_messages' => $recentMessages,
            'recent_projects' => $recentProjects
        ], 'Dashboard statistics retrieved');
    }
}
