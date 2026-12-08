<?php
/**
 * Master REST API Router & Front Controller
 */

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../helpers/response.php';
require_once __DIR__ . '/../helpers/validation.php';
require_once __DIR__ . '/../middleware/auth.php';

// Controllers
require_once __DIR__ . '/../controllers/AuthController.php';
require_once __DIR__ . '/../controllers/ProfileController.php';
require_once __DIR__ . '/../controllers/HeroController.php';
require_once __DIR__ . '/../controllers/AboutController.php';
require_once __DIR__ . '/../controllers/SettingsController.php';
require_once __DIR__ . '/../controllers/SocialLinksController.php';
require_once __DIR__ . '/../controllers/ProjectController.php';
require_once __DIR__ . '/../controllers/SkillController.php';
require_once __DIR__ . '/../controllers/ExperienceController.php';
require_once __DIR__ . '/../controllers/EducationController.php';
require_once __DIR__ . '/../controllers/CertificationController.php';
require_once __DIR__ . '/../controllers/MessageController.php';
require_once __DIR__ . '/../controllers/DashboardController.php';
require_once __DIR__ . '/../controllers/UploadController.php';

// Always handle CORS headers and preflight
Response::handleCors();

// Determine request method
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

// If POST with _method override (e.g. for PUT from form data)
if ($method === 'POST' && isset($_POST['_method'])) {
    $override = strtoupper(trim($_POST['_method']));
    if (in_array($override, ['PUT', 'DELETE', 'PATCH'])) {
        $method = $override;
    }
}

// Extract path
$uri = '';
if (isset($_GET['request_uri'])) {
    $uri = $_GET['request_uri'];
} elseif (isset($_GET['route'])) {
    $uri = $_GET['route'];
} else {
    // Parse from REQUEST_URI
    $requestUri = parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH);
    // Find where /api or /backend/api is
    $pos = strpos($requestUri, '/backend/api');
    if ($pos !== false) {
        $uri = substr($requestUri, $pos + strlen('/backend/api'));
    } else {
        $pos = strpos($requestUri, '/api');
        if ($pos !== false) {
            $uri = substr($requestUri, $pos + strlen('/api'));
        } else {
            $uri = $requestUri;
        }
    }
}

$uri = trim($uri, '/');
// Strip index.php prefix if present
if (str_starts_with($uri, 'index.php/')) {
    $uri = substr($uri, strlen('index.php/'));
} elseif ($uri === 'index.php') {
    $uri = '';
}

$segments = !empty($uri) ? explode('/', $uri) : [];

// Health / Status ping
if (empty($segments)) {
    Response::success([
        'api'     => 'Portfolio REST API',
        'version' => '1.0.0',
        'status'  => 'healthy',
        'time'    => date('Y-m-d H:i:s')
    ], 'API is online and healthy');
}

$first = $segments[0] ?? '';
$second = $segments[1] ?? '';
$third = $segments[2] ?? '';

// ==========================================
// ROUTE DISPATCHING
// ==========================================

