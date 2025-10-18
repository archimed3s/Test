import { performance } from "node:perf_hooks";
import React from "react";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function burnCpu(ms: number) {
  const deadline = performance.now() + ms;

  let a = 1664525 | 0;
  let b = 22695477 | 0;
  let acc = 0;

  while (performance.now() < deadline) {
    for (let i = 0; i < 100_000; i++) {
      a = (Math.imul(a, 1664525) + 1013904223) | 0;
      b = (Math.imul(b, 22695477) + 1) | 0;

      const r = Math.imul(a ^ (b >>> 1), 2654435761);
      acc += Math.sqrt((r & 0xffff) + ((r >>> 16) & 0xffff));
    }
  }

  return acc;
}

export default async function syncPage() {
  const checksum = burnCpu(5000);
  return (
    <main
      style={{ display: "grid", placeItems: "center", height: "100vh", gap: 8 }}
    >
      <h1>Rendered after ~5s of hard math</h1>
      <p>Checksum: {checksum.toFixed(3)}</p>
    </main>
  );
}
