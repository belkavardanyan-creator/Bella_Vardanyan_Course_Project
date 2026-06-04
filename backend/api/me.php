<?php
declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

require_method('GET');

$userId = (int)($_SESSION['user_id'] ?? 0);
if ($userId <= 0) {
  json_response(401, ['ok' => false, 'error' => 'Not authenticated']);
}

try {
  $pdo = db();
  $stmt = $pdo->prepare('SELECT id, full_name, email, phone, created_at FROM users WHERE id = ? LIMIT 1');
  $stmt->execute([$userId]);
  $user = $stmt->fetch();
  if (!$user) {
    json_response(401, ['ok' => false, 'error' => 'Not authenticated']);
  }

  json_response(200, ['ok' => true, 'data' => $user]);
} catch (Throwable $e) {
  json_response(500, ['ok' => false, 'error' => 'Server error']);
}

