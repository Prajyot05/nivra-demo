"use client";

import { useState, type ReactNode } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Sector, Tooltip } from "recharts";
import { formatINRCurrency, formatPercent } from "./format";
import { CARD, CARD_PAD, CARD_PAD_TIGHT, SECTION_TITLE } from "./tokens";

export type CompositionSlice = {
  name: string;
  value: number;
  color: string;
};

function ActiveSlice(props: {
  cx?: number;
  cy?: number;
  innerRadius?: number;
  outerRadius?: number;
  startAngle?: number;
  endAngle?: number;
  fill?: string;
}) {
  const { cx = 0, cy = 0, innerRadius = 0, outerRadius = 0, startAngle = 0, endAngle = 0, fill } =
    props;
  return (
    <Sector
      cx={cx}
      cy={cy}
      innerRadius={Math.max(0, innerRadius - 2)}
      outerRadius={outerRadius + 3}
      startAngle={startAngle}
      endAngle={endAngle}
      fill={fill}
      cornerRadius={4}
      stroke="var(--app-surface)"
      strokeWidth={2}
    />
  );
}

export function CompositionChart({
  title = "Mix",
  slices,
  centerLabel = "Total",
  centerValue,
  /** Override the formatted centre amount (e.g. compact ₹16.91 Cr). */
  centerValueDisplay,
  className,
  compact = false,
  showPercentages = false,
  size = "default",
  /** Thin ring stroke like Periodic / capital-paid gauge. Default on for all donuts. */
  thinRing = true,
  /** Tax / net corpus callouts below the donut (not pie slices). */
  footer,
  /**
   * Readable mix layout: short label in the hole, full INR beside the donut,
   * tighter frame. Use when long amounts cannot fit inside the ring.
   */
  readable = false,
}: {
  title?: string;
  slices: CompositionSlice[];
  centerLabel?: string;
  centerValue?: number;
  centerValueDisplay?: string;
  className?: string;
  /** Tighter vertical footprint — less empty space above/below the donut. */
  compact?: boolean;
  showPercentages?: boolean;
  /** Larger donut + legend (side panel aligned with growth chart). */
  size?: "default" | "lg";
  thinRing?: boolean;
  footer?: ReactNode;
  readable?: boolean;
}) {
  const [activeIndex, setActiveIndex] = useState<number | undefined>(undefined);
  const large = size === "lg";
  const data = slices.filter((s) => s.value > 0);
  const sliceSum = slices.reduce((sum, s) => sum + Math.max(0, s.value), 0);
  const total = centerValue ?? data.reduce((sum, s) => sum + s.value, 0);
  const label = centerValueDisplay ?? formatINRCurrency(total);
  const len = label.length;
  const corpusFont = compact
    ? len > 13
      ? "text-[9px] leading-none"
      : len > 10
        ? "text-[10px] leading-tight"
        : "text-xs leading-tight"
    : large
      ? len > 14
        ? "text-xs sm:text-sm"
        : len > 11
          ? "text-sm sm:text-base"
          : "text-base sm:text-lg"
      : len > 14
        ? "text-[10px] sm:text-xs"
        : len > 11
          ? "text-xs sm:text-sm"
          : len > 8
            ? "text-sm sm:text-base"
            : "text-base sm:text-lg";

  // Donut + legend sit side by side only when the card itself is wide enough.
  // Viewport breakpoints lie here: these cards are often in a narrow column.
  const shell = readable
    ? `@container flex h-full min-h-0 flex-col ${className ?? ""}`
    : large
      ? `@container flex h-full min-h-0 flex-1 flex-col ${CARD} ${CARD_PAD} ${className ?? ""}`
      : compact
        ? `@container flex h-full min-h-0 flex-col ${CARD} ${CARD_PAD_TIGHT} ${className ?? ""}`
        : `@container flex min-h-[260px] flex-1 flex-col ${CARD} ${CARD_PAD} ${className ?? ""}`;

  const donutBox = readable
    ? "relative aspect-square h-[148px] w-[148px] max-w-full shrink-0"
    : large
      ? "relative aspect-square h-[168px] w-[168px] max-w-full shrink-0 sm:h-[184px] sm:w-[184px]"
      : compact
        ? "relative aspect-square h-[168px] w-[168px] max-w-full"
        : "relative aspect-square h-[176px] w-[176px] max-w-full";

  // Compact: slightly smaller hole so long INR amounts keep clear of the ring.
  const innerRadius = thinRing
    ? large
      ? "74%"
      : compact
        ? "66%"
        : "72%"
    : large
      ? "58%"
      : "56%";
  const outerRadius = thinRing ? (large ? "90%" : "88%") : large ? "94%" : "92%";

  return (
    <div className={shell}>
      {title ? <div className={`mb-2 shrink-0 ${SECTION_TITLE}`}>{title}</div> : null}
      <div
        className={`flex min-h-0 w-full flex-1 flex-col items-center ${
          readable
            ? "gap-3 @sm:flex-row @sm:items-center @sm:gap-5"
            : compact
              ? "gap-3 @sm:flex-row @sm:items-center @sm:justify-between"
              : "gap-4 @sm:flex-row @sm:items-center @sm:gap-5"
        }`}
      >
        <div className="flex shrink-0 items-center justify-center overflow-visible">
          <div className={`${donutBox} overflow-visible`}>
            <ResponsiveContainer width="100%" height="100%" minWidth={100} minHeight={100}>
              <PieChart margin={{ top: 4, right: 4, bottom: 4, left: 4 }}>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={innerRadius}
                  outerRadius={outerRadius}
                  paddingAngle={2}
                  stroke="var(--app-surface)"
                  strokeWidth={2}
                  cornerRadius={thinRing ? 8 : 4}
                  isAnimationActive
                  animationDuration={500}
                  activeIndex={activeIndex}
                  activeShape={ActiveSlice}
                  onMouseEnter={(_, index) => setActiveIndex(index)}
                  onMouseLeave={() => setActiveIndex(undefined)}
                >
                  {data.map((d) => (
                    <Cell key={d.name} fill={d.color} />
                  ))}
                </Pie>
                <Tooltip
                  allowEscapeViewBox={{ x: true, y: true }}
                  wrapperStyle={{ zIndex: 40, outline: "none", pointerEvents: "none" }}
                  offset={12}
                  content={({ active, payload }) => {
                    if (!active || !payload?.length) return null;
                    const row = payload[0];
                    const value = Number(row.value ?? 0);
                    const pct = sliceSum > 0 ? (value / sliceSum) * 100 : 0;
                    return (
                      <div className="relative z-50 rounded-lg border border-[var(--app-border)] bg-[var(--app-surface)] px-3 py-2 text-xs shadow-lg">
                        <div className="font-semibold text-[var(--app-text)]">{String(row.name)}</div>
                        <div className="mt-1 tabular-nums font-semibold text-[var(--app-step-text)]">
                          {formatINRCurrency(value)}
                        </div>
                        <div className="mt-0.5 text-[var(--app-text-muted)]">
                          {formatPercent(pct, 1)} of mix
                        </div>
                      </div>
                    );
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div
              className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity ${
                activeIndex != null ? "opacity-0" : "opacity-100"
              }`}
            >
              {/* Keep the centre label inside the ring hole (innerRadius above). */}
              <div
                className={`flex flex-col items-center justify-center overflow-hidden text-center ${
                  readable ? "w-[62%]" : compact ? "w-[54%]" : thinRing ? "w-[68%]" : "w-[54%]"
                }`}
              >
                {readable ? (
                  <div className="text-[13px] font-medium uppercase tracking-[0.06em] text-[var(--app-text-muted)]">
                    {centerLabel}
                  </div>
                ) : (
                  <>
                    <div
                      className={`w-full font-bold tabular-nums text-[var(--app-text)] ${corpusFont} ${
                        compact ? "whitespace-nowrap" : ""
                      }`}
                      style={compact ? undefined : { wordBreak: "break-all" }}
                    >
                      {label}
                    </div>
                    <div
                      className={`mt-0.5 font-semibold uppercase tracking-wide text-[var(--app-text-subtle)] ${
                        compact
                          ? "text-[8px] leading-tight"
                          : large
                            ? "text-[9px] leading-tight sm:text-[10px]"
                            : "text-[8px] leading-tight sm:text-[9px]"
                      }`}
                    >
                      {centerLabel}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
        <div
          className={
            readable
              ? "min-w-0 w-full flex-1 space-y-2"
              : compact
                ? "min-w-0 shrink-0 space-y-2 @sm:pr-1"
                : "custom-scrollbar min-w-0 w-full flex-1 space-y-2.5 sm:max-h-none"
          }
        >
          {readable ? (
            <div className="mb-1">
              <p className="text-[12px] font-medium uppercase tracking-[0.04em] text-[var(--app-text-muted)]">
                {centerLabel}
              </p>
              <p className="mt-0.5 text-[22px] font-semibold tabular-nums leading-tight text-[var(--app-text)]">
                {label}
              </p>
            </div>
          ) : null}
          {slices.map((s) => {
            const pct = sliceSum > 0 ? (Math.max(0, s.value) / sliceSum) * 100 : 0;
            const pctLabel = pct >= 10 ? pct.toFixed(1) : pct.toFixed(2);
            return (
              <div
                key={s.name}
                className="grid grid-cols-[auto_auto] items-center gap-x-3 gap-y-0.5"
              >
                <div className="flex min-w-0 items-center gap-2 text-[var(--app-text-muted)]">
                  <span
                    className={`shrink-0 rounded-full ${large || readable ? "h-2.5 w-2.5" : "h-2 w-2"}`}
                    style={{ backgroundColor: s.color }}
                  />
                  <span
                    className={`min-w-0 font-medium leading-tight ${
                      readable
                        ? "text-[15px]"
                        : large
                          ? "text-xs sm:text-sm"
                          : "text-[11px] sm:text-xs"
                    }`}
                  >
                    {s.name}
                    {showPercentages && s.value > 0 ? (
                      <span className="ml-1.5 font-normal text-[var(--app-text-subtle)]">
                        {pctLabel}%
                      </span>
                    ) : null}
                  </span>
                </div>
                <div
                  className={`whitespace-nowrap text-right tabular-nums text-[var(--app-text)] ${
                    readable
                      ? "text-[16px] font-medium"
                      : large
                        ? "text-xs font-semibold sm:text-sm"
                        : "text-[11px] font-semibold sm:text-xs"
                  }`}
                >
                  {formatINRCurrency(s.value)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {footer ? (
        <div className="mt-3 shrink-0 border-t border-[var(--app-border)] pt-3">{footer}</div>
      ) : null}
    </div>
  );
}
