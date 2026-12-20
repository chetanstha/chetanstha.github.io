"use client";
import { useEffect, useState } from "react";

// Shows the visitor's current year. The static build bakes in `initial` (the
// build year); after load the browser swaps in its own year, so the footer
// never goes stale between deploys.
export default function CurrentYear({ initial }) {
  const [year, setYear] = useState(initial);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <span>{year}</span>;
}
