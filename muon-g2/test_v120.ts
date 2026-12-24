
const port = 18924;
const proc = Bun.spawn(["bun", "/workspace/ai-evolution-codex/bench/app-v120.tsx"], {
  env: { ...Bun.env, PORT: String(port) },
  stdout: "pipe",
  stderr: "pipe",
});

async function waitReady() {
  for (let i = 0; i < 40; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${port}/api/health`);
      if (r.ok) return;
    } catch {}
    await Bun.sleep(100);
  }
  throw new Error("Server did not start in time");
}

function assert(cond: boolean, msg: string) {
  if (!cond) throw new Error("ASSERTION FAILED: " + msg);
}

try {
  await waitReady();
  const health = await (await fetch(`http://127.0.0.1:${port}/api/health`)).json();
  assert(health.ok === true && health.version === "1.2.0", "health v1.2.0");

  const st = await (await fetch(`http://127.0.0.1:${port}/api/self-test`)).json();
  assert(st.passed === 28 && st.total === 28, `self-test expected 28/28, got ${st.passed}/${st.total}`);

  const mg = await (await fetch(`http://127.0.0.1:${port}/api/muon-g2/benchmark?trials=2000`)).json();
  assert(mg.schema === "universal-codex.muon-g2-benchmark.v1", "muon schema");
  assert(Math.abs(mg.qedPerturbativeCheck.residualVsWp25_1e11) < 0.1, "QED residual < 0.1");
  assert(mg.standardModelTensions.wp25VsExp.sigma < 1.0, "WP25 compatible");
  assert(mg.standardModelTensions.wp20VsExp.sigma > 5.0, "WP20 tension > 5 sigma");
  assert(mg.formulaAudits.length === 2, "2 formula audits");
  assert(typeof mg.claim_ceiling === "string" && mg.claim_ceiling.includes("does NOT prove"), "claim_ceiling present");

  const hypOk = await (await fetch(`http://127.0.0.1:${port}/api/muon-g2/test-hypothesis`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ label: "Test +261.5", deltaAmu_1e11: 261.5, baseModel: "wp20" }),
  })).json();
  assert(hypOk.vsWorldAverage.sigma === 0, "exact shift hits 0 sigma");

  const hypBad = await fetch(`http://127.0.0.1:${port}/api/muon-g2/test-hypothesis`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({}),
  });
  assert(hypBad.status === 400, "invalid hypothesis returns 400");

  // Regression checks on existing v1.1.0 routes
  const bench = await (await fetch(`http://127.0.0.1:${port}/api/codex-benchmark?dataset=planets&trials=500&includeData=false`)).json();
  assert(bench.schema === "universal-codex.benchmark.v1", "existing codex-benchmark intact");

  const homeHtml = await (await fetch(`http://127.0.0.1:${port}/`)).text();
  assert(homeHtml.includes("muonPanel") && homeHtml.includes("benchPanel") && homeHtml.includes("v1.2"), "home HTML has muonPanel, benchPanel, v1.2");
  // Check zero forbidden third-party branding
  for (const forbidden of ["puter", "tavus", "chatterbox", "hugging face", "huggingface"]) {
    assert(!homeHtml.toLowerCase().includes(forbidden), "forbidden branding found: " + forbidden);
  }

  console.log("ALL_LOCAL_TESTS_PASSED", {
    version: health.version,
    selfTests: `${st.passed}/${st.total}`,
    qedComputed: mg.qedPerturbativeCheck.computedTotal_1e11,
    wp20Sigma: mg.standardModelTensions.wp20VsExp.sigma,
    wp25Sigma: mg.standardModelTensions.wp25VsExp.sigma,
    nullP18: mg.nullBaseline.empiricalPValueWithin1_8Sigma,
  });
} finally {
  proc.kill();
}
