"use client";

import { type CSSProperties, type ReactNode } from "react";
import { formatCompactINR, formatINR } from "@nivra/ui";
import {
  DUMMY_REPORT_CONTACT,
  type ExecutiveContact,
} from "@/components/reports/executive-dossier";

/** Word-sample tokens from the Full Set reference reports. */
export const WORD = {
  blue: "#0070C0",
  title: "#0070C0",
  red: "#FF0000",
  darkRed: "#C00000",
  green: "#4EA72E",
  darkGreen: "#33701E",
  purple: "#7030A0",
  purpleTitle: "#77206D",
  ink: "#000000",
  border: "#BFBFBF",
  cyan: "#BDD7EE",
  mint: "#E2EFDA",
  gold: "#DDC655",
  chartBg: "#F2F2F2",
  chartPlot: "#FFFFFF",
  grid: "#D9D9D9",
  sipBar: "#9DC3E6",
  stepBar: "#C0504D",
} as const;

const SHEET_FONT: CSSProperties = {
  fontFamily: 'Calibri, "Segoe UI", Arial, Helvetica, sans-serif',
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
  thankYou: string;
  children: ReactNode;
};

export function WordReportSheet({
  id,
  title,
  clientName,
  age,
  contact = DUMMY_REPORT_CONTACT,
  thankYou,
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
        padding: "28px 48px 36px",
        ...SHEET_FONT,
      }}
    >
      <header data-pdf-keep-together="true" style={{ marginBottom: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <img
            src="/nivra-fintech-mark.png"
            alt="Nivra Fintech"
            width={52}
            height={52}
            style={{ display: "block", width: 52, height: 52, objectFit: "contain" }}
          />
          <div>
            <div
              style={{
                color: WORD.gold,
                fontWeight: 700,
                fontSize: 18,
                letterSpacing: 1.2,
                lineHeight: 1.05,
              }}
            >
              NIVRA
            </div>
            <div
              style={{
                color: WORD.gold,
                fontWeight: 700,
                fontSize: 13,
                letterSpacing: 1.4,
                lineHeight: 1.1,
              }}
            >
              FINTECH
            </div>
          </div>
        </div>
        <h1
          style={{
            margin: "8px 0 4px",
            color: WORD.title,
            fontSize: 32,
            fontWeight: 700,
            lineHeight: 1.1,
          }}
        >
          {title}
        </h1>
        <p
          style={{
            margin: "6px 0 10px",
            textAlign: "center",
            color: WORD.red,
            fontWeight: 700,
            fontSize: 13,
          }}
        >
          ** The information contained in this document is for Educational Purposes ONLY **
        </p>
        <p
          style={{
            margin: 0,
            textAlign: "center",
            color: WORD.purple,
            fontSize: 15,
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
            margin: "4px 0 0",
            textAlign: "center",
            fontSize: 13,
          }}
        >
          Email: <b>{email}</b>
          {" "}
          &nbsp;&nbsp; Phone: <b>{phone}</b>
        </p>
      </header>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>{children}</div>

      <footer data-pdf-keep-together="true" style={{ marginTop: 22 }}>
        <p
          style={{
            margin: 0,
            color: WORD.blue,
            fontSize: 12,
            textAlign: "justify",
            lineHeight: 1.45,
          }}
        >
          {thankYou}
        </p>
        <p style={{ margin: "10px 0 0", color: WORD.blue, fontSize: 12 }}>
          Nivra Fintech Team!
        </p>
        <p style={{ margin: "2px 0 0", color: WORD.blue, fontSize: 12, fontStyle: "italic" }}>
          The Financial Engineers
        </p>
        <p
          style={{
            margin: "12px 0 0",
            textAlign: "center",
            color: "#666666",
            fontSize: 11,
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
      style={{ textAlign: "center", fontSize: 14, lineHeight: 1.55 }}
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
        margin: "4px 0 8px",
        textAlign: "center",
        color,
        fontWeight: 700,
        fontSize: 16,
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
        fontWeight: 700,
        fontSize: 14,
      }}
    >
      {children}
    </p>
  );
}

