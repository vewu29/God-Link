// The English++ Step by Step drills: short whole programs that grow from a
// first line to classes, templates (dtp), lambdas (dlm) and pointers.
// Each was built and run with the English++ Studio's builder (eppbuild);
// this checks their shape so an edit can't quietly break them.
"use strict";
const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");

function loadTrack() {
  const src = fs.readFileSync(path.join(__dirname, "..", "tracks", "englishpp.js"), "utf8");
  let T = null;
  new Function("cbRegisterTrack", src)((id, f) => { T = f(); });
  return T;
}
const T = loadTrack();
const ROOTS = new Set(T.chart.roots.map((r) => r.root).concat(["is"]));
const split3 = (l) => l.trim().match(/(?:"(?:[^"\\]|\\.)*"|\S)+/g) || [];
const STAGES = ["Basics", "Classes", "Templates", "Lambdas", "Pointers"];

test("the steps go from basics to classes, templates, lambdas and pointers, in that order", () => {
  assert.ok(Array.isArray(T.steps) && T.steps.length >= 12);
  let at = 0;
  for (const s of T.steps) {
    const k = STAGES.indexOf(s.stage);
    assert.ok(k >= at, `${s.id}: stage ${s.stage} out of order`);
    at = k;
  }
  for (const st of STAGES) assert.ok(T.steps.some((s) => s.stage === st), `no ${st} step`);
});

test("every step has a goal, a program, what you see, a mistake with its fix, and a try-it with an answer", () => {
  const ids = new Set();
  for (const s of T.steps) {
    assert.ok(!ids.has(s.id), `duplicate ${s.id}`); ids.add(s.id);
    for (const k of ["title", "goal", "code", "see", "tip", "slip", "fix", "ask", "answer"]) assert.ok(String(s[k] || "").trim(), `${s.id}: no ${k}`);
    assert.ok(s.says || s.why, `${s.id}: the mistake has no reason`);
    if (s.says) assert.match(s.says, /^Line \d+: /);
  }
});

test("every program line is three words with a root or the call shape, and the line to type is real", () => {
  for (const s of T.steps) {
    const lines = s.code.split("\n");
    assert.ok(s.line >= 1 && s.line <= lines.length && lines[s.line - 1].trim(), `${s.id}: line ${s.line}`);
    for (const l of lines) {
      if (!l.trim()) continue;
      const w = split3(l);
      assert.strictEqual(w.length, 3, `${s.id}: "${l}" is not three words`);
      assert.ok(ROOTS.has(w[1]) || /^[A-Za-z_]\w*$/.test(w[1]), `${s.id}: "${l}" middle word`);
      assert.ok(!/[{}();,\[\]]/.test(l.replace(/"(?:[^"\\]|\\.)*"/g, "")), `${s.id}: a control mark in "${l}"`);
      assert.ok(/^( {2})*\S/.test(l), `${s.id}: "${l}" is not moved in by twos`);
    }
  }
});
