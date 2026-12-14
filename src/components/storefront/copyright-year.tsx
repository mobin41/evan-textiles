"use client";

import { useSyncExternalStore } from "react";

function subscribe() {
  return () => {};
}

function getYear() {
  return String(new Date().getFullYear());
}

export function CopyrightYear() {
  const year = useSyncExternalStore(subscribe, getYear, () => "2026");
  return <>{year}</>;
}
