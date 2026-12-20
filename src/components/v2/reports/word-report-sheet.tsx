"use client";

import { type CSSProperties, type ReactNode } from "react";
import { formatCompactINR, formatINR } from "@nivra/ui";
import {
  DUMMY_REPORT_CONTACT,
  type ExecutiveContact,
} from "@/components/reports/executive-dossier";

/** Colors taken from the uploaded Word report samples. */
export const WORD = {
  blue: "#0070C0",
  title: "#0070C0",
  sipBlue: "#0000FF",
  red: "#FF0000",
  darkRed: "#C00000",
  green: "#4EA72E",
  darkGreen: "#33701E",
  purple: "#7030A0",
  purpleTitle: "#7030A0",
  ink: "#000000",
  muted: "#333333",
  border: "#BFBFBF",
  headerFill: "#F2F2F2",
  cyan: "#DEEBF7",
  mint: "#E2EFDA",
  gold: "#DDC655",
  chartBg: "#FFFFFF",
  chartPlot: "#FFFFFF",
  grid: "#D9D9D9",
  sipBar: "#5B9BD5",
  stepBar: "#C0504D",
} as const;

const SHEET_FONT: CSSProperties = {
  fontFamily:
    'Calibri, "Segoe UI", Inter, Arial, Helvetica, sans-serif',
};

export function rs(value: number): string {
  if (!Number.isFinite(value)) return "Rs. 0";
  return `Rs. ${formatINR(value)}`;
}

type WordReportSheetProps = {
  id: string;
  title: string;
  clientName: string;
  age?: number;
  contact?: ExecutiveContact;
  children: ReactNode;
};

const CHART_WIDTH = 760;

export function WordReportSheet({
  id,
  title,
  clientName,
  age,
  contact = DUMMY_REPORT_CONTACT,
  children,
}: WordReportSheetProps) {
  const email = contact.email?.trim() || DUMMY_REPORT_CONTACT.email;
  const phone = contact.phone?.trim() || DUMMY_REPORT_CONTACT.phone;
  const name = clientName.trim() || "Client";

  return (
    <div
      id={id}
      data-word-report="true"
      className="pointer-events-none fixed flex w-[900px] flex-col bg-white"
      style={{
        left: "-10000px",
        top: 0,
        zIndex: -1,
        isolation: "isolate",
        color: WORD.ink,
        padding: "36px 52px 40px",
        ...SHEET_FONT,
      }}
    >
      <header data-pdf-keep-together="true" style={{ marginBottom: 18 }}>
        <h1
          style={{
            margin: 0,
            color: WORD.title,
            fontSize: 32,
            fontWeight: 700,
            lineHeight: 1.15,
            letterSpacing: -0.3,
          }}
        >
          {title}
        </h1>
        <div
          style={{
            marginTop: 10,
            height: 3,
            background: WORD.title,
            width: 72,
          }}
        />
        <p
          style={{
            margin: "14px 0 0",
            textAlign: "center",
            color: WORD.red,
            fontWeight: 700,
            fontSize: 13,
            letterSpacing: 0.1,
          }}
        >
          ** The information contained in this document is for Educational Purposes ONLY **
        </p>
        <p
          style={{
            margin: "14px 0 0",
            textAlign: "center",
            color: WORD.purple,
            fontSize: 18,
          }}
        >
          Name: <b>{name}</b>
          {age != null ? (
            <>
              {" "}
              &nbsp;&nbsp; Age: <b>{age} yrs</b>
            </>
          ) : null}
        </p>
        <p
          style={{
            margin: "6px 0 0",
            textAlign: "center",
            fontSize: 15,
            color: WORD.ink,
          }}
        >
          Email: <b>{email}</b>
          {" "}
          &nbsp;&nbsp; Phone: <b>{phone}</b>
        </p>
      </header>

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>{children}</div>

      <footer data-pdf-keep-together="true" style={{ marginTop: 26 }}>
        <p
          style={{
            margin: 0,
            textAlign: "center",
            color: WORD.muted,
            fontSize: 12,
          }}
        >
          Powered by Nivra
        </p>
      </footer>
    </div>
  );
}

