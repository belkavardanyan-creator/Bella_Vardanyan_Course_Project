<?php
declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

require_method('POST');
$body = read_json_body();

$fullName = trim((string)($body['fullName'] ?? ''));
$emailOrPhone = trim((string)($body['emailOrPhone'] ?? ''));
$password = (string)($body['password'] ?? '');

$fieldErrors = [];
if ($fullName === '') $fieldErrors['fullName'] = 'Full name is required';
if ($emailOrPhone === '') $fieldErrors['emailOrPhone'] = 'Email or phone is required';
if ($password === '' || strlen($password) < 6) $fieldErrors['password'] = 'Password must be at least 6 characters';

if ($fieldErrors) {
  json_response(422, ['ok' => false, 'error' => 'Validation error', 'fieldErrors' => $fieldErrors]);
}

$email = null;
$phone = null;
if (strpos($emailOrPhone, '@') !== false) {
  if (!filter_var($emailOrPhone, FILTER_VALIDATE_EMAIL)) {
    json_response(422, ['ok' => false, 'error' => 'Validation error', 'fieldErrors' => ['emailOrPhone' => 'Email is invalid']]);
  }
  $email = strtolower($emailOrPhone);
} else {
  $phone = $emailOrPhone;
}

try {
  $pdo = db();

  if ($email !== null) {
    $stmt = $pdo->prepare('SELECT id FROM users WHERE email = ? LIMIT 1');
    $stmt->execute([$email]);
    if ($stmt->fetch()) {
      json_response(409, ['ok' => false, 'error' => 'Email already exists', 'fieldErrors' => ['emailOrPhone' => 'Email already exists']]);
    }
  }

  if ($phone !== null) {
    $stmt = $pdo->prepare('SELECT id FROM users WHERE phone = ? LIMIT 1');
    $stmt->execute([$phone]);
    if ($stmt->fetch()) {
      json_response(409, ['ok' => false, 'error' => 'Phone already exists', 'fieldErrors' => ['emailOrPhone' => 'Phone already exists']]);
    }
  }

  $hash = password_hash($password, PASSWORD_DEFAULT);
  $stmt = $pdo->prepare('INSERT INTO users (full_name, email, phone, password_hash) VALUES (?, ?, ?, ?)');
  $stmt->execute([$fullName, $email, $phone, $hash]);

  $userId = (int)$pdo->lastInsertId();
  $_SESSION['user_id'] = $userId;

  json_response(200, ['ok' => true, 'data' => ['userId' => $userId, 'fullName' => $fullName]]);
} catch (Throwable $e) {
  json_response(500, ['ok' => false, 'error' => 'Server error']);
}

