<?php
declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

require_method('POST');
$body = read_json_body();
$email = strtolower(trim((string)($body['email'] ?? '')));

if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
  json_response(422, ['ok' => false, 'error' => 'Valid email is required']);
}

try {
  $pdo = db();
  $stmt = $pdo->prepare('SELECT id FROM users WHERE email = ? LIMIT 1');
  $stmt->execute([$email]);
  // Always return success to avoid email enumeration.
  json_response(200, [
    'ok' => true,
    'data' => [
      'message' => 'If an account exists for this email, password reset instructions have been sent.',
    ],
  ]);
} catch (Throwable $e) {
  json_response(500, ['ok' => false, 'error' => 'Server error']);
}
