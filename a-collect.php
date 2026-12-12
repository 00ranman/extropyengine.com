<?php
/* Extropy Engine analytics collector.
   Stores ONE anonymous row per human page view:
   timestamp, day, page path, referrer hostname, country (CDN header only),
   device class, and a daily-rotating salted hash of IP+UA used only to
   estimate that day's unique visitors. The raw IP is hashed in memory and
   discarded; it is never written anywhere. No cookies are set or read. */

declare(strict_types=1);
date_default_timezone_set('America/Chicago');

http_response_code(204);

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    exit;
}

$ua = $_SERVER['HTTP_USER_AGENT'] ?? '';
if ($ua === '') {
    exit; // no UA: not a browser page view
}

// Server-side bot filter: known crawler / tool / monitor user agents.
$botNeedles = [
    'bot', 'crawler', 'spider', 'slurp', 'headless', 'curl', 'wget',
    'python', 'httpclient', 'okhttp', 'axios', 'node-fetch', 'go-http',
    'java/', 'libwww', 'lighthouse', 'pingdom', 'uptimerobot', 'statuscake',
    'facebookexternalhit', 'meta-externalagent', 'bytespider', 'petalbot',
    'semrush', 'ahrefs', 'mj12', 'dotbot', 'archive.org_bot', 'ia_archiver',
    'preview', 'scanner', 'phantom', 'puppeteer', 'playwright', 'selenium',
];
$uaLower = strtolower($ua);
foreach ($botNeedles as $needle) {
    if (str_contains($uaLower, $needle)) {
        exit;
    }
}

$raw = file_get_contents('php://input');
if ($raw === false || strlen($raw) > 4096) {
    exit;
}
$data = json_decode($raw, true);
if (!is_array($data)) {
    exit;
}

// Page path: must be a local absolute path, no query string kept.
$path = $data['p'] ?? '';
if (!is_string($path) || $path === '' || $path[0] !== '/' || strlen($path) > 512) {
    exit;
}
$path = strtok($path, '?#');
if (str_contains($path, '..')) {
    exit;
}

// Referrer hostname only (never a full URL); empty means direct/internal.
$ref = $data['r'] ?? '';
if (!is_string($ref) || strlen($ref) > 253 || !preg_match('/^[a-z0-9.\-]*$/i', $ref)) {
    $ref = '';
}

// Device class from a fixed allowlist.
$device = $data['d'] ?? '';
if (!in_array($device, ['mobile', 'desktop', 'tablet'], true)) {
    $device = 'desktop';
}

// Country only when a CDN header provides it; otherwise omitted.
$country = '';
if (!empty($_SERVER['HTTP_CF_IPCOUNTRY'])) {
    $cc = strtoupper(trim((string) $_SERVER['HTTP_CF_IPCOUNTRY']));
    if (preg_match('/^[A-Z]{2}$/', $cc) && $cc !== 'XX' && $cc !== 'T1') {
        $country = $cc;
    }
}

$dir = __DIR__ . '/_adata';
if (!is_dir($dir)) {
    @mkdir($dir, 0700, true);
}

// Daily-rotating salt: regenerated each calendar day, kept only on the
// server inside the access-denied data directory.
$today = date('Y-m-d');
$saltFile = $dir . '/salt.txt';
$salt = null;
if (is_file($saltFile)) {
    $parts = explode(':', trim((string) file_get_contents($saltFile)), 2);
    if (count($parts) === 2 && $parts[0] === $today && strlen($parts[1]) >= 32) {
        $salt = $parts[1];
    }
}
if ($salt === null) {
    $salt = bin2hex(random_bytes(32));
    @file_put_contents($saltFile, $today . ':' . $salt, LOCK_EX);
}

// Visitor hash: salted, valid for today only. Raw IP never stored.
$ip = $_SERVER['HTTP_CF_CONNECTING_IP'] ?? ($_SERVER['REMOTE_ADDR'] ?? '');
$vhash = hash('sha256', $salt . '|' . $ip . '|' . $ua);

try {
    $db = new PDO('sqlite:' . $dir . '/hits.sqlite');
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $db->exec(
        'CREATE TABLE IF NOT EXISTS hits (
            ts INTEGER NOT NULL,
            day TEXT NOT NULL,
            path TEXT NOT NULL,
            ref TEXT NOT NULL DEFAULT \'\',
            country TEXT NOT NULL DEFAULT \'\',
            device TEXT NOT NULL DEFAULT \'desktop\',
            vhash TEXT NOT NULL
        )'
    );
    $db->exec('CREATE INDEX IF NOT EXISTS idx_hits_day ON hits(day)');
    $stmt = $db->prepare(
        'INSERT INTO hits (ts, day, path, ref, country, device, vhash)
         VALUES (:ts, :day, :path, :ref, :country, :device, :vhash)'
    );
    $stmt->execute([
        ':ts' => time(),
        ':day' => $today,
        ':path' => $path,
        ':ref' => strtolower($ref),
        ':country' => $country,
        ':device' => $device,
        ':vhash' => $vhash,
    ]);
} catch (Throwable $e) {
    // Fail silently: analytics must never break the site.
}
