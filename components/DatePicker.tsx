"use client";

import { useRef, useState } from "react";
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import {
  addMonths, eachDayOfInterval, endOfMonth, endOfWeek, format,
  isSameDay, isSameMonth, isToday, parseISO, startOfMonth, startOfWeek, subMonths,
} from "date-fns";
import { useClickOutside } from "@/lib/useClickOutside";

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function DatePicker({ value, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const selected = value ? parseISO(value) : null;
  const [viewMonth, setViewMonth] = useState(() => selected ?? new Date());
  const ref = useRef<HTMLDivElement>(null);
  useClickOutside(ref, () => setOpen(false));

  const gridStart = startOfWeek(startOfMonth(viewMonth));
  const gridEnd = endOfWeek(endOfMonth(viewMonth));
  const days = eachDayOfInterval({ start: gridStart, end: gridEnd });

  function openPicker() {
    setViewMonth(selected ?? new Date());
    setOpen(o => !o);
  }

  function pick(day: Date) {
    onChange(format(day, "yyyy-MM-dd"));
    setOpen(false);
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={openPicker}
        className="input-field flex items-center justify-between gap-2 text-left cursor-pointer"
      >
        <span style={{ color: value ? "var(--ink)" : "var(--ink-faint)" }}>
          {value && selected ? format(selected, "MM/dd/yyyy") : "mm/dd/yyyy"}
        </span>
        <Calendar className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "var(--ink-faint)" }} />
      </button>

      {open && (
        <div
          className="paper-card absolute z-30 mt-1.5 p-3 animate-fade-in"
          style={{ borderRadius: 2, width: 264, left: "50%", transform: "translateX(-50%)" }}
        >
          <div className="flex items-center justify-between mb-2">
            <button type="button" onClick={() => setViewMonth(m => subMonths(m, 1))}
              className="p-1 transition-colors cursor-pointer" style={{ color: "var(--ink-soft)" }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--stamp-red)")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--ink-soft)")}>
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="type font-bold text-[13px]">{format(viewMonth, "MMMM yyyy")}</span>
            <button type="button" onClick={() => setViewMonth(m => addMonths(m, 1))}
              className="p-1 transition-colors cursor-pointer" style={{ color: "var(--ink-soft)" }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--stamp-red)")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--ink-soft)")}>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-7 mb-1">
            {WEEKDAYS.map(d => (
              <span key={d} className="type-label text-center" style={{ fontSize: 9 }}>{d}</span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-y-1">
            {days.map(day => {
              const inMonth = isSameMonth(day, viewMonth);
              const isSelectedDay = !!selected && isSameDay(day, selected);
              const today = isToday(day);
              return (
                <button
                  key={day.toISOString()}
                  type="button"
                  onClick={() => pick(day)}
                  className="type text-[12px] mx-auto flex items-center justify-center transition-colors cursor-pointer"
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 2,
                    color: isSelectedDay ? "#fff" : "var(--ink)",
                    background: isSelectedDay ? "var(--stamp-red)" : "transparent",
                    border: today && !isSelectedDay ? "1.5px solid var(--stamp-red)" : "1.5px solid transparent",
                    opacity: inMonth ? 1 : 0.4,
                  }}
                  onMouseEnter={e => { if (!isSelectedDay) e.currentTarget.style.background = "var(--manila)"; }}
                  onMouseLeave={e => { if (!isSelectedDay) e.currentTarget.style.background = "transparent"; }}
                >
                  {format(day, "d")}
                </button>
              );
            })}
          </div>

          <div className="card-rule flex items-center justify-between mt-3 pt-2">
            <button type="button" onClick={() => { onChange(""); setOpen(false); }}
              className="type-label cursor-pointer transition-colors" style={{ color: "var(--ink-faint)" }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--stamp-red)")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--ink-faint)")}>
              Clear
            </button>
            <button type="button" onClick={() => pick(new Date())}
              className="type-label cursor-pointer transition-colors" style={{ color: "var(--ink-blue)" }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--stamp-red)")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--ink-blue)")}>
              Today
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
