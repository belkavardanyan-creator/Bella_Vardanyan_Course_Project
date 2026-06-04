<?php
declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

require_method('POST');
$userId = require_auth_user_id();
$body = read_json_body();
$professionalId = (int)($body['professionalId'] ?? 0);

if ($professionalId <= 0) {
  json_response(422, ['ok' => false, 'error' => 'professionalId is required']);
}

try {
  $pdo = db();
  $pdo->beginTransaction();

  $existsStmt = $pdo->prepare('SELECT id FROM professionals WHERE id = ? LIMIT 1');
  $existsStmt->execute([$professionalId]);
  if (!$existsStmt->fetch()) {
    $pdo->rollBack();
    json_response(404, ['ok' => false, 'error' => 'Professional not found']);
  }

  $currentStmt = $pdo->prepare('SELECT id FROM user_connections WHERE user_id = ? AND professional_id = ? LIMIT 1');
  $currentStmt->execute([$userId, $professionalId]);
  $current = $currentStmt->fetch();

  $isConnected = false;
  if ($current) {
    $deleteStmt = $pdo->prepare('DELETE FROM user_connections WHERE id = ?');
    $deleteStmt->execute([(int)$current['id']]);

    $decStmt = $pdo->prepare('UPDATE professionals SET total_connections = GREATEST(total_connections - 1, 0) WHERE id = ?');
    $decStmt->execute([$professionalId]);
  } else {
    $insertStmt = $pdo->prepare('INSERT INTO user_connections (user_id, professional_id, status) VALUES (?, ?, "connected")');
    $insertStmt->execute([$userId, $professionalId]);

    $incStmt = $pdo->prepare('UPDATE professionals SET total_connections = total_connections + 1 WHERE id = ?');
    $incStmt->execute([$professionalId]);
    $isConnected = true;
  }

  $countStmt = $pdo->prepare('SELECT total_connections FROM professionals WHERE id = ? LIMIT 1');
  $countStmt->execute([$professionalId]);
  $countRow = $countStmt->fetch();

  $pdo->commit();

  json_response(200, [
    'ok' => true,
    'data' => [
      'professionalId' => (string)$professionalId,
      'isConnected' => $isConnected,
      'connections' => (int)($countRow['total_connections'] ?? 0),
    ],
  ]);
} catch (Throwable $e) {
  if (isset($pdo) && $pdo instanceof PDO && $pdo->inTransaction()) {
    $pdo->rollBack();
  }
  json_response(500, ['ok' => false, 'error' => 'Server error']);
}
