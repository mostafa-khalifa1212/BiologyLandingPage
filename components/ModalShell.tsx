"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";

type Props = { isOpen: boolean; onClose: () => void; titleId: string; children: ReactNode };

/** A sheet of paper that drops onto the page. Closes with Escape, the × button or a click outside. */
export default function ModalShell({ isOpen, onClose, titleId, children }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const cb = useRef(onClose);
  cb.current = onClose;
  useEffect(() => {
    if (!isOpen) return;
    const root = document.documentElement, was = document.activeElement as HTMLElement | null;
    const bar = window.innerWidth - root.clientWidth;
    root.style.overflow = "hidden";
    if (bar) root.style.paddingRight = `${bar}px`;
    box.current?.focus({ preventScroll: true });
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") return cb.current();
      if (e.key !== "Tab" || !box.current) return;
      const f = [...box.current.querySelectorAll<HTMLElement>("a[href],button:not(:disabled),input:not(:disabled)")];
      if (!f.length) return;
      const edge = e.shiftKey ? f[0] : f[f.length - 1];
      if (document.activeElement === edge || document.activeElement === box.current) { e.preventDefault(); (e.shiftKey ? f[f.length - 1] : f[0]).focus(); }
    };
    addEventListener("keydown", k);
    return () => { removeEventListener("keydown", k); root.style.overflow = ""; root.style.paddingRight = ""; was?.focus?.({ preventScroll: true }); };
  }, [isOpen]);
  if (!isOpen) return null;
  return createPortal(
    <div className="modal-bg" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={box} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby={titleId} className="modal paper">
        <button type="button" className="x" onClick={onClose} aria-label="Close">×</button>
        <div className="modal-b">{children}</div>
      </div>
    </div>,
    document.body
  );
}

/** Radio buttons or checkboxes that look like hand-drawn chips. */
export function Choices({ legend, type = "radio", name, options, isOn, onPick }: {
  legend: string; type?: "radio" | "checkbox"; name: string;
  options: readonly { value: string; label?: ReactNode }[]; isOn: (v: string) => boolean; onPick: (v: string) => void;
}) {
  return (
    <fieldset>
      <legend className="lbl">{legend}</legend>
      <div className="choices">
        {options.map((o) => (
          <label key={o.value} className="choice">
            <input type={type} name={name} value={o.value} checked={isOn(o.value)} onChange={() => onPick(o.value)} />
            <span>{o.label ?? o.value}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function Field({ id, name, label, type = "text", placeholder, autoComplete }: { id: string; name: string; label: string; type?: string; placeholder?: string; autoComplete?: string }) {
  return (
    <div>
      <label htmlFor={id} className="lbl">{label}</label>
      <input id={id} name={name} type={type} required placeholder={placeholder} autoComplete={autoComplete} className="field" />
    </div>
  );
}