type CellTone = "ink" | "blue" | "green" | "red" | "purple";

const TONE: Record<CellTone, string> = {
  ink: WORD.ink,
  blue: "#0000FF",
  green: WORD.green,
  red: WORD.red,
  purple: WORD.purple,
};

export type WordKvRow = {
  label: string;
  value: string;
  tone?: CellTone;
  bold?: boolean;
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
        fontSize: 13,
      }}
    >
      <tbody>
        <tr>
          <td
            style={{
              border: `1px solid ${WORD.border}`,
              padding: "8px 12px",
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
                padding: "8px 12px",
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
  return (
    <p style={{ margin: "0 0 4px", color, fontWeight: row.bold ? 700 : 400 }}>
      {row.label}: <b>{row.value}</b>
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
        fontSize: 12,
      }}
    >
      <thead>
        <tr>
          {columns.map((col) => (
            <th
              key={col.key}
              style={{
                border: `1px solid ${WORD.border}`,
                padding: "4px 8px",
                textAlign: col.align ?? "center",
                fontWeight: 700,
                color: col.headerColor ?? WORD.ink,
                background: "#FFFFFF",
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
                  padding: "3px 8px",
                  textAlign: col.align ?? "center",
                  color: TONE[row._tone ?? "ink"],
                  fontWeight: row._bold ? 700 : 400,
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
        fontSize: 11,
      }}
    >
      <thead>
        <tr>
          {Array.from({ length: cols }).flatMap((_, i) => [
            <th
              key={`y${i}`}
              style={{
                border: `1px solid ${WORD.border}`,
                padding: "3px 6px",
                fontWeight: 700,
              }}
            >
              Year
            </th>,
            <th
              key={`v${i}`}
              style={{
                border: `1px solid ${WORD.border}`,
                padding: "3px 6px",
                fontWeight: 700,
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
                  padding: "2px 6px",
                  textAlign: "center",
                }}
              >
                {cell ? cell.year : ""}
              </td>,
              <td
                key={`v${ri}-${ci}`}
                style={{
                  border: `1px solid ${WORD.border}`,
                  padding: "2px 6px",
                  textAlign: "right",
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
  const W = 720;
  const H = 340;
  const pad = { l: 62, r: 22, t: 42, b: 70 };
  const plotW = W - pad.l - pad.r;
  const plotH = H - pad.t - pad.b;
  const xs = data.map((d) => d.x ?? 0);
  const ys = data.flatMap((d) => series.map((s) => d[s.key] ?? 0));
  const minX = Math.min(...xs, 1);
  const maxX = Math.max(...xs, 1);
  const maxY = Math.max(...ys, 1);
  const yMax = niceMax(maxY);
  const yTicks = 5;
  const inset = 10;

  const xPos = (x: number) =>
    pad.l +
    inset +
    ((x - minX) / Math.max(maxX - minX, 1)) * (plotW - inset * 2);
  const yPos = (y: number) => pad.t + plotH - (y / yMax) * plotH;

  return (
    <div data-pdf-keep-together="true" style={{ display: "flex", justifyContent: "center" }}>
      <svg
        width={W}
        height={H}
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={title}
        style={{ background: WORD.chartBg, border: "1px solid #D0D0D0" }}
      >
        <text
          x={W / 2}
          y={24}
          textAnchor="middle"
          fill={WORD.blue}
          fontSize={16}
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
                fill="#666"
                fontSize={10}
                fontFamily="Calibri, Arial, sans-serif"
              >
                {formatCompactINR(value)}
              </text>
            </g>
          );
        })}
        {data.map((d, i) => {
          const x = xPos(d.x ?? i + 1);
          const show =
            data.length <= 16 || i === 0 || i === data.length - 1 || (d.x ?? 0) % 2 === 0;
          if (!show) return null;
          return (
            <text
              key={`x${i}`}
              x={x}
              y={pad.t + plotH + 16}
              textAnchor="middle"
              fill="#666"
              fontSize={10}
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
                strokeWidth={2.4}
                points={points}
              />
              {data.map((d, i) => (
                <circle
                  key={`${s.key}-${i}`}
                  cx={xPos(d.x ?? 0)}
                  cy={yPos(d[s.key] ?? 0)}
                  r={3}
                  fill={s.color}
                />
              ))}
            </g>
          );
        })}
        <text
          x={W / 2}
          y={pad.t + plotH + 32}
          textAnchor="middle"
          fill="#666"
          fontSize={11}
          fontFamily="Calibri, Arial, sans-serif"
        >
          {xLabel}
        </text>
        {series.map((s, i) => {
          const lx = pad.l + i * 180;
          return (
            <g key={`leg-${s.key}`}>
              <line
                x1={lx}
                x2={lx + 18}
                y1={H - 16}
                y2={H - 16}
                stroke={s.color}
                strokeWidth={2.4}
              />
              <circle cx={lx + 9} cy={H - 16} r={3} fill={s.color} />
              <text
                x={lx + 24}
                y={H - 12}
                fill="#333"
                fontSize={11}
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
  const W = 720;
  const H = 340;
  const pad = { l: 62, r: 18, t: 48, b: 70 };
  const plotW = W - pad.l - pad.r;
  const plotH = H - pad.t - pad.b;
  const maxY = Math.max(
    1,
    ...categories.flatMap((c) => series.map((s) => c.values[s.key] ?? 0)),
  );
  const yMax = niceMax(maxY);
  const yTicks = 5;
  const groupW = plotW / Math.max(categories.length, 1);
  const barW = Math.min(28, (groupW * 0.7) / Math.max(series.length, 1));

  const yPos = (y: number) => pad.t + plotH - (y / yMax) * plotH;

  return (
    <div data-pdf-keep-together="true" style={{ display: "flex", justifyContent: "center" }}>
      <svg
        width={W}
        height={H}
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={title}
        style={{ background: "#EAF3FB", border: "1px solid #8FB4D4" }}
      >
        <rect x={W / 2 - 150} y={10} width={300} height={24} fill="#5B9BD5" />
        <text
          x={W / 2}
          y={27}
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize={13}
          fontWeight={700}
          fontFamily="Calibri, Arial, sans-serif"
        >
          {title}
        </text>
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
                stroke="#C5D8EA"
              />
              <text
                x={pad.l - 8}
                y={y + 4}
                textAnchor="end"
                fill="#555"
                fontSize={10}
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
          return (
            <g key={cat.label}>
              {series.map((s, si) => {
                const value = cat.values[s.key] ?? 0;
                const h = (value / yMax) * plotH;
                const x = gx - (totalBars * barW + (totalBars - 1) * 6) / 2 + si * (barW + 6);
                const y = pad.t + plotH - h;
                return (
                  <g key={s.key}>
                    <rect x={x} y={y} width={barW} height={Math.max(h, 0)} fill={s.color} />
                    <text
                      x={x + barW / 2}
                      y={y - 4}
                      textAnchor="middle"
                      fill="#333"
                      fontSize={9}
                      fontFamily="Calibri, Arial, sans-serif"
                    >
                      {formatCompactINR(value)}
                    </text>
                  </g>
                );
              })}
              <text
                x={gx}
                y={pad.t + plotH + 18}
                textAnchor="middle"
                fill="#333"
                fontSize={10}
                fontFamily="Calibri, Arial, sans-serif"
              >
                {cat.label}
              </text>
            </g>
          );
        })}
        {series.map((s, i) => {
          const lx = pad.l + 180 + i * 160;
          return (
            <g key={`leg-${s.key}`}>
              <rect x={lx} y={H - 28} width={12} height={12} fill={s.color} />
              <text
                x={lx + 18}
                y={H - 18}
                fill="#333"
                fontSize={11}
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
