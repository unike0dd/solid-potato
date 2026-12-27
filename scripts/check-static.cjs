const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { execFileSync } = require("node:child_process");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "..");

function walk(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    if ([".git", ".github", "_site", "node_modules", "scripts", "purge"].includes(entry.name)) return [];
    const file = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(file) : [file];
  });
}

let scripts = 0, pages = 0;
for (const file of walk(root)) {
  const name = path.relative(root, file);
  if (!/\.(?:html|js)$/.test(file)) continue;
  const source = fs.readFileSync(file, "utf8");
  if (file.endsWith(".js")) {
    execFileSync(process.execPath, ["--input-type=module", "--check"], { input: source, stdio: "pipe" });
    scripts++;
  } else {
    pages++;
    assert.match(source, /connect-src 'none'/, `${name}: service connections must be disabled`);
    assert.match(source, /form-action 'none'/, `${name}: native form submission must be disabled`);
    for (const match of source.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
      if (match[2].trim()) new vm.Script(match[2], { filename: name });
    }
    for (const match of source.matchAll(/<(?:script|link|img|a)\b[^>]*?\b(?:src|href)="([^"]+)"/gi)) {
      const url = match[1];
      if (!url || /^(?:#|data:|blob:)/.test(url) || url.includes("${")) continue;
      assert.ok(!/^(?:https?:)?\/\//.test(url), `${name}: unexpected external link: ${url}`);
      const relative = url.split(/[?#]/)[0];
      if (!relative) continue;
      const target = path.resolve(path.dirname(file), relative);
      assert.ok(target.startsWith(root + path.sep), `${name}: link leaves the static site: ${url}`);
      assert.ok(fs.existsSync(target), `${name}: missing asset or page: ${url}`);
    }
  }
  if (!name.startsWith("vendor" + path.sep)) {
    assert.doesNotMatch(source, /firebase|backend|duplicate-hrservices|forgot-password|resend-verification|staffAuthorization/i, `${name}: retired integration reference`);
    assert.doesNotMatch(source, /\b(?:fetch|WebSocket|XMLHttpRequest|EventSource)\s*\(|sendBeacon\s*\(/, `${name}: unexpected service call`);
  }
}
for (const key of ["freelance", "independentHR", "hrpro", "smb", "consumer"]) {
  assert.ok(fs.existsSync(path.join(root, "dashboards", key, "index.html")), `${key}: preview missing`);
}
const account = fs.readFileSync(path.join(root, "auth.html"), "utf8");
assert.doesNotMatch(account, /name="(?:email|password|name)"/, "Sample account fields must not be submitted");
assert.match(account, /id="email"[^>]*readonly/);
assert.match(account, /id="password"[^>]*readonly/);
console.log(`PASS: ${pages} static pages, ${scripts} scripts, local links, preview destinations, and no service integrations.`);
