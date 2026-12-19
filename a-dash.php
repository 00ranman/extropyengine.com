<?php
/* Extropy Engine analytics dashboard (private).
   HTTP Basic Auth. The password itself is never stored here or on the
   server — only its SHA-256 hash (the password is a 32-char random secret,
   kept in ~/workspace/site-analytics/dashboard-access.txt on Randall's VM).
   Read-only: this page never writes to the database. */

declare(strict_types=1);
date_default_timezone_set('America/Chicago');

const AUTH_USER = 'randall';
const AUTH_PASS_SHA256 = '2a9f2652fadbe095b184d9f3ea7eba274c33d545e443debc21f7c1647da7636c';

$givenUser = $_SERVER['PHP_AUTH_USER'] ?? '';
$givenPass = $_SERVER['PHP_AUTH_PW'] ?? '';
if (
    !hash_equals(AUTH_USER, $givenUser) ||
    !hash_equals(AUTH_PASS_SHA256, hash('sha256', $givenPass))
) {
    header('WWW-Authenticate: Basic realm="Extropy Analytics"');
    http_response_code(401);
    echo 'Authentication required.';
    exit;
}

header('X-Robots-Tag: noindex, nofollow');
header('Content-Type: text/html; charset=utf-8');

function e(string $s): string
{
    return htmlspecialchars($s, ENT_QUOTES, 'UTF-8');
}

$dbFile = __DIR__ . '/_adata/hits.sqlite';
$daily = [];
$pages = [];
$refs = [];
$countries = [];
$devices = [];
$error = null;

if (!is_file($dbFile)) {
    $error = 'No data collected yet (database does not exist).';
} else {
    try {
        $db = new PDO('sqlite:' . $dbFile);
        $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

        $stmt = $db->query(
            "SELECT day, COUNT(*) AS hits, COUNT(DISTINCT vhash) AS uniques
             FROM hits
             WHERE day >= date('now', 'localtime', '-29 days')
             GROUP BY day ORDER BY day DESC"
        );
        $daily = $stmt->fetchAll(PDO::FETCH_ASSOC);

        $stmt = $db->query(
            "SELECT path, COUNT(*) AS hits FROM hits
             WHERE day >= date('now', 'localtime', '-29 days')
             GROUP BY path ORDER BY hits DESC LIMIT 25"
        );
        $pages = $stmt->fetchAll(PDO::FETCH_ASSOC);

        $stmt = $db->query(
            "SELECT CASE WHEN ref = '' THEN 'direct' ELSE ref END AS r,
                    COUNT(*) AS hits FROM hits
             WHERE day >= date('now', 'localtime', '-29 days')
             GROUP BY r ORDER BY hits DESC LIMIT 25"
        );
        $refs = $stmt->fetchAll(PDO::FETCH_ASSOC);

        $stmt = $db->query(
            "SELECT CASE WHEN country = '' THEN '(unknown)' ELSE country END AS c,
                    COUNT(*) AS hits FROM hits
             WHERE day >= date('now', 'localtime', '-29 days')
             GROUP BY c ORDER BY hits DESC LIMIT 25"
        );
        $countries = $stmt->fetchAll(PDO::FETCH_ASSOC);

        $stmt = $db->query(
            "SELECT device, COUNT(*) AS hits FROM hits
             WHERE day >= date('now', 'localtime', '-29 days')
             GROUP BY device ORDER BY hits DESC"
        );
        $devices = $stmt->fetchAll(PDO::FETCH_ASSOC);
    } catch (Throwable $ex) {
        $error = 'Could not read the database.';
    }
}
?>
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="robots" content="noindex, nofollow">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Extropy Engine — Analytics</title>
<style>
  body { font-family: system-ui, sans-serif; margin: 2rem auto; max-width: 880px; padding: 0 1rem; color: #111; background: #fafafa; }
  h1 { font-size: 1.4rem; } h2 { font-size: 1.05rem; margin-top: 2rem; }
  table { border-collapse: collapse; width: 100%; background: #fff; }
  th, td { border: 1px solid #ddd; padding: 0.35rem 0.6rem; text-align: left; font-size: 0.92rem; }
  th { background: #f0f0f0; }
  td.n, th.n { text-align: right; }
  .cols { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
  @media (max-width: 640px) { .cols { grid-template-columns: 1fr; } }
  .note { color: #555; font-size: 0.85rem; }
</style>
</head>
<body>
<h1>Extropy Engine — Analytics (last 30 days)</h1>
<p class="note">Anonymous counts only: no cookies, no stored IPs, no cross-day tracking.
Uniques are estimated per day from a daily-rotating salted hash.</p>

<?php if ($error !== null): ?>
<p><strong><?= e($error) ?></strong></p>
<?php else: ?>

<h2>Per day</h2>
<table>
<tr><th>Day</th><th class="n">Hits</th><th class="n">Est. unique visitors</th></tr>
<?php foreach ($daily as $row): ?>
<tr><td><?= e($row['day']) ?></td><td class="n"><?= e((string) $row['hits']) ?></td><td class="n"><?= e((string) $row['uniques']) ?></td></tr>
<?php endforeach; ?>
<?php if (!$daily): ?><tr><td colspan="3">No hits yet.</td></tr><?php endif; ?>
</table>

<div class="cols">
<div>
<h2>Top pages</h2>
<table>
<tr><th>Path</th><th class="n">Hits</th></tr>
<?php foreach ($pages as $row): ?>
<tr><td><?= e($row['path']) ?></td><td class="n"><?= e((string) $row['hits']) ?></td></tr>
<?php endforeach; ?>
</table>
</div>
<div>
<h2>Top referrers</h2>
<table>
<tr><th>Referrer host</th><th class="n">Hits</th></tr>
<?php foreach ($refs as $row): ?>
<tr><td><?= e($row['r']) ?></td><td class="n"><?= e((string) $row['hits']) ?></td></tr>
<?php endforeach; ?>
</table>
</div>
<div>
<h2>Top countries</h2>
<table>
<tr><th>Country</th><th class="n">Hits</th></tr>
<?php foreach ($countries as $row): ?>
<tr><td><?= e($row['c']) ?></td><td class="n"><?= e((string) $row['hits']) ?></td></tr>
<?php endforeach; ?>
</table>
</div>
<div>
<h2>Devices</h2>
<table>
<tr><th>Device class</th><th class="n">Hits</th></tr>
<?php foreach ($devices as $row): ?>
<tr><td><?= e($row['device']) ?></td><td class="n"><?= e((string) $row['hits']) ?></td></tr>
<?php endforeach; ?>
</table>
</div>
</div>

<?php endif; ?>
</body>
</html>
