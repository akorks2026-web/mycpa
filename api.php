<?php
// File: api.php V5
session_start();
require_once 'config.php';

header('Content-Type: application/json');
$method = $_SERVER['REQUEST_METHOD'];
$action = $_GET['action'] ?? null;

// --- FILE PATHS ---
$courses_file = 'courses.json';
$ads_file = 'ads.json';
$settings_file = 'settings.json';

// --- PUBLIC ACTIONS (No login required) ---
if ($action === 'track_click' && $method === 'POST') {
    $post_data = json_decode(file_get_contents('php://input'), true);
    $course_id = $post_data['id'] ?? null;
    if ($course_id && file_exists($courses_file)) {
        $courses = json_decode(file_get_contents($courses_file), true);
        foreach ($courses as $key => $course) {
            if ($course['id'] == $course_id) {
                $courses[$key]['clickCount'] = ($courses[$key]['clickCount'] ?? 0) + 1;
                break;
            }
        }
        file_put_contents($courses_file, json_encode($courses, JSON_PRETTY_PRINT));
        echo json_encode(['status' => 'success']);
        exit();
    }
}

if ($method === 'GET') {
    $data = [];
    if ($action === 'get_all_data') {
        $data['courses'] = json_decode(file_get_contents($courses_file), true);
        $data['ads'] = json_decode(file_get_contents($ads_file), true);
        $data['settings'] = json_decode(file_get_contents($settings_file), true);
        $data['visits'] = (int)file_get_contents('visits.txt');
    }
    echo json_encode($data);
    exit();
}

// --- ADMIN ACTIONS (Login required) ---
if (!isset($_SESSION['loggedin']) || $_SESSION['loggedin'] !== true) {
    http_response_code(401);
    echo json_encode(['status' => 'error', 'message' => 'Unauthorized']);
    exit();
}

if ($method === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    if (!isset($data['password']) || $data['password'] !== ADMIN_PASSWORD) {
        http_response_code(403);
        echo json_encode(['status' => 'error', 'message' => 'Incorrect password']);
        exit();
    }

    if ($action === 'save_courses') {
        file_put_contents($courses_file, json_encode($data['courses'], JSON_PRETTY_PRINT));
        echo json_encode(['status' => 'success', 'message' => 'Courses saved successfully!']);
    } elseif ($action === 'save_ads') {
        file_put_contents($ads_file, json_encode($data['ads'], JSON_PRETTY_PRINT));
        echo json_encode(['status' => 'success', 'message' => 'Ads saved successfully!']);
    } elseif ($action === 'save_settings') {
        file_put_contents($settings_file, json_encode($data['settings'], JSON_PRETTY_PRINT));
        echo json_encode(['status' => 'success', 'message' => 'Settings saved successfully!']);
    } elseif ($action === 'upload_background') {
        if (isset($_FILES['backgroundFile']) && $_FILES['backgroundFile']['error'] === UPLOAD_ERR_OK) {
            $allowed_types = ['image/jpeg', 'image/png', 'image/gif'];
            if (in_array($_FILES['backgroundFile']['type'], $allowed_types)) {
                move_uploaded_file($_FILES['backgroundFile']['tmp_name'], 'background.jpg');
                echo json_encode(['status' => 'success', 'message' => 'Background uploaded successfully!']);
            } else {
                echo json_encode(['status' => 'error', 'message' => 'Invalid file type.']);
            }
        } else {
            echo json_encode(['status' => 'error', 'message' => 'File upload error.']);
        }
    }
    exit();
}
?>