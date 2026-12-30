"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

const Copyright = () => {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => null,
  );

  return (
    <div className="mx-auto max-w-6xl border-t border-emerald-500/20 py-6 text-xs text-emerald-100/70">
      © {year} Red RENUWAL
    </div>
  );
};

export default Copyright;