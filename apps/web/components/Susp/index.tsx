"use client";
import React from "react";

// import { performance } from "node:perf_hooks";

function burnCpu(ms: number) {
  const deadline = new Date().getDate() + ms;

  // 32-bit LCGs + mixing; keep state in registers
  let a = 1664525 | 0;
  let b = 22695477 | 0;
  let acc = 0;

  // Check time in outer loop; do large inner chunks to reduce timer overhead
  while (new Date().getDate() < deadline) {
    // ~1e5 iterations per chunk; adjust if you need hotter/cooler burn
    for (let i = 0; i < 100_000; i++) {
      // Two LCG steps
      a = (Math.imul(a, 1664525) + 1013904223) | 0;
      b = (Math.imul(b, 22695477) + 1) | 0;

      // Mix to stress integer & float pipelines
      const r = Math.imul(a ^ (b >>> 1), 2654435761);
      acc += Math.sqrt((r & 0xffff) + ((r >>> 16) & 0xffff));
    }
  }

  // Return something so the optimizer can't dead-code the loop
  return acc;
}

const Susp = () => {
  const checksum = burnCpu(5000); // ~5s of CPU-bound work

  return <div>test suspense Checksum: {checksum.toFixed(3)}</div>;
};

export default Susp;
