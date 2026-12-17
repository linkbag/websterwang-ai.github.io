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
  assert.ok(landing.includes(`content="0;url=${target}"`));
  assert.ok(landing.includes(`href="${target}"`));
  assert.match(landing, /name="referrer" content="no-referrer"/);
  assert.doesNotMatch(landing, /<script|<iframe|<form|<input|\/api\/|localStorage/i);
});
