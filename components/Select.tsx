"use client";

import { useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { useClickOutside } from "@/lib/useClickOutside";

interface Option {
  value: string;
  label: string;
}

interface Props {
  value: string;
  onChange: (value: string) => void;
  options: Option[];
}

export default function Select({ value, onChange, options }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useClickOutside(ref, () => setOpen(false));

  const selected = options.find(o => o.value === value);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className="input-field flex items-center justify-between gap-2 text-left cursor-pointer"
      >
        <span>{selected?.label ?? ""}</span>
        <ChevronDown
          className="w-3.5 h-3.5 flex-shrink-0 transition-transform"
          style={{ color: "var(--ink-faint)", transform: open ? "rotate(180deg)" : "none" }}
        />
      </button>

      {open && (
        <div
          className="paper-card absolute left-0 right-0 z-30 mt-1.5 py-1 animate-fade-in overflow-hidden"
          style={{ borderRadius: 2 }}
        >
          {options.map(o => {
            const isSelected = o.value === value;
            return (
              <button
                key={o.value}
                type="button"
                onClick={() => { onChange(o.value); setOpen(false); }}
                className="type w-full flex items-center justify-between gap-2 px-3 py-2 text-[13px] text-left transition-colors cursor-pointer"
                style={{
                  color: isSelected ? "var(--ink)" : "var(--ink-soft)",
                  background: isSelected ? "var(--manila)" : "transparent",
                  fontWeight: isSelected ? 700 : 400,
                }}
                onMouseEnter={e => { if (!isSelected) e.currentTarget.style.background = "var(--paper-aged)"; }}
                onMouseLeave={e => { if (!isSelected) e.currentTarget.style.background = "transparent"; }}
              >
                {o.label}
                {isSelected && <Check className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "var(--stamp-red)" }} />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
