"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const currentYear = () => new Date().getFullYear();
const serverYear = () => null;

export function CurrentYear() {
  const year = useSyncExternalStore(subscribe, currentYear, serverYear);
  return <>{year}</>;
}
