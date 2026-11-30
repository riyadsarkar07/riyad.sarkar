import assert from "node:assert/strict";
import { test } from "node:test";
const base = process.env.PORTFOLIO_SMOKE_URL;
test("public routes render and protected routes require login", {skip: !base}, async () => {
  const origin = new URL(base);
  assert.ok(["localhost", "127.0.0.1"].includes(origin.hostname), "Smoke tests must target localhost");
  for (const [path, expected] of [
    ["/", "Explore selected work"], ["/work", "Work, documented with evidence."],
    ["/work/portfolio-support-portal", "Evidence"], ["/consultation", "recovery codes"],
    ["/blog", "Writing"], ["/blog/how-to-recover-a-hacked-facebook-account", "Official reference destinations"],
    ["/privacy", "Privacy Policy"], ["/terms", "Terms of Use"], ["/login", "login"],
  ]) {
    const response = await fetch(new URL(path, origin), {redirect:"manual"});
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.ok(html.toLowerCase().includes(expected.toLowerCase()), path + " missing expected content");
    if(path==="/") {
      assert.ok(html.includes("contact-message-safety"));
      assert.match(html, /<h1\b[^>]*>\s*<span>Riyad Sarkar<\/span>\s*<\/h1>/);
      assert.match(html, /<img\b[^>]*\balt="Professional portrait of Riyad Sarkar"/);
      assert.doesNotMatch(html, /\bportfolio-hero-(?:cinematic|atmosphere)\b/);
      assert.ok(!html.includes("500+ Recoveries"));
    }
  }
  for (const path of ["/dashboard","/admin","/appointments"]) {
    const response=await fetch(new URL(path,origin),{redirect:"manual"});
    assert.ok([307,308,302,303].includes(response.status),path);
    assert.ok(response.headers.get("location")?.includes("/login"),path+" must redirect to login");
  }
});
