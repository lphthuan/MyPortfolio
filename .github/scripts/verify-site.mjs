import assert from 'node:assert/strict';

const origin = process.env.SITE_URL || 'https://lphthuan.id.vn';
const checks = [
  ['/', 'text/html', 'class="glass-panel profile-card"'],
  ['/index.php', 'text/html', 'class="glass-panel profile-card"'],
  ['/projects', 'text/html', 'id="projects-grid"'],
  ['/project/rope', 'text/html', 'ROPE'],
  ['/assets/css/style.css', 'text/css', '--bg-primary'],
  ['/assets/css/components.css', 'text/css', '.profile-card'],
  ['/assets/js/main.js', 'javascript', 'theme-toggle-btn'],
];

async function verify(path, contentType, marker) {
  const response = await fetch(new URL(path, origin), {
    headers: { 'Cache-Control': 'no-cache' },
    signal: AbortSignal.timeout(20000),
  });
  assert.equal(response.status, 200, `${path}: HTTP ${response.status}`);
  assert.ok(response.headers.get('content-type')?.includes(contentType), `${path}: unexpected content type`);
  const body = await response.text();
  assert.ok(body.includes(marker), `${path}: portfolio content missing`);
  if (contentType === 'text/html') {
    assert.ok(!body.includes('/wp-includes/'), `${path}: WordPress replaced the portfolio`);
    assert.ok(!body.includes('<?php'), `${path}: PHP source was not executed`);
  }
}

for (let attempt = 1; attempt <= 6; attempt++) {
  try {
    await Promise.all(checks.map(check => verify(...check)));
    console.log(`Portfolio verified: ${checks.length} URLs at ${origin}`);
    break;
  } catch (error) {
    if (attempt === 6) throw error;
    console.warn(`Verification attempt ${attempt} failed: ${error.message}`);
    await new Promise(resolve => setTimeout(resolve, 5000));
  }
}
