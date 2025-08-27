<?php
require_once 'functions.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = sanitizeInput($_POST['name']);
    $email = sanitizeInput($_POST['email']);
    $type = sanitizeInput($_POST['type']);
    $message = sanitizeInput($_POST['message']);
    $amount = isset($_POST['amount']) && !empty($_POST['amount']) ? (float)$_POST['amount'] : null;

    if (empty($name) || empty($email) || empty($type)) {
        echo "Please fill in all required fields.";
        exit;
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo "Please enter a valid email address.";
        exit;
    }

    if ($type === 'donation' && $amount <= 0) {
        echo "Please enter a valid donation amount.";
        exit;
    }

    try {
        if (submitSupportRequest($name, $email, $type, $message, $amount)) {
            echo "Thank you for your support! We will get back to you soon.";
        } else {
            echo "There was an error submitting your request. Please try again.";
        }
    } catch (Exception $e) {
        echo "Database error: " . $e->getMessage();
    }
} else {
    header('Location: ../index.php');
    exit;
}
?>
