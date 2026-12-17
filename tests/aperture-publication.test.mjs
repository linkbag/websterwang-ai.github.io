import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const read = (file) => readFile(new URL("../docs/" + file, import.meta.url), "utf8");

test("both portfolio languages link to a fixed, private Aperture entry point", async () => {
  for (const prefix of ["", "zh/"]) {
    for (const page of ["index.html", "projects/aperture/index.html"]) {
      assert.match(await read(prefix + page), /href="\/aperture\/"/);
    }
  }
  const landing = await read("aperture/index.html");
  const target = "https://aperture-ci.capybarawong.chatgpt.site/";
  assert.ok(landing.includes(`href="${target}"`));
  assert.match(landing, /name="referrer" content="no-referrer"/);
  assert.match(landing, /form-action 'none'/);
  assert.doesNotMatch(landing, /<iframe|http-equiv="refresh"|\/api\/|[a-z0-9-]+\.[a-z0-9-]+\.ts\.net/i);
  const script = await read("aperture/launch.js");
  assert.doesNotMatch(script, /fetch\(|XMLHttpRequest|sendBeacon|location\.(hash|search)|[a-z0-9-]+\.[a-z0-9-]+\.ts\.net/i);
  assert.match(script, /if \(remember.checked\) localStorage.setItem/);
  const validation = script.slice(script.indexOf("function validated"), script.indexOf("\ntry {"));
  const valid = Function(validation + "\nreturn validated;")();
  assert.equal(valid("https://demo.example.ts.net"), "https://demo.example.ts.net/");
  for (const url of ["https://unknown.test", "http://demo.example.ts.net", "https://demo.example.ts.net?abc",
    "https://demo.example.ts.net/#invite", "https://demo.example.ts.net@example.test", "https://example.test@demo.example.ts.net",
    "https://demo.example.ts.net/a", "https://demo.example.ts.net:81", "https://demo.example.ts.net.other.example"]) {
    assert.equal(valid(url), "");
  }
});