export function WordInputs({ children }: { children: ReactNode }) {
  return (
    <div
      data-pdf-keep-together="true"
      style={{
        textAlign: "center",
        fontSize: 16,
        lineHeight: 1.7,
        color: WORD.ink,
      }}
    >
      {children}
    </div>
  );
}

export function WordKeepTogether({ children }: { children: ReactNode }) {
  return <div data-pdf-keep-together="true">{children}</div>;
}

export function WordSectionTitle({
  children,
  color = WORD.purpleTitle,
}: {
  children: ReactNode;
  color?: string;
}) {
  return (
    <p
      style={{
        margin: "2px 0 10px",
        textAlign: "center",
        color,
        fontWeight: 700,
        fontSize: 18,
        letterSpacing: 0.1,
      }}
    >
      {children}
    </p>
  );
}

export function WordNote({
  children,
  color = WORD.red,
}: {
  children: ReactNode;
  color?: string;
}) {
  return (
    <p
      data-pdf-keep-together="true"
      style={{
        margin: 0,
        textAlign: "center",
        color,
        fontWeight: 600,
        fontSize: 15,
        lineHeight: 1.45,
      }}
    >
      {children}
    </p>
  );
}

type CellTone = "ink" | "blue" | "green" | "red" | "purple";

const TONE: Record<CellTone, string> = {
  ink: WORD.ink,
  blue: WORD.sipBlue,
  green: WORD.green,
  red: WORD.red,
  purple: WORD.purple,
};

export function WordChartNote({ children }: { children: ReactNode }) {
  return (
    <p
      data-pdf-keep-together="true"
      style={{
        width: CHART_WIDTH,
        margin: "8px auto 0",
        textAlign: "left",
        color: WORD.ink,
        fontSize: 16,
        fontWeight: 400,
        lineHeight: 1.5,
      }}
    >
      {children}
    </p>
  );
}

export function WordConclusion({ children }: { children: ReactNode }) {
  return (
    <div data-pdf-keep-together="true" style={{ marginTop: 4 }}>
      <p
        style={{
          margin: 0,
          textAlign: "center",
          color: WORD.purple,
          fontSize: 18,
          fontWeight: 800,
        }}
      >
        What this means for you
      </p>
      <p
        style={{
          margin: "10px 0 0",
          textAlign: "center",
          color: WORD.ink,
          fontSize: 18,
          fontWeight: 700,
          lineHeight: 1.5,
        }}
      >
        {children}
      </p>
    </div>
  );
}

export type WordKvRow = {
  label: string;
  value: string;
  tone?: CellTone;
  bold?: boolean;
  emphasis?: boolean;
};

export function WordKvTable({
  left,
  right,
  leftFill,
  rightFill,
}: {
  left: WordKvRow[];
  right?: WordKvRow[];
  leftFill?: string;
  rightFill?: string;
}) {
  return (
    <table
      data-pdf-keep-together="true"
      style={{
        width: "100%",
        borderCollapse: "collapse",
        fontSize: 15,
      }}
    >
      <tbody>
        <tr>
          <td
            style={{
              border: `1px solid ${WORD.border}`,
              padding: "12px 16px",
              verticalAlign: "top",
              background: leftFill,
              width: right ? "50%" : "100%",
            }}
          >
            {left.map((row) => (
              <KvLine key={row.label} row={row} />
            ))}
          </td>
          {right ? (
            <td
              style={{
                border: `1px solid ${WORD.border}`,
                padding: "12px 16px",
                verticalAlign: "top",
                background: rightFill,
                width: "50%",
              }}
            >
              {right.map((row) => (
                <KvLine key={row.label} row={row} />
              ))}
            </td>
          ) : null}
        </tr>
      </tbody>
    </table>
  );
}

