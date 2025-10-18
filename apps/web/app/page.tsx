import { Worker } from "node:worker_threads";
import React from "react";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function runCpuWorker(ms: number) {
  return new Promise<number>((resolve, reject) => {
    const workerCode = `
      const { parentPort, workerData } = require('node:worker_threads');
      const { performance } = require('node:perf_hooks');

      function burn(ms) {
        const deadline = performance.now() + ms;
        let a = 1664525 | 0, b = 22695477 | 0, acc = 0;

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

      parentPort.postMessage(burn(workerData.ms));
    `;

    const worker = new Worker(workerCode, {
      eval: true,
      workerData: { ms },
    });

    worker.once("message", (sum: number) => resolve(sum));
    worker.once("error", reject);
    worker.once("exit", (code) => {
      if (code !== 0) reject(new Error(`Worker exited with code ${code}`));
    });
  });
}

export default async function Page() {
  const t0 = Date.now();
  const checksum = await runCpuWorker(5000);
  const elapsed = Date.now() - t0;

  return (
    <main
      style={{ display: "grid", placeItems: "center", height: "100vh", gap: 8 }}
    >
      <h1>SSR finished after worker compute</h1>
      <p>Checksum: {checksum.toFixed(3)}</p>
      <p>Elapsed: {Math.round(elapsed)} ms</p>
      <p>
        Other requests stayed responsive because the math ran in a Worker
        thread.
      </p>
    </main>
  );
}
