<?php
// File: index.php V5

// --- Visitor Counter ---
$visits_file = 'visits.txt';
$visits = (int)file_get_contents($visits_file);
file_put_contents($visits_file, ++$visits);

// --- Load Settings and Ads ---
$settings = json_decode(file_get_contents('settings.json'), true);
$ads = json_decode(file_get_contents('ads.json'), true);
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Exclusive Downloads</title>
    <link rel="icon" href="<?php echo htmlspecialchars($settings['faviconUrl']); ?>">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="style.css">
</head>
<body class="main-page-body">
    
    <div class="ad-container ad-container-header">
        <?php if ($ads['headerAd']['enabled']) echo $ads['headerAd']['code']; ?>
    </div>

    <header class="site-header">
        <div class="container">
            <h1>Exclusive Downloads</h1>
            <p>Complete a simple offer to unlock your free digital product instantly.</p>
        </div>
    </header>
    <main>
        <section class="filters-section container">
            <input type="text" id="search-bar" placeholder="Search for a course...">
            <div id="category-filters"></div>
        </section>
        <section class="container">
            <div id="courses-container" class="courses-grid"></div>
        </section>
    </main>
    
    <div class="ad-container ad-container-footer">
        <?php if ($ads['footerAd']['enabled']) echo $ads['footerAd']['code']; ?>
    </div>

    <footer>
        <div class="container">
            <p>&copy; 2025 Content Locker. All Rights Reserved. | <a href="login.php">Admin Panel</a></p>
        </div>
    </footer>
    <script src="script.js"></script>
</body>
</html>