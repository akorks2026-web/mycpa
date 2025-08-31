<?php
session_start();
if (!isset($_SESSION['loggedin']) || $_SESSION['loggedin'] !== true) {
    header('Location: login.php');
    exit;
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Panel</title>
    <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>📊</text></svg>">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header class="site-header">
        <div class="container admin-header-content">
            <h1>Admin Panel</h1>
            <a href="logout.php" class="btn btn-secondary">Logout</a>
        </div>
    </header>

    <main class="admin-main container">
        <section class="stats-cards">
            <div class="stat-card"><h4>Total Visits</h4><p id="total-visits-stat">0</p></div>
            <div class="stat-card"><h4>Total Courses</h4><p id="total-courses-stat">0</p></div>
            <div class="stat-card"><h4>Total Clicks</h4><p id="total-clicks-stat">0</p></div>
        </section>

        <!-- TABS -->
        <div class="tabs">
            <button class="tab-link active" onclick="openTab(event, 'Courses')">Courses</button>
            <button class="tab-link" onclick="openTab(event, 'Ads')">Ad Management</button>
            <button class="tab-link" onclick="openTab(event, 'Settings')">Site Settings</button>
        </div>

        <!-- Courses Tab Content -->
        <div id="Courses" class="tab-content" style="display: block;">
            <div id="admin-courses-list"></div>
        </div>

        <!-- Ads Tab Content -->
        <div id="Ads" class="tab-content">
            <div class="admin-form-section">
                <h3>Header Ad Slot</h3>
                <div class="form-group">
                    <label>Ad Code (e.g., 728x90 Banner)</label>
                    <textarea id="header-ad-code" rows="5"></textarea>
                </div>
                <label class="switch-container">Enable Header Ad <input type="checkbox" id="header-ad-enabled"><span class="slider"></span></label>
            </div>
             <div class="admin-form-section">
                <h3>Footer Ad Slot</h3>
                <div class="form-group">
                    <label>Ad Code</label>
                    <textarea id="footer-ad-code" rows="5"></textarea>
                </div>
                <label class="switch-container">Enable Footer Ad <input type="checkbox" id="footer-ad-enabled"><span class="slider"></span></label>
            </div>
        </div>

        <!-- Settings Tab Content -->
        <div id="Settings" class="tab-content">
            <div class="admin-form-section">
                <h3>General Settings</h3>
                <div class="form-group">
                    <label>Favicon URL (Paste a link to a .png or .ico file)</label>
                    <input type="text" id="favicon-url">
                </div>
            </div>
             <div class="admin-form-section">
                <h3>Background Image</h3>
                <div class="form-group">
                    <label>Upload New Background (Recommended: 1920x1080, .jpg)</label>
                    <input type="file" id="background-file-input" accept="image/jpeg, image/png, image/gif">
                </div>
            </div>
        </div>

    </main>

    <div class="admin-actions">
        <button id="add-course-btn" class="btn btn-secondary">Add New Course</button>
        <div style="display: flex; gap: 10px; align-items: center;">
            <input type="password" id="admin-password" placeholder="Enter password to save" required>
            <button id="save-all-btn" class="btn btn-primary">Save All Changes</button>
        </div>
    </div>
    
    <div id="notification" class="notification"></div>
    <script src="admin_script.js"></script>
</body>
</html>