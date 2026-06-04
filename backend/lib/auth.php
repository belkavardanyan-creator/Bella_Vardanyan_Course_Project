<?php
declare(strict_types=1);

require_once __DIR__ . '/http.php';

function require_auth_user_id(): int {
  $userId = (int)($_SESSION['user_id'] ?? 0);
  if ($userId <= 0) {
    json_response(401, ['ok' => false, 'error' => 'Not authenticated']);
  }

  return $userId;
}
