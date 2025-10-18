import Link from "next/link";
import React from "react";

export default async function HealthCheck() {
  return (
    <>
      200 ok
      <Link href="/">Go Home</Link>
    </>
  );
}