function KvLine({ row }: { row: WordKvRow }) {
  const color = TONE[row.tone ?? "ink"];
  if (row.emphasis) {
    return (
      <p style={{ margin: "0 0 10px", lineHeight: 1.3 }}>
        <span style={{ display: "block", color: WORD.ink, fontSize: 14, fontWeight: 700 }}>
          {row.label}
        </span>
        <span style={{ display: "block", color, fontSize: 22, fontWeight: 800 }}>
          {row.value}
        </span>
      </p>
    );
  }
  return (
    <p style={{ margin: "0 0 6px", color, fontWeight: row.bold ? 700 : 400, lineHeight: 1.4 }}>
      {row.label}: <b style={{ fontSize: 17 }}>{row.value}</b>
    </p>
  );
}

export type WordTableColumn = {
  key: string;
  header: string;
  align?: "left" | "center" | "right";
  headerColor?: string;
};

export function WordTable({
  columns,
  rows,
}: {
  columns: WordTableColumn[];
  rows: Array<Record<string, ReactNode> & { _tone?: CellTone; _bold?: boolean }>;
}) {
  return (
    <table
      data-pdf-keep-together="true"
      style={{
        width: "100%",
        borderCollapse: "collapse",
        fontSize: 14,
      }}
    >
      <thead>
        <tr>
          {columns.map((col) => (
            <th
              key={col.key}
              style={{
                border: `1px solid ${WORD.border}`,
                padding: "7px 10px",
                textAlign: col.align ?? "center",
                fontWeight: 700,
                color: col.headerColor ?? WORD.ink,
                background: WORD.headerFill,
              }}
            >
              {col.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i}>
            {columns.map((col) => (
              <td
                key={col.key}
                style={{
                  border: `1px solid ${WORD.border}`,
                  padding: "5px 10px",
                  textAlign: col.align ?? "center",
                  color: TONE[row._tone ?? "ink"],
                  fontSize: col.align === "left" ? 14 : 17,
                  fontWeight: row._bold ? 700 : 400,
                  background: i % 2 === 1 ? "#FBFCFD" : "#FFFFFF",
                }}
              >
                {row[col.key]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function WordYearGrid({
  rows,
  valueHeader = "Investment Value",
}: {
  rows: Array<{ year: number; value: string }>;
  valueHeader?: string;
}) {
  const cols = 3;
  const perCol = Math.max(1, Math.ceil(rows.length / cols));
  const body: Array<Array<{ year: number; value: string } | null>> = [];
  for (let r = 0; r < perCol; r++) {
    const line: Array<{ year: number; value: string } | null> = [];
    for (let c = 0; c < cols; c++) {
      line.push(rows[c * perCol + r] ?? null);
    }
    body.push(line);
  }

  return (
    <table
      data-pdf-keep-together="true"
      style={{
        width: "100%",
        borderCollapse: "collapse",
        fontSize: 13,
      }}
    >
      <thead>
        <tr>
          {Array.from({ length: cols }).flatMap((_, i) => [
            <th
              key={`y${i}`}
              style={{
                border: `1px solid ${WORD.border}`,
                padding: "6px 8px",
                fontWeight: 700,
                background: WORD.headerFill,
              }}
            >
              Year
            </th>,
            <th
              key={`v${i}`}
              style={{
                border: `1px solid ${WORD.border}`,
                padding: "6px 8px",
                fontWeight: 700,
                background: WORD.headerFill,
              }}
            >
              {valueHeader}
            </th>,
          ])}
        </tr>
      </thead>
      <tbody>
        {body.map((line, ri) => (
          <tr key={ri}>
            {line.flatMap((cell, ci) => [
              <td
                key={`y${ri}-${ci}`}
                style={{
                  border: `1px solid ${WORD.border}`,
                  padding: "3px 8px",
                  textAlign: "center",
                  fontSize: 16,
                  background: ri % 2 === 1 ? "#FBFCFD" : "#FFFFFF",
                }}
              >
                {cell ? cell.year : ""}
              </td>,
              <td
                key={`v${ri}-${ci}`}
                style={{
                  border: `1px solid ${WORD.border}`,
                  padding: "3px 8px",
                  textAlign: "right",
                  fontSize: 16,
                  background: ri % 2 === 1 ? "#FBFCFD" : "#FFFFFF",
                }}
              >
                {cell ? cell.value : ""}
              </td>,
            ])}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

type LineSeries = {
  key: string;
  label: string;
  color: string;
};

function endLabels(
  data: Array<Record<string, number>>,
  series: LineSeries[],
  yPos: (y: number) => number,
): Array<{ key: string; x: number; y: number; value: number; color: string }> {
  const last = data[data.length - 1];
  if (!last) return [];
  const placed = series
    .map((s) => ({
      key: s.key,
      x: last.x ?? 0,
      value: last[s.key] ?? 0,
      color: s.color,
      pointY: yPos(last[s.key] ?? 0),
    }))
    .sort((a, b) => a.pointY - b.pointY);
  const used: number[] = [];
  return placed.map((label) => {
    let y = label.pointY - 12;
    if (used.some((prev) => Math.abs(prev - y) < 16)) {
      y = label.pointY + 16;
    }
    used.push(y);
    return {
      key: label.key,
      x: label.x,
      value: label.value,
      color: label.color,
      y,
    };
  });
}

function keyPointIndexes(length: number): number[] {
  if (length <= 0) return [];
  if (length === 1) return [0];
  const mid = Math.floor((length - 1) / 2);
  return Array.from(new Set([0, mid, length - 1]));
}

export function WordLineChart({
  title,
  data,
  series,
  xLabel = "Year",
}: {
  title: string;
  data: Array<Record<string, number>>;
  series: LineSeries[];
  xLabel?: string;
}) {
  const W = 760;
  const H = 368;
  const pad = { l: 68, r: 28, t: 48, b: 72 };
  const plotW = W - pad.l - pad.r;
  const plotH = H - pad.t - pad.b;
  const xs = data.map((d) => d.x ?? 0);
  const ys = data.flatMap((d) => series.map((s) => d[s.key] ?? 0));
  const minX = Math.min(...xs, 1);
  const maxX = Math.max(...xs, 1);
  const maxY = Math.max(...ys, 1);
  const yMax = niceMax(maxY);
  const yTicks = 6;
  const inset = 12;

  const xPos = (x: number) =>
    pad.l +
    inset +
    ((x - minX) / Math.max(maxX - minX, 1)) * (plotW - inset * 2);
  const yPos = (y: number) => pad.t + plotH - (y / yMax) * plotH;

  const first = series[0];
  const areaPoints =
    first && data.length > 0
      ? [
          `${xPos(data[0]?.x ?? 0)},${yPos(0)}`,
          ...data.map((d) => `${xPos(d.x ?? 0)},${yPos(d[first.key] ?? 0)}`),
          `${xPos(data[data.length - 1]?.x ?? 0)},${yPos(0)}`,
        ].join(" ")
      : "";

  return (
    <div data-pdf-keep-together="true" style={{ display: "flex", justifyContent: "center" }}>
      <svg
        width={W}
        height={H}
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={title}
        style={{ background: WORD.chartBg, border: `1px solid ${WORD.border}` }}
      >
        <text
          x={W / 2}
          y={26}
          textAnchor="middle"
          fill={WORD.blue}
          fontSize={17}
          fontWeight={700}
          fontFamily="Calibri, Arial, sans-serif"
        >
          {title}
        </text>
        <rect
          x={pad.l}
          y={pad.t}
          width={plotW}
          height={plotH}
          fill={WORD.chartPlot}
        />
        {Array.from({ length: yTicks + 1 }).map((_, i) => {
          const value = (yMax / yTicks) * i;
          const y = yPos(value);
          return (
            <g key={i}>
              <line
                x1={pad.l}
                x2={pad.l + plotW}
                y1={y}
                y2={y}
                stroke={WORD.grid}
              />
              <text
                x={pad.l - 8}
                y={y + 4}
                textAnchor="end"
                fill={WORD.muted}
                fontSize={12}
                fontFamily="Calibri, Arial, sans-serif"
              >
                {formatCompactINR(value)}
              </text>
            </g>
          );
        })}
        {data.map((d, i) => {
          const x = xPos(d.x ?? i + 1);
          return (
            <line
              key={`vx${i}`}
              x1={x}
              x2={x}
              y1={pad.t}
              y2={pad.t + plotH}
              stroke={WORD.grid}
              strokeOpacity={0.7}
            />
          );
        })}
        {areaPoints ? (
          <polygon points={areaPoints} fill={first?.color ?? WORD.blue} opacity={0.1} />
        ) : null}
        {data.map((d, i) => {
          const x = xPos(d.x ?? i + 1);
          const show =
            data.length <= 20 || i === 0 || i === data.length - 1 || (d.x ?? 0) % 2 === 0;
          if (!show) return null;
          return (
            <text
              key={`x${i}`}
              x={x}
              y={pad.t + plotH + 16}
              textAnchor="middle"
              fill={WORD.muted}
              fontSize={12}
              fontFamily="Calibri, Arial, sans-serif"
            >
              {d.x ?? i + 1}
            </text>
          );
        })}
        {series.map((s) => {
          const points = data
            .map((d) => `${xPos(d.x ?? 0)},${yPos(d[s.key] ?? 0)}`)
            .join(" ");
          return (
            <g key={s.key}>
              <polyline
                fill="none"
                stroke={s.color}
                strokeWidth={2.6}
                points={points}
              />
              {data.map((d, i) => (
                <circle
                  key={`${s.key}-${i}`}
                  cx={xPos(d.x ?? 0)}
                  cy={yPos(d[s.key] ?? 0)}
                  r={i === data.length - 1 ? 4.2 : 2.6}
                  fill={s.color}
                />
              ))}
            </g>
          );
        })}
        {endLabels(data, series, yPos).map((label) => (
          <text
            key={`end-${label.key}`}
            x={xPos(label.x) - 12}
            y={label.y}
            textAnchor="end"
            fill={label.color}
            fontSize={12}
            fontWeight={700}
            fontFamily="Calibri, Arial, sans-serif"
          >
            {formatCompactINR(label.value)}
          </text>
        ))}
        <text
          x={W / 2}
          y={pad.t + plotH + 32}
          textAnchor="middle"
          fill={WORD.muted}
          fontSize={12}
          fontFamily="Calibri, Arial, sans-serif"
        >
          {xLabel}
        </text>
        {series.map((s, i) => {
          const slot = Math.min(200, (W - pad.l - 20) / Math.max(series.length, 1));
          const lx = pad.l + i * slot;
          return (
            <g key={`leg-${s.key}`}>
              <line
                x1={lx}
                x2={lx + 18}
                y1={H - 16}
                y2={H - 16}
                stroke={s.color}
                strokeWidth={2.6}
              />
              <circle cx={lx + 9} cy={H - 16} r={3} fill={s.color} />
              <text
                x={lx + 24}
                y={H - 12}
                fill={WORD.ink}
                fontSize={13}
                fontFamily="Calibri, Arial, sans-serif"
              >
                {s.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

type BarSeries = {
  key: string;
  label: string;
  color: string;
};

export function WordBarChart({
  title,
  categories,
  series,
}: {
  title: string;
  categories: Array<{ label: string; values: Record<string, number> }>;
  series: BarSeries[];
}) {
  const W = 760;
  const H = 360;
  const pad = { l: 68, r: 20, t: 52, b: 72 };
  const plotW = W - pad.l - pad.r;
  const plotH = H - pad.t - pad.b;
  const maxY = Math.max(
    1,
    ...categories.flatMap((c) => series.map((s) => c.values[s.key] ?? 0)),
  );
  const yMax = niceMax(maxY);
  const yTicks = 6;
  const groupW = plotW / Math.max(categories.length, 1);
  const gap = categories.length > 8 ? 3 : 8;
  const barW = Math.min(
    categories.length > 8 ? 14 : 36,
    (groupW * 0.7) / Math.max(series.length, 1),
  );
  const dense = categories.length > 8;
  const denseMarks = new Set(keyPointIndexes(categories.length));

  const yPos = (y: number) => pad.t + plotH - (y / yMax) * plotH;

  return (
    <div data-pdf-keep-together="true" style={{ display: "flex", justifyContent: "center" }}>
      <svg
        width={W}
        height={H}
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={title}
        style={{ background: WORD.chartBg, border: `1px solid ${WORD.border}` }}
      >
        <text
          x={W / 2}
          y={28}
          textAnchor="middle"
          fill={WORD.blue}
          fontSize={17}
          fontWeight={700}
          fontFamily="Calibri, Arial, sans-serif"
        >
          {title}
        </text>
        <rect
          x={pad.l}
          y={pad.t}
          width={plotW}
          height={plotH}
          fill={WORD.chartPlot}
        />
        {Array.from({ length: yTicks + 1 }).map((_, i) => {
          const value = (yMax / yTicks) * i;
          const y = yPos(value);
          return (
            <g key={i}>
              <line
                x1={pad.l}
                x2={pad.l + plotW}
                y1={y}
                y2={y}
                stroke={WORD.grid}
              />
              <text
                x={pad.l - 8}
                y={y + 4}
                textAnchor="end"
                fill={WORD.muted}
                fontSize={12}
                fontFamily="Calibri, Arial, sans-serif"
              >
                {formatCompactINR(value)}
              </text>
            </g>
          );
        })}
        {categories.map((cat, ci) => {
          const gx = pad.l + ci * groupW + groupW / 2;
          const totalBars = series.length;
          const showValue = !dense || denseMarks.has(ci);
          return (
            <g key={cat.label}>
              {series.map((s, si) => {
                const value = cat.values[s.key] ?? 0;
                const h = (value / yMax) * plotH;
                const x =
                  gx - (totalBars * barW + (totalBars - 1) * gap) / 2 + si * (barW + gap);
                const y = pad.t + plotH - h;
                return (
                  <g key={s.key}>
                    <rect x={x} y={y} width={barW} height={Math.max(h, 0)} fill={s.color} />
                    {showValue ? (
                      <text
                        x={x + barW / 2}
                        y={Math.max(pad.t + 10, y - 6)}
                        textAnchor="middle"
                        fill={WORD.ink}
                        fontSize={dense ? 9 : 12}
                        fontWeight={700}
                        fontFamily="Calibri, Arial, sans-serif"
                      >
                        {formatCompactINR(value)}
                      </text>
                    ) : null}
                  </g>
                );
              })}
              <text
                x={gx}
                y={pad.t + plotH + 18}
                textAnchor="middle"
                fill={WORD.ink}
                fontSize={dense ? 10 : 13}
                fontFamily="Calibri, Arial, sans-serif"
              >
                {cat.label}
              </text>
            </g>
          );
        })}
        {series.map((s, i) => {
          const slot = 180;
          const start = pad.l + Math.max(0, (plotW - series.length * slot) / 2);
          const lx = start + i * slot;
          return (
            <g key={`leg-${s.key}`}>
              <rect x={lx} y={H - 26} width={12} height={12} fill={s.color} />
              <text
                x={lx + 18}
                y={H - 16}
                fill={WORD.ink}
                fontSize={13}
                fontFamily="Calibri, Arial, sans-serif"
              >
                {s.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function niceMax(value: number): number {
  if (value <= 0) return 1;
  const exp = Math.floor(Math.log10(value));
  const base = 10 ** exp;
  const n = value / base;
  const nice = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
  return nice * base;
}
