<?php
declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

$userId = require_auth_user_id();
$method = strtoupper($_SERVER['REQUEST_METHOD'] ?? '');

try {
  $pdo = db();

  if ($method === 'GET') {
    $professionalId = (int)($_GET['professionalId'] ?? 0);
    if ($professionalId <= 0) {
      json_response(422, ['ok' => false, 'error' => 'professionalId is required']);
    }

    $stmt = $pdo->prepare(
      'SELECT id, body, is_from_user, created_at
       FROM messages
       WHERE user_id = ? AND professional_id = ?
       ORDER BY created_at ASC'
    );
    $stmt->execute([$userId, $professionalId]);
    $rows = $stmt->fetchAll();

    $data = array_map(static function(array $row): array {
      return [
        'id' => (string)$row['id'],
        'body' => (string)$row['body'],
        'isFromUser' => (int)$row['is_from_user'] === 1,
        'createdAt' => (string)$row['created_at'],
      ];
    }, $rows);

    json_response(200, ['ok' => true, 'data' => $data]);
  }

  if ($method === 'POST') {
    $body = read_json_body();
    $professionalId = (int)($body['professionalId'] ?? 0);
    $text = trim((string)($body['body'] ?? ''));

    if ($professionalId <= 0 || $text === '') {
      json_response(422, ['ok' => false, 'error' => 'professionalId and body are required']);
    }

    $exists = $pdo->prepare('SELECT id FROM professionals WHERE id = ? LIMIT 1');
    $exists->execute([$professionalId]);
    if (!$exists->fetch()) {
      json_response(404, ['ok' => false, 'error' => 'Professional not found']);
    }

    $ins = $pdo->prepare(
      'INSERT INTO messages (user_id, professional_id, body, is_from_user) VALUES (?, ?, ?, 1)'
    );
    $ins->execute([$userId, $professionalId, $text]);

    json_response(200, [
      'ok' => true,
      'data' => [
        'id' => (string)$pdo->lastInsertId(),
        'body' => $text,
        'isFromUser' => true,
        'createdAt' => date('Y-m-d H:i:s'),
      ],
    ]);
  }

  json_response(405, ['ok' => false, 'error' => 'Method not allowed']);
} catch (Throwable $e) {
  json_response(500, ['ok' => false, 'error' => 'Server error']);
}
