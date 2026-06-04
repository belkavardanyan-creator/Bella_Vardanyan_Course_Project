<?php
declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

require_method('GET');
$userId = require_auth_user_id();

$search = trim((string)($_GET['search'] ?? ''));
$type = trim((string)($_GET['type'] ?? 'All'));
$locationType = trim((string)($_GET['locationType'] ?? 'All'));
$tab = trim((string)($_GET['tab'] ?? 'upcoming'));

$where = [];
$params = [':userId' => $userId];

if ($search !== '') {
  $where[] = '(e.title LIKE :search OR e.description LIKE :search OR e.host LIKE :search)';
  $params[':search'] = '%' . $search . '%';
}
if ($type !== 'All') {
  $where[] = 'e.type = :type';
  $params[':type'] = $type;
}
if ($locationType === 'Online') {
  $where[] = 'e.is_virtual = 1';
}
if ($locationType === 'In-Person') {
  $where[] = 'e.is_virtual = 0';
}
if ($tab === 'past') {
  $where[] = 'e.is_past = 1';
} else {
  $where[] = 'e.is_past = 0';
}

$sql = "
  SELECT
    e.id, e.title, e.type, e.event_date, e.event_time, e.location, e.is_virtual,
    e.attendees, e.max_attendees, e.description, e.host, e.image_url, e.is_past, e.price,
    CASE WHEN uer.id IS NULL THEN 0 ELSE 1 END AS is_registered
  FROM events e
  LEFT JOIN user_event_registrations uer
    ON uer.event_id = e.id
   AND uer.user_id = :userId
  " . ($where ? ('WHERE ' . implode(' AND ', $where)) : '') . "
  ORDER BY e.id DESC
";

try {
  $pdo = db();
  $stmt = $pdo->prepare($sql);
  $stmt->execute($params);
  $rows = $stmt->fetchAll();

  $data = array_map(static function(array $row): array {
    return [
      'id' => (string)$row['id'],
      'title' => (string)$row['title'],
      'type' => (string)$row['type'],
      'date' => (string)$row['event_date'],
      'time' => (string)$row['event_time'],
      'location' => (string)$row['location'],
      'isVirtual' => (int)$row['is_virtual'] === 1,
      'attendees' => (int)$row['attendees'],
      'maxAttendees' => (int)$row['max_attendees'],
      'description' => (string)$row['description'],
      'host' => (string)$row['host'],
      'imageUrl' => (string)$row['image_url'],
      'isRegistered' => (int)$row['is_registered'] === 1,
      'isPast' => (int)$row['is_past'] === 1,
      'price' => (string)$row['price'],
    ];
  }, $rows);

  json_response(200, ['ok' => true, 'data' => $data]);
} catch (Throwable $e) {
  json_response(500, ['ok' => false, 'error' => 'Server error']);
}
