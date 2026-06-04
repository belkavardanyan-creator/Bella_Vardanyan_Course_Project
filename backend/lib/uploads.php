<?php
declare(strict_types=1);

function save_user_avatar_from_data_url(int $userId, string $dataUrl): string {
  if (!preg_match('#^data:image/(jpeg|jpg|png|webp);base64,#i', $dataUrl, $matches)) {
    throw new InvalidArgumentException('Invalid image format. Use JPEG, PNG, or WebP.');
  }

  $ext = strtolower($matches[1]) === 'jpg' ? 'jpeg' : strtolower($matches[1]);
  $binary = base64_decode(substr($dataUrl, strpos($dataUrl, ',') + 1), true);
  if ($binary === false || strlen($binary) > 2 * 1024 * 1024) {
    throw new InvalidArgumentException('Image is too large (max 2MB).');
  }

  $dir = __DIR__ . '/../uploads/avatars';
  if (!is_dir($dir) && !mkdir($dir, 0775, true) && !is_dir($dir)) {
    throw new RuntimeException('Could not create upload directory');
  }

  $filename = $userId . '.' . ($ext === 'jpeg' ? 'jpg' : $ext);
  $path = $dir . '/' . $filename;
  if (file_put_contents($path, $binary) === false) {
    throw new RuntimeException('Could not save image');
  }

  return '/uploads/avatars/' . $filename;
}

function public_avatar_url(?string $stored): ?string {
  if ($stored === null || $stored === '') return null;
  if (str_starts_with($stored, 'data:') || str_starts_with($stored, 'http')) {
    return $stored;
  }
  return $stored;
}
