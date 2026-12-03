import React, { useEffect, useRef, useState } from "react";
import { MoreHorizontal } from "lucide-react";
import { FRAME, INK, LINE, ORANGE } from "../../theme.js";

// The quiet way out of the site. Nothing lives in here: each entry is a link
// to somewhere else, so the menu stays shut and out of the way until it is
// wanted. One entry for now.
const LINKS = [
  { label: "Running costs", href: "https://www.finestate.xyz/#admin/site-running-costs" },
];

export default function NavMenu() {
  const [open, setOpen] = useState(false);
  const box = useRef(null);

  // Anywhere else, or Escape, and it closes. A menu that needs a second press
  // on the same button to go away is a menu that gets left open.
  useEffect(() => {
    if (!open) return;

    function away(event) {
      if (!box.current?.contains(event.target)) setOpen(false);
    }
    function key(event) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", away);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("mousedown", away);
      document.removeEventListener("keydown", key);
    };
  }, [open]);

  return (
    <div ref={box} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center justify-center w-6 h-6 rounded transition-opacity"
        style={{
          color: open ? ORANGE : INK,
          opacity: open ? 1 : 0.4,
          border: `1px solid ${open ? ORANGE : "transparent"}`,
        }}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Menu"
      >
        <MoreHorizontal size={13} strokeWidth={2.25} />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-7 z-50 w-36 rounded-md overflow-hidden bg-white"
          style={{ border: `1px solid ${FRAME}`, boxShadow: "0 6px 18px rgba(43,43,43,0.10)" }}
        >
          {LINKS.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="block px-2.5 py-1.5 text-[11.5px] leading-[1.35] truncate transition-colors hover:bg-[#FFF8F2]"
              style={{ color: INK, borderTop: i ? `1px solid ${LINE}` : "none" }}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
