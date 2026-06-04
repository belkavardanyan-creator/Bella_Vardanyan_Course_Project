<?php
declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

require_method('POST');
$userId = require_auth_user_id();
$body = read_json_body();
$jobId = (int)($body['jobId'] ?? 0);

if ($jobId <= 0) {
  json_response(422, ['ok' => false, 'error' => 'jobId is required']);
}

try {
  $pdo = db();

  $exists = $pdo->prepare('SELECT id FROM jobs WHERE id = ? LIMIT 1');
  $exists->execute([$jobId]);
  if (!$exists->fetch()) {
    json_response(404, ['ok' => false, 'error' => 'Job not found']);
  }

  $check = $pdo->prepare('SELECT id FROM user_saved_jobs WHERE user_id = ? AND job_id = ? LIMIT 1');
  $check->execute([$userId, $jobId]);
  $current = $check->fetch();

  $isSaved = false;
  if ($current) {
    $del = $pdo->prepare('DELETE FROM user_saved_jobs WHERE id = ?');
    $del->execute([(int)$current['id']]);
  } else {
    $ins = $pdo->prepare('INSERT INTO user_saved_jobs (user_id, job_id) VALUES (?, ?)');
    $ins->execute([$userId, $jobId]);
    $isSaved = true;
  }

  json_response(200, ['ok' => true, 'data' => ['jobId' => (string)$jobId, 'isSaved' => $isSaved]]);
} catch (Throwable $e) {
  json_response(500, ['ok' => false, 'error' => 'Server error']);
}
