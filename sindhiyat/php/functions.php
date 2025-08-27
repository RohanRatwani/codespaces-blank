<?php
require_once 'config.php';

// Function to handle support form submission
function submitSupportRequest($name, $email, $type, $message, $amount = null) {
    global $pdo;

    $stmt = $pdo->prepare("INSERT INTO support_requests (name, email, type, message, amount) VALUES (?, ?, ?, ?, ?)");
    return $stmt->execute([$name, $email, $type, $message, $amount]);
}

// Function to get all support requests (for admin purposes, future use)
function getSupportRequests() {
    global $pdo;

    $stmt = $pdo->query("SELECT * FROM support_requests ORDER BY created_at DESC");
    return $stmt->fetchAll(PDO::FETCH_ASSOC);
}

// Function to sanitize input
function sanitizeInput($data) {
    return htmlspecialchars(stripslashes(trim($data)));
}
?>
