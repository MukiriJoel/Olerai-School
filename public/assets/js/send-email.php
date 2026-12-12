<?php
// Handles the contact form on /contact (components/ContactForm.jsx).
// Replies with JSON: {"ok": true|false, "message": "..."}

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

header('Content-Type: application/json; charset=utf-8');

function respond($status, $ok, $message) {
    http_response_code($status);
    echo json_encode(['ok' => $ok, 'message' => $message]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, false, 'Method not allowed.');
}

// This file is served from /assets/js/; Composer's vendor folder is deployed at the site root.
$autoload = __DIR__ . '/../../vendor/autoload.php';
// SMTP_PASSWORD lives in config.php (git-ignored; written by the deploy workflow).
$config = __DIR__ . '/config.php';
if (!is_file($autoload) || !is_file($config)) {
    error_log('Contact form: missing ' . (!is_file($autoload) ? $autoload : $config));
    respond(500, false, 'Sorry, messages cannot be sent right now. Please call or email us instead.');
}
require $autoload;
require $config;

// Read input
$name    = trim($_POST['userName'] ?? '');
$email   = trim($_POST['userEmail'] ?? '');
$phone   = trim($_POST['userPhone'] ?? '');
$subject = trim($_POST['userSubject'] ?? '');
$message = trim($_POST['userMessage'] ?? '');

if ($name === '' || $email === '' || $message === '') {
    respond(422, false, 'Please fill in your name, email and message.');
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(422, false, 'Please enter a valid email address.');
}
if (mb_strlen($name) > 200 || mb_strlen($subject) > 200 || mb_strlen($phone) > 50 || mb_strlen($message) > 5000) {
    respond(422, false, 'Your message is too long.');
}

$h = fn($s) => htmlspecialchars($s, ENT_QUOTES, 'UTF-8');
$subjectLine  = $subject !== '' ? $subject : 'Website enquiry';
$phoneDisplay = $phone !== '' ? $phone : '-';

$mail = new PHPMailer(true);

try {
    $mail->isSMTP();
    $mail->Host       = 'smtp.office365.com';
    $mail->SMTPAuth   = true;
    $mail->Username   = 'info@oleraischools.sc.ke';
    $mail->Password   = SMTP_PASSWORD;
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = 587;
    $mail->CharSet    = 'UTF-8';

    // Microsoft 365 requires the sender to match the SMTP account.
    $mail->setFrom('info@oleraischools.sc.ke', 'Olerai Schools Website');
    $mail->addAddress('info@oleraischools.sc.ke', 'Olerai Schools');
    $mail->addReplyTo($email, $name); // "Reply" in the inbox goes to the visitor

    $mail->isHTML(true);
    $mail->Subject = "Website enquiry: $subjectLine";
    $mail->Body = "
        <div style='font-family: Arial, sans-serif; line-height: 1.6; color: #333;'>
            <h2 style='color: #01073d;'>New enquiry from the website</h2>
            <p><strong>Name:</strong> {$h($name)}</p>
            <p><strong>Email:</strong> <a href='mailto:{$h($email)}'>{$h($email)}</a></p>
            <p><strong>Phone:</strong> {$h($phoneDisplay)}</p>
            <p><strong>Subject:</strong> {$h($subjectLine)}</p>
            <p><strong>Message:</strong><br>" . nl2br($h($message)) . "</p>
            <p style='color: #666;'><em>Sent " . date('F j, Y, g:i a') . "</em></p>
        </div>";
    $mail->AltBody = "New enquiry from the website\n\n"
        . "Name: $name\nEmail: $email\nPhone: $phoneDisplay\n"
        . "Subject: $subjectLine\n\nMessage:\n$message\n\nSent " . date('F j, Y, g:i a');

    $mail->send();
    respond(200, true, 'Thank you! Your message has been sent. We will get back to you soon.');
} catch (Exception $e) {
    // Details go to the server log only, never to the visitor.
    error_log('Contact form: ' . $mail->ErrorInfo);
    respond(502, false, 'Sorry, your message could not be sent. Please try again or call us.');
}
