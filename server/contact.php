<?php
/**
 * Contact form handler for The Amigos Project.
 *
 * Receives a POST from /contact/ and emails the submission to the address
 * configured in $TO_EMAIL below. On success it redirects to /contact/?sent=1.
 * On any failure it redirects to /contact/?error=<reason>.
 *
 * Requires PHP >= 7.0. No external libraries needed.
 *
 * To change the destination address, edit the $TO_EMAIL value below.
 */

declare(strict_types=1);

// ─── Configuration ───────────────────────────────────────────────────────────
$TO_EMAIL  = 'amigos@timetohelp.nl';
$SITE_NAME = 'The Amigos Project';
$REDIRECT_BASE = '/contact/';
// ─────────────────────────────────────────────────────────────────────────────

function redirect(string $base, string $query): void {
    header('Location: ' . $base . '?' . $query, true, 303);
    exit;
}

function clean(string $value): string {
    $value = trim($value);
    $value = str_replace(["\r", "\n", "%0a", "%0d"], '', $value);
    return $value;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    redirect($REDIRECT_BASE, 'error=method');
}

// Honeypot: real users leave this empty; bots fill it in.
if (!empty($_POST['website'] ?? '')) {
    // Pretend success so bots don't retry.
    redirect($REDIRECT_BASE, 'sent=1');
}

$firstName = clean((string)($_POST['firstName'] ?? ''));
$lastName  = clean((string)($_POST['lastName']  ?? ''));
$email     = clean((string)($_POST['email']     ?? ''));
$message   = trim((string)($_POST['message']   ?? ''));
$audience  = $_POST['audience'] ?? [];

if (!is_array($audience)) {
    $audience = [$audience];
}
$audience = array_map(fn($a) => clean((string)$a), $audience);
$audience = array_filter($audience, fn($a) => $a !== '');

if ($firstName === '' || $lastName === '' || $email === '' || $message === '') {
    redirect($REDIRECT_BASE, 'error=missing');
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    redirect($REDIRECT_BASE, 'error=email');
}

if (mb_strlen($message) > 5000) {
    redirect($REDIRECT_BASE, 'error=length');
}

$audienceList = empty($audience) ? '(not specified)' : implode(', ', $audience);

$subject = sprintf('[%s] New enquiry from %s %s', $SITE_NAME, $firstName, $lastName);

$body  = "You received a new message from the Amigos Project website.\n\n";
$body .= "Name:      $firstName $lastName\n";
$body .= "Email:     $email\n";
$body .= "Reaching out as: $audienceList\n";
$body .= "------------------------------------------------------------\n";
$body .= $message . "\n";
$body .= "------------------------------------------------------------\n";
$body .= "Sent from: " . ($_SERVER['HTTP_HOST'] ?? 'amigoseducation.nl') . "\n";

$serverHost = $_SERVER['HTTP_HOST'] ?? 'amigoseducation.nl';
$fromAddress = 'no-reply@' . preg_replace('/^www\./', '', $serverHost);

$headers   = [];
$headers[] = 'From: ' . $SITE_NAME . ' <' . $fromAddress . '>';
$headers[] = 'Reply-To: ' . $firstName . ' ' . $lastName . ' <' . $email . '>';
$headers[] = 'X-Mailer: AmigosContactForm/1.0';
$headers[] = 'Content-Type: text/plain; charset=UTF-8';
$headers[] = 'MIME-Version: 1.0';

$sent = @mail($TO_EMAIL, $subject, $body, implode("\r\n", $headers), '-f' . $fromAddress);

if (!$sent) {
    redirect($REDIRECT_BASE, 'error=mail');
}

redirect($REDIRECT_BASE, 'sent=1');
