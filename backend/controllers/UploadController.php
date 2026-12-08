<?php
/**
 * File Upload Controller
 */

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../helpers/response.php';
require_once __DIR__ . '/../middleware/auth.php';

class UploadController {
    /**
     * Upload File (Admin Only)
     */
    public static function upload(): void {
        AuthMiddleware::requireAuth();

        if (empty($_FILES['file']) || $_FILES['file']['error'] !== UPLOAD_ERR_OK) {
            $errorCode = $_FILES['file']['error'] ?? 'No file provided';
            Response::error('File upload failed: ' . self::getUploadErrorMessage($errorCode), 400);
        }

        $file = $_FILES['file'];
        $uploadType = $_POST['type'] ?? 'project'; // 'project', 'profile', 'resume'

        $targetDir = UPLOAD_PROJECTS_DIR;
        $maxSize = MAX_IMAGE_SIZE_BYTES;
        $allowedMimes = ALLOWED_IMAGE_MIMES;

        if ($uploadType === 'profile') {
            $targetDir = UPLOAD_PROFILE_DIR;
            $maxSize = MAX_IMAGE_SIZE_BYTES;
            $allowedMimes = ALLOWED_IMAGE_MIMES;
        } elseif ($uploadType === 'resume') {
            $targetDir = UPLOAD_PROFILE_DIR;
            $maxSize = MAX_RESUME_SIZE_BYTES;
            $allowedMimes = ALLOWED_DOCUMENT_MIMES;
        }

        // Validate size
        if ($file['size'] > $maxSize) {
            $maxMB = round($maxSize / (1024 * 1024));
            Response::error("File exceeds maximum allowed size of {$maxMB}MB.", 400);
        }

        // Validate MIME type using finfo
        $finfo = new finfo(FILEINFO_MIME_TYPE);
        $detectedMime = $finfo->file($file['tmp_name']);

        if (!array_key_exists($detectedMime, $allowedMimes)) {
            Response::error('Invalid file type. Allowed formats: ' . implode(', ', array_values($allowedMimes)), 400);
        }

        $extension = $allowedMimes[$detectedMime];

        // Ensure target directory exists and is writable
        if (!is_dir($targetDir)) {
            mkdir($targetDir, 0755, true);
        }

        // Generate cryptographically secure random filename
        $safeFilename = sprintf(
            '%s_%s.%s',
            $uploadType,
            bin2hex(random_bytes(12)),
            $extension
        );

        $destination = $targetDir . DIRECTORY_SEPARATOR . $safeFilename;

        if (!move_uploaded_file($file['tmp_name'], $destination)) {
            Response::error('Failed to move uploaded file to destination directory.', 500);
        }

        // Construct relative URL for frontend consumption
        $folderName = ($uploadType === 'project') ? 'projects' : 'profile';
        $webUrl = UPLOAD_BASE_URL . '/' . $folderName . '/' . $safeFilename;

        Response::success([
            'url'          => $webUrl,
            'filename'     => $safeFilename,
            'type'         => $uploadType,
            'size'         => $file['size'],
            'content_type' => $detectedMime
        ], 'File uploaded successfully', 201);
    }

    private static function getUploadErrorMessage($code): string {
        switch ($code) {
            case UPLOAD_ERR_INI_SIZE:
            case UPLOAD_ERR_FORM_SIZE:
                return 'File exceeded maximum size limit.';
            case UPLOAD_ERR_PARTIAL:
                return 'File was only partially uploaded.';
            case UPLOAD_ERR_NO_FILE:
                return 'No file was uploaded.';
            case UPLOAD_ERR_NO_TMP_DIR:
                return 'Missing temporary directory.';
            case UPLOAD_ERR_CANT_WRITE:
                return 'Failed to write file to disk.';
            case UPLOAD_ERR_EXTENSION:
                return 'File upload stopped by PHP extension.';
            default:
                return 'Unknown upload error.';
        }
    }
}
