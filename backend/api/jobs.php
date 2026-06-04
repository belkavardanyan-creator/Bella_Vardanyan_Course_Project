<?php
declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

require_method('GET');
$userId = require_auth_user_id();

$search = trim((string)($_GET['search'] ?? ''));
$type = trim((string)($_GET['type'] ?? 'All'));
$experience = trim((string)($_GET['experience'] ?? 'All'));
$industry = trim((string)($_GET['industry'] ?? 'All'));

$where = [];
$params = [':userId' => $userId];

if ($search !== '') {
  $where[] = '(j.title LIKE :search OR j.company LIKE :search OR j.location LIKE :search OR j.description LIKE :search)';
  $params[':search'] = '%' . $search . '%';
}
if ($type !== 'All') {
  $allowedTypes = ['Full-time', 'Part-time', 'Contract', 'Freelance'];
  if (!in_array($type, $allowedTypes, true)) {
    json_response(422, ['ok' => false, 'error' => 'Invalid job type filter']);
  }
  $where[] = 'j.`type` = :jobType';
  $params[':jobType'] = $type;
}
if ($experience !== 'All') {
  $where[] = 'j.experience = :experience';
  $params[':experience'] = $experience;
}
if ($industry !== 'All') {
  $where[] = 'j.industry = :industry';
  $params[':industry'] = $industry;
}

$sql = "
  SELECT
    j.id, j.title, j.company, j.location, j.type, j.salary, j.posted_date, j.description,
    j.requirements, j.experience, j.industry, j.is_new, j.company_logo,
    CASE WHEN usj.id IS NULL THEN 0 ELSE 1 END AS is_saved
  FROM jobs j
  LEFT JOIN user_saved_jobs usj
    ON usj.job_id = j.id
   AND usj.user_id = :userId
  " . ($where ? ('WHERE ' . implode(' AND ', $where)) : '') . "
  ORDER BY j.id DESC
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
      'company' => (string)$row['company'],
      'location' => (string)$row['location'],
      'type' => (string)$row['type'],
      'salary' => (string)$row['salary'],
      'postedDate' => (string)$row['posted_date'],
      'description' => (string)$row['description'],
      'requirements' => array_values(array_filter(array_map('trim', explode(',', (string)$row['requirements'])))),
      'experience' => (string)$row['experience'],
      'industry' => (string)$row['industry'],
      'isNew' => (int)$row['is_new'] === 1,
      'isSaved' => (int)$row['is_saved'] === 1,
      'companyLogo' => (string)$row['company_logo'],
    ];
  }, $rows);

  json_response(200, ['ok' => true, 'data' => $data]);
} catch (Throwable $e) {
  json_response(500, ['ok' => false, 'error' => 'Server error']);
}
