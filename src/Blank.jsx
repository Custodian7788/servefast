import React from "react";
import { INK, MAIN_BG } from "./theme.js";

// Nothing here yet, and that is the point. Replace this whole file with the
// idea you are trying.
export default function Blank() {
  return (
    <div
      className="h-screen w-full flex items-center justify-center"
      style={{ backgroundColor: MAIN_BG, color: INK }}
    >
      <p className="text-[11px] font-bold uppercase tracking-[0.18em] opacity-25">Servefast</p>
    </div>
  );
}
