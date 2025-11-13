<?php
// Load Composer's autoloader
require 'vendor/autoload.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// Only process POST requests
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    die('Method not allowed');
}

// Sanitize and validate input
$learnerName = htmlspecialchars(trim($_POST['learnerName'] ?? ''));
$currentClass = htmlspecialchars(trim($_POST['currentClass'] ?? ''));
$term = htmlspecialchars(trim($_POST['term'] ?? ''));
$year = htmlspecialchars(trim($_POST['year'] ?? ''));
$campus = htmlspecialchars(trim($_POST['campus'] ?? ''));
$motherName = htmlspecialchars(trim($_POST['motherName'] ?? ''));
$motherPhone = htmlspecialchars(trim($_POST['motherPhone'] ?? ''));
$motherEmail = filter_var($_POST['motherEmail'] ?? '', FILTER_SANITIZE_EMAIL);
$fatherName = htmlspecialchars(trim($_POST['fatherName'] ?? ''));
$fatherPhone = htmlspecialchars(trim($_POST['fatherPhone'] ?? ''));
$fatherEmail = filter_var($_POST['fatherEmail'] ?? '', FILTER_SANITIZE_EMAIL);

// Validate required fields
if (empty($learnerName) || empty($currentClass) || empty($term) || empty($year) || 
    empty($campus) || empty($motherName) || empty($motherPhone) || empty($motherEmail)) {
    die('Please fill in all required fields.');
}

// Validate email addresses
if (!filter_var($motherEmail, FILTER_VALIDATE_EMAIL)) {
    die('Invalid mother\'s email address.');
}
if (!empty($fatherEmail) && !filter_var($fatherEmail, FILTER_VALIDATE_EMAIL)) {
    die('Invalid father\'s email address.');
}

// Create PHPMailer instance
$mail = new PHPMailer(true);

try {
    // Server settings - MUST come before setFrom()
    $mail->isSMTP();
    $mail->Host = 'smtp.office365.com';
    $mail->SMTPAuth = true;
    $mail->Username = 'info@oleraischools.sc.ke';
    $mail->Password = SMTP_PASSWORD;
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port = 587;
    
    // Disable certificate verification (only if having SSL issues)
    $mail->SMTPOptions = array(
        'ssl' => array(
            'verify_peer' => false,
            'verify_peer_name' => false,
            'allow_self_signed' => true
        )
    );
    
    // Optional: Enable verbose debug output (comment out in production)
    $mail->SMTPDebug = 2;
    $mail->Debugoutput = function($str, $level) { error_log("SMTP: $str"); };

    // Recipients - setFrom MUST match SMTP username for Microsoft 365
    $mail->setFrom('info@oleraischools.sc.ke', 'Olerai Schools - Admissions');
    $mail->addAddress('info@oleraischools.sc.ke', 'Admissions Office');
    
    // Add parent email as reply-to
    $mail->addReplyTo($motherEmail, $motherName);
    if (!empty($fatherEmail)) {
        $mail->addReplyTo($fatherEmail, $fatherName);
    }

    // Email content
    $mail->isHTML(true);
    $mail->CharSet = 'UTF-8';
    $mail->Subject = "New Application: $learnerName - $campus";
    
    // Create formatted email body
    $mail->Body = "
    <html>
    <head>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .header { background-color: #4CAF50; color: white; padding: 15px; text-align: center; }
            .content { padding: 20px; background-color: #f9f9f9; }
            .field { margin-bottom: 12px; padding: 8px; background: white; border-left: 3px solid #4CAF50; }
            .label { font-weight: bold; color: #2c5e2e; display: inline-block; width: 150px; }
            .section { margin-top: 25px; border-top: 2px solid #ddd; padding-top: 15px; }
            .section h3 { color: #4CAF50; margin-bottom: 15px; }
        </style>
    </head>
    <body>
        <div class='header'>
            <h2>📝 New Student Application</h2>
        </div>
        <div class='content'>
            <h3>Learner Information</h3>
            <div class='field'><span class='label'>Learner's Name:</span> $learnerName</div>
            <div class='field'><span class='label'>Current Class:</span> $currentClass</div>
            <div class='field'><span class='label'>Term to Join:</span> Term $term</div>
            <div class='field'><span class='label'>Year to Join:</span> $year</div>
            <div class='field'><span class='label'>Preferred Campus:</span> $campus</div>
            
            <div class='section'>
                <h3>Mother's Information</h3>
                <div class='field'><span class='label'>Name:</span> $motherName</div>
                <div class='field'><span class='label'>Phone:</span> $motherPhone</div>
                <div class='field'><span class='label'>Email:</span> <a href='mailto:$motherEmail'>$motherEmail</a></div>
            </div>
            
            <div class='section'>
                <h3>Father's Information</h3>
                <div class='field'><span class='label'>Name:</span> $fatherName</div>
                <div class='field'><span class='label'>Phone:</span> $fatherPhone</div>
                <div class='field'><span class='label'>Email:</span> <a href='mailto:$fatherEmail'>$fatherEmail</a></div>
            </div>
            
            <div class='section'>
                <p style='text-align: center; color: #666;'><em>Submitted on: " . date('F j, Y, g:i a') . "</em></p>
            </div>
        </div>
    </body>
    </html>
    ";
    
    // Plain text version
    $mail->AltBody = "
NEW STUDENT APPLICATION

Learner Information:
- Name: $learnerName
- Current Class: $currentClass
- Term to Join: Term $term
- Year to Join: $year
- Preferred Campus: $campus

Mother's Information:
- Name: $motherName
- Phone: $motherPhone
- Email: $motherEmail

Father's Information:
- Name: $fatherName
- Phone: $fatherPhone
- Email: $fatherEmail

Submitted on: " . date('F j, Y, g:i a');

    // Send email
    if ($mail->send()) {
        echo 'success';
    } else {
        throw new Exception('Failed to send email');
    }
    
} catch (Exception $e) {
    // Log error for debugging
    error_log("PHPMailer Error: {$mail->ErrorInfo}");
    
    // Return user-friendly error
    echo "Failed to send application. Error: {$mail->ErrorInfo}";
}
?>