<?php
/**
 * Root Router / Gateway for XAMPP Portfolio
 *
 * When accessed via http://localhost/Portfolie/, this serves the production
 * React build from frontend/dist/ or instructs how to run Vite in dev mode.
 */

$distIndex = __DIR__ . '/frontend/dist/index.html';

if (file_exists($distIndex)) {
    // Serve the compiled React single page application
    $content = file_get_contents($distIndex);
    // Ensure relative paths work from /Portfolie/
    $content = str_replace('href="./assets/', 'href="/Portfolie/frontend/dist/assets/', $content);
    $content = str_replace('src="./assets/', 'src="/Portfolie/frontend/dist/assets/', $content);
    echo $content;
    exit;
}

// If dist has not been compiled yet, inform the user
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Portfolio - Development Mode</title>
    <style>
        body { font-family: 'Google Sans Code', monospace, sans-serif; background: #F7F7F2; color: #1B2A38; padding: 40px; text-align: center; }
        .card { background: #FFFFFF; max-width: 600px; margin: 40px auto; padding: 30px; border-radius: 16px; border: 1px solid #E3E6EB; box-shadow: 0 10px 30px rgba(27,42,56,0.06); }
        h1 { font-family: 'Google Sans Code', monospace; color: #4A6D8C; letter-spacing: -0.02em; }
        code { background: #E3E6EB; padding: 3px 8px; border-radius: 6px; font-weight: bold; }
        a { color: #4A6D8C; font-weight: bold; }
    </style>
</head>
<body>
    <div class="card">
        <h1>Portfolio Ready</h1>
        <p>To run the application in development mode with Hot Module Replacement:</p>
        <p><code>cd frontend && npm run dev</code></p>
        <p>Or build the production distribution:</p>
        <p><code>cd frontend && npm run build</code></p>
        <hr style="border: 0; border-top: 1px solid #E8DCCB; margin: 25px 0;">
        <p>Backend API Status: <a href="/Portfolie/backend/api/">Check API Health</a></p>
    </div>
</body>
</html>
