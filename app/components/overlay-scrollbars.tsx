"use client";

import { useEffect } from "react";
import { installOverlayScrollbars } from "@/app/lib/overlay-scrollbars";

export function OverlayScrollbars() {
  useEffect(installOverlayScrollbars, []);
  return null;
}
