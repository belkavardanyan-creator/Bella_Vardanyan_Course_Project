<?php
declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

require_method('POST');
$userId = require_auth_user_id();
$body = read_json_body();
$eventId = (int)($body['eventId'] ?? 0);

if ($eventId <= 0) {
  json_response(422, ['ok' => false, 'error' => 'eventId is required']);
}

try {
  $pdo = db();
  $pdo->beginTransaction();

  $exists = $pdo->prepare('SELECT id, is_past FROM events WHERE id = ? LIMIT 1');
  $exists->execute([$eventId]);
  $event = $exists->fetch();
  if (!$event) {
    $pdo->rollBack();
    json_response(404, ['ok' => false, 'error' => 'Event not found']);
  }
  if ((int)$event['is_past'] === 1) {
    $pdo->rollBack();
    json_response(400, ['ok' => false, 'error' => 'Cannot register for past event']);
  }

  $check = $pdo->prepare('SELECT id FROM user_event_registrations WHERE user_id = ? AND event_id = ? LIMIT 1');
  $check->execute([$userId, $eventId]);
  $current = $check->fetch();

  $isRegistered = false;
  if ($current) {
    $del = $pdo->prepare('DELETE FROM user_event_registrations WHERE id = ?');
    $del->execute([(int)$current['id']]);
    $upd = $pdo->prepare('UPDATE events SET attendees = GREATEST(attendees - 1, 0) WHERE id = ?');
    $upd->execute([$eventId]);
  } else {
    $ins = $pdo->prepare('INSERT INTO user_event_registrations (user_id, event_id) VALUES (?, ?)');
    $ins->execute([$userId, $eventId]);
    $upd = $pdo->prepare('UPDATE events SET attendees = attendees + 1 WHERE id = ?');
    $upd->execute([$eventId]);
    $isRegistered = true;
  }

  $cnt = $pdo->prepare('SELECT attendees FROM events WHERE id = ? LIMIT 1');
  $cnt->execute([$eventId]);
  $row = $cnt->fetch();

  $pdo->commit();
  json_response(200, [
    'ok' => true,
    'data' => ['eventId' => (string)$eventId, 'isRegistered' => $isRegistered, 'attendees' => (int)($row['attendees'] ?? 0)],
  ]);
} catch (Throwable $e) {
  if (isset($pdo) && $pdo instanceof PDO && $pdo->inTransaction()) {
    $pdo->rollBack();
  }
  json_response(500, ['ok' => false, 'error' => 'Server error']);
}