try {
    // ----------------------------------------
    // AUTHENTICATION ROUTES (/auth/...)
    // ----------------------------------------
    if ($first === 'auth') {
        if ($second === 'login' && $method === 'POST') {
            AuthController::login();
        } elseif ($second === 'me' && $method === 'GET') {
            AuthController::me();
        } elseif ($second === 'logout' && $method === 'POST') {
            AuthController::logout();
        }
    }

    // ----------------------------------------
    // ADMIN ROUTES (/admin/...)
    // ----------------------------------------
    if ($first === 'admin') {
        // GET /admin/dashboard
        if ($second === 'dashboard' && $method === 'GET') {
            DashboardController::getStats();
        }

        // /admin/profile
        if ($second === 'profile') {
            if ($method === 'PUT' || $method === 'POST') {
                ProfileController::update();
            }
        }

        // /admin/hero
        if ($second === 'hero') {
            if ($method === 'PUT' || $method === 'POST') {
                HeroController::update();
            }
        }

        // /admin/about
        if ($second === 'about') {
            if ($method === 'PUT' || $method === 'POST') {
                AboutController::update();
            }
        }

        // /admin/settings
        if ($second === 'settings') {
            if ($method === 'PUT' || $method === 'POST') {
                SettingsController::update();
            }
        }

        // /admin/social-links
        if ($second === 'social-links') {
            if (empty($third) && $method === 'POST') {
                SocialLinksController::create();
            } elseif (!empty($third) && ($method === 'PUT' || $method === 'POST')) {
                SocialLinksController::update($third);
            } elseif (!empty($third) && $method === 'DELETE') {
                SocialLinksController::delete($third);
            }
        }

        // POST /admin/upload
        if ($second === 'upload' && $method === 'POST') {
            UploadController::upload();
        }

        // /admin/projects
        if ($second === 'projects') {
            if (empty($third) && $method === 'POST') {
                ProjectController::create();
            } elseif (!empty($third) && ($method === 'PUT' || $method === 'POST')) {
                ProjectController::update($third);
            } elseif (!empty($third) && $method === 'DELETE') {
                ProjectController::delete($third);
            }
        }

        // /admin/skills
        if ($second === 'skills') {
            if (empty($third) && $method === 'POST') {
                SkillController::create();
            } elseif (!empty($third) && ($method === 'PUT' || $method === 'POST')) {
                SkillController::update($third);
            } elseif (!empty($third) && $method === 'DELETE') {
                SkillController::delete($third);
            }
        }

        // /admin/experience
        if ($second === 'experience') {
            if (empty($third) && $method === 'POST') {
                ExperienceController::create();
            } elseif (!empty($third) && ($method === 'PUT' || $method === 'POST')) {
                ExperienceController::update($third);
            } elseif (!empty($third) && $method === 'DELETE') {
                ExperienceController::delete($third);
            }
        }

        // /admin/education
        if ($second === 'education') {
            if (empty($third) && $method === 'POST') {
                EducationController::create();
            } elseif (!empty($third) && ($method === 'PUT' || $method === 'POST')) {
                EducationController::update($third);
            } elseif (!empty($third) && $method === 'DELETE') {
                EducationController::delete($third);
            }
        }

        // /admin/certifications
        if ($second === 'certifications') {
            if (empty($third) && $method === 'POST') {
                CertificationController::create();
            } elseif (!empty($third) && ($method === 'PUT' || $method === 'POST')) {
                CertificationController::update($third);
            } elseif (!empty($third) && $method === 'DELETE') {
                CertificationController::delete($third);
            }
        }

        // /admin/messages
        if ($second === 'messages') {
            if (empty($third) && $method === 'GET') {
                MessageController::getAll();
            } elseif (!empty($third) && ($method === 'PUT' || $method === 'POST')) {
                MessageController::updateStatus($third);
            } elseif (!empty($third) && $method === 'DELETE') {
                MessageController::delete($third);
            }
        }
    }

    // ----------------------------------------
    // PUBLIC ROUTES
    // ----------------------------------------

    // /profile
    if ($first === 'profile' && $method === 'GET') {
        ProfileController::get();
    }

    // /hero
    if ($first === 'hero' && $method === 'GET') {
        HeroController::get();
    }

    // /about
    if ($first === 'about' && $method === 'GET') {
        AboutController::get();
    }

    // /settings
    if ($first === 'settings' && $method === 'GET') {
        SettingsController::get();
    }

    // /social-links
    if ($first === 'social-links' && $method === 'GET') {
        SocialLinksController::getAll();
    }

    // /projects
    if ($first === 'projects') {
        if (empty($second) && $method === 'GET') {
            ProjectController::getAll();
        } elseif (!empty($second) && $method === 'GET') {
            ProjectController::getById($second);
        }
    }

    // /skills
    if ($first === 'skills' && $method === 'GET') {
        SkillController::getAll();
    }

    // /experience
    if ($first === 'experience' && $method === 'GET') {
        ExperienceController::getAll();
    }

    // /education
    if ($first === 'education' && $method === 'GET') {
        EducationController::getAll();
    }

    // /certifications
    if ($first === 'certifications' && $method === 'GET') {
        CertificationController::getAll();
    }

    // /messages
    if ($first === 'messages' && $method === 'POST') {
        MessageController::submit();
    }

    // If no route matched
    Response::error("Route '{$method} /{$uri}' not found.", 404);

} catch (Exception $e) {
    error_log("API Error: " . $e->getMessage() . "\n" . $e->getTraceAsString());
    Response::error(
        APP_DEBUG ? $e->getMessage() : 'An unexpected error occurred while processing your request.',
        500
    );
}
