<?php
declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

$userId = require_auth_user_id();
$method = strtoupper($_SERVER['REQUEST_METHOD'] ?? '');

try {
  $pdo = db();

  if ($method === 'GET') {
    $stmt = $pdo->prepare(
      'SELECT id, full_name, email, phone, title, profession, location, bio, avatar_url, open_to, created_at
       FROM users WHERE id = ? LIMIT 1'
    );
    $stmt->execute([$userId]);
    $user = $stmt->fetch();
    if (!$user) {
      json_response(404, ['ok' => false, 'error' => 'User not found']);
    }
    json_response(200, ['ok' => true, 'data' => $user]);
  }

  if ($method === 'PUT' || $method === 'POST') {
    $body = read_json_body();
    $fullName = trim((string)($body['fullName'] ?? ''));
    $title = trim((string)($body['title'] ?? ''));
    $profession = trim((string)($body['profession'] ?? ''));
    $location = trim((string)($body['location'] ?? ''));
    $bio = trim((string)($body['bio'] ?? ''));
    $avatarUrl = trim((string)($body['avatarUrl'] ?? ''));
    $avatarData = (string)($body['avatarData'] ?? '');
    $openTo = trim((string)($body['openTo'] ?? ''));
    $phone = trim((string)($body['phone'] ?? ''));

    if ($fullName === '') {
      json_response(422, ['ok' => false, 'error' => 'Full name is required']);
    }

    if ($avatarData !== '') {
      try {
        $avatarUrl = save_user_avatar_from_data_url($userId, $avatarData);
      } catch (InvalidArgumentException $e) {
        json_response(422, ['ok' => false, 'error' => $e->getMessage()]);
      } catch (Throwable $e) {
        json_response(500, ['ok' => false, 'error' => 'Could not save photo']);
      }
    } elseif ($avatarUrl === '') {
      $cur = $pdo->prepare('SELECT avatar_url FROM users WHERE id = ? LIMIT 1');
      $cur->execute([$userId]);
      $row = $cur->fetch();
      $avatarUrl = (string)($row['avatar_url'] ?? '');
    }

    $stmt = $pdo->prepare(
      'UPDATE users SET full_name = ?, title = ?, profession = ?, location = ?, bio = ?, avatar_url = ?, open_to = ?, phone = ?
       WHERE id = ?'
    );
    $stmt->execute([$fullName, $title, $profession, $location, $bio, $avatarUrl, $openTo, $phone ?: null, $userId]);

    $stmt = $pdo->prepare(
      'SELECT id, full_name, email, phone, title, profession, location, bio, avatar_url, open_to, created_at
       FROM users WHERE id = ? LIMIT 1'
    );
    $stmt->execute([$userId]);
    json_response(200, ['ok' => true, 'data' => $stmt->fetch()]);
  }

  json_response(405, ['ok' => false, 'error' => 'Method not allowed']);
} catch (Throwable $e) {
  json_response(500, ['ok' => false, 'error' => 'Server error']);
}
