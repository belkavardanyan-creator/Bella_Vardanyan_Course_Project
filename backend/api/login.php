<?php
declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

require_method('POST');
$body = read_json_body();

$email = strtolower(trim((string)($body['email'] ?? '')));
$password = (string)($body['password'] ?? '');

$fieldErrors = [];
if ($email === '') $fieldErrors['email'] = 'Email is required';
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) $fieldErrors['email'] = 'Email is invalid';
if ($password === '') $fieldErrors['password'] = 'Password is required';
if ($fieldErrors) {
  json_response(422, ['ok' => false, 'error' => 'Validation error', 'fieldErrors' => $fieldErrors]);
}

try {
  $pdo = db();
  $stmt = $pdo->prepare('SELECT id, full_name, password_hash FROM users WHERE email = ? LIMIT 1');
  $stmt->execute([$email]);
  $user = $stmt->fetch();
  if (!$user || !password_verify($password, (string)$user['password_hash'])) {
    json_response(401, ['ok' => false, 'error' => 'Invalid email or password']);
  }

  $_SESSION['user_id'] = (int)$user['id'];
  json_response(200, ['ok' => true, 'data' => ['userId' => (int)$user['id'], 'fullName' => (string)$user['full_name']]]);
} catch (Throwable $e) {
  json_response(500, ['ok' => false, 'error' => 'Server error']);
}

