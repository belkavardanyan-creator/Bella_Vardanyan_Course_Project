<?php
declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

require_method('GET');
$userId = require_auth_user_id();

$search = trim((string)($_GET['search'] ?? ''));
$profession = trim((string)($_GET['profession'] ?? 'all'));

$where = [];
$params = [':userId' => $userId];

if ($search !== '') {
  $where[] = '(p.full_name LIKE :search OR p.profession LIKE :search OR p.title LIKE :search OR p.location LIKE :search OR p.skills LIKE :search)';
  $params[':search'] = '%' . $search . '%';
}

if ($profession !== '' && strtolower($profession) !== 'all') {
  $where[] = 'p.profession = :profession';
  $params[':profession'] = $profession;
}

$sql = "
  SELECT
    p.id,
    p.full_name,
    p.profession,
    p.title,
    p.location,
    p.bio,
    p.skills,
    p.experience,
    p.image_url,
    p.total_connections,
    CASE WHEN uc.id IS NULL THEN 0 ELSE 1 END AS is_connected
  FROM professionals p
  LEFT JOIN user_connections uc
    ON uc.professional_id = p.id
   AND uc.user_id = :userId
  " . ($where ? ('WHERE ' . implode(' AND ', $where)) : '') . "
  ORDER BY p.full_name ASC
";

try {
  $pdo = db();
  $stmt = $pdo->prepare($sql);
  $stmt->execute($params);
  $rows = $stmt->fetchAll();

  $data = array_map(static function(array $row): array {
    $skills = array_values(array_filter(array_map('trim', explode(',', (string)$row['skills']))));
    return [
      'id' => (string)$row['id'],
      'name' => (string)$row['full_name'],
      'profession' => (string)$row['profession'],
      'title' => (string)$row['title'],
      'location' => (string)$row['location'],
      'bio' => (string)$row['bio'],
      'skills' => $skills,
      'experience' => (string)$row['experience'],
      'imageUrl' => (string)$row['image_url'],
      'connections' => (int)$row['total_connections'],
      'isConnected' => (int)$row['is_connected'] === 1,
    ];
  }, $rows);

  json_response(200, ['ok' => true, 'data' => $data]);
} catch (Throwable $e) {
  json_response(500, ['ok' => false, 'error' => 'Server error']);
}
