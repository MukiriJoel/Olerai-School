<?php
// Load Composer's autoloader (if using Composer)
require 'vendor/autoload.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = htmlspecialchars(trim($_POST['userName']));
    $email = filter_var($_POST['userEmail'], FILTER_SANITIZE_EMAIL);
    $phone = htmlspecialchars(trim($_POST['userPhone']));
    $subject = htmlspecialchars(trim($_POST['userSubject']));
    $message = htmlspecialchars(trim($_POST['userMessage']));

    // Create a new PHPMailer instance
    $mail = new PHPMailer(true);
    try {
        // Server settings
        $mail->isSMTP();                                      // Set mailer to use SMTP
        $mail->Host = 'mail.oleraischools.sc.ke';                       // Specify SMTP server
        $mail->SMTPAuth = true;                               // Enable SMTP authentication
        $mail->Username = 'info@oleraischools.sc.ke';             // SMTP username
        $mail->Password = 'Kenya@1234';              // SMTP password (or App Password for Gmail)
        $mail->SMTPSecure = 'ssl';                            // Enable TLS encryption
        $mail->Port = 465;                                    // TCP port to connect to

        // Recipients
        $mail->setFrom($email, $name);                        // Sender email and name
        $mail->addAddress('info@oleraischools.sc.ke');     // Add a recipient

        // Content
        $mail->isHTML(false);                                 // Set email format to plain text
        $mail->Subject = 'Message from ' . $name;
        $mail->Body    = $message;

        // Send the email
        $mail->send();
        
        echo 'Email sent successfully!';
    } catch (Exception $e) {
        echo "Failed to send email. Mailer Error: {$mail->ErrorInfo}";
    }
}
?>
