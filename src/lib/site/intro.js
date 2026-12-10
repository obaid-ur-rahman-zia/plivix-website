"use client";

import { useEffect, useState } from "react";

/**
 * "Has the intro loader finished?" shared between the loader and the page
 * transition, so the ASCII reveal starts after the loader lifts instead of
 * playing hidden underneath it.
 */
let done = false;
const subs = new Set();

export function markIntroDone() {
  if (done) return;
  done = true;
  subs.forEach((f) => f());
}

export function useIntroDone() {
  const [d, setD] = useState(done);
  useEffect(() => {
    if (done) return setD(true);
    const f = () => setD(true);
    subs.add(f);
    return () => subs.delete(f);
  }, []);
  return d;
}
