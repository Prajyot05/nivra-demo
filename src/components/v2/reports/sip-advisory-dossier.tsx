"use client";

import { formatPercent } from "@nivra/ui";
import {
  DUMMY_REPORT_CONTACT,
  type ExecutiveContact,
} from "@/components/reports/executive-dossier";
import {
  type SipCalculatorReportData,
} from "@/components/reports/sip-calculator-dossier";
import {
  rs,
  WORD,
  WordBarChart,
  WordChartNote,
  WordConclusion,
  WordInputs,
  WordKeepTogether,
  WordKvTable,
  WordLineChart,
  WordNote,
  WordReportSheet,
  WordSectionTitle,
  WordYearGrid,
} from "@/components/v2/reports/word-report-sheet";

export const V2_SIP_CALCULATOR_REPORT_ID = "v2-sip-calculator-report";

type Props = {
  id?: string;
  data: SipCalculatorReportData;
};

/**
 * V2-only SIP PDF dossier. Classic /growth continues to use SipCalculatorDossier.
 */
export function V2SipAdvisoryDossier({
  id = V2_SIP_CALCULATOR_REPORT_ID,
  data,
}: Props) {
  const client = data.clientName || "Client";
  const contact: ExecutiveContact = {
    email: data.email || DUMMY_REPORT_CONTACT.email,
    phone: data.phone || DUMMY_REPORT_CONTACT.phone,
  };
  const hasDelay =
    data.delayMonths > 0 && data.costOfDelay != null && data.delayedMaturity != null;
  const leavesAfterSip = data.investYears > data.sipYears;
  const lastYear = data.schedule[data.schedule.length - 1];
  const midYear = data.schedule[Math.floor((data.schedule.length - 1) / 2)];
  const gainTurn = data.schedule.find(
    (row) => row.yearEnd - row.investedToDate > row.investedToDate,
  );

  return (
    <WordReportSheet
      id={id}
      title="SIP Calculator Report"
      clientName={client}
      age={data.age}
      contact={contact}
    >
      <WordInputs>
        <div>
          Monthly SIP: <b>{rs(data.monthlyInvestment)}</b>
          {" "}
          &nbsp;&nbsp; SIP years: <b>{data.sipYears} yrs</b>
          {" "}
          &nbsp;&nbsp; Invested till: <b>{data.investYears} yrs</b>
        </div>
        <div>
          Expected return: <b>{formatPercent(data.returnPct)}</b>
          {" "}
          &nbsp;&nbsp; Inflation: <b>{formatPercent(data.inflationPct)}</b>
          {" "}
          &nbsp;&nbsp; Tax on gain: <b>{formatPercent(data.taxPct)}</b>
        </div>
      </WordInputs>

      <WordSectionTitle color={WORD.blue}>SIP Investment</WordSectionTitle>
      <WordKvTable
        left={[
          {
            label: "Monthly SIP Amount",
            value: rs(data.monthlyInvestment),
            tone: "blue",
            emphasis: true,
          },
          { label: "Total Money Invested", value: rs(data.totalInvested) },
          {
            label: "Investment Gain",
            value: rs(data.gain),
            tone: "green",
            bold: true,
          },
          { label: "Tax on Gain", value: rs(data.tax), tone: "red" },
        ]}
        right={[
          {
            label: "Amount at the End",
            value: rs(data.maturity),
            tone: "green",
            emphasis: true,
          },
          {
            label: "Amount after Tax",
            value: rs(data.netAfterTax),
            tone: "green",
            bold: true,
          },
          {
            label: "In Today's Rupees",
            value: rs(data.inflationAdjusted),
            tone: "purple",
            bold: true,
          },
          {
            label: "Age at the End",
            value: `${data.age + data.investYears} yrs`,
          },
        ]}
      />

      <WordNote color={WORD.purple}>
        Tax is taken only from the gain. Today's rupees show what the ending amount can buy now.
      </WordNote>

      {leavesAfterSip ? (
        <WordNote color={WORD.blue}>
          Monthly SIP runs for {data.sipYears} years. The money then stays invested until year{" "}
          {data.investYears}.
        </WordNote>
      ) : null}

      {hasDelay ? (
        <WordNote>
          Cost of waiting {data.delayMonths} months: {rs(data.costOfDelay!)}. Amount at the end
          falls to {rs(data.delayedMaturity!)}.
        </WordNote>
      ) : null}

      <WordSectionTitle>Investment Value by Year</WordSectionTitle>
      <WordYearGrid
        rows={data.schedule.map((row) => ({
          year: row.year,
          value: rs(row.yearEnd),
        }))}
      />

      <WordSectionTitle>Value in Today's Rupees by Year</WordSectionTitle>
      <WordYearGrid
        valueHeader="Today's Rupees"
        rows={data.schedule.map((row) => ({
          year: row.year,
          value: rs(row.inflationAdjusted ?? row.yearEnd),
        }))}
      />

      <WordKeepTogether>
        <WordLineChart
          title="How the money grows each year"
          xLabel="Year"
          data={data.schedule.map((row) => ({
            x: row.year,
            invested: row.investedToDate,
            value: row.yearEnd,
            real: row.inflationAdjusted ?? row.yearEnd,
          }))}
          series={[
            { key: "invested", label: "Money put in", color: "#7F7F7F" },
            { key: "value", label: "Investment value", color: WORD.blue },
            { key: "real", label: "Today's rupees", color: WORD.green },
          ]}
        />
        <WordChartNote>
          {gainTurn && lastYear && gainTurn.year < lastYear.year ? (
            <>
              In year {gainTurn.year}, the{" "}
              <span style={{ color: WORD.green }}>gain</span> becomes larger than the money you
              put in. After that year the blue line climbs faster, so the later years do most
              of the work.
            </>
          ) : midYear && lastYear ? (
            <>
              Halfway, in year {midYear.year}, the investment is {rs(midYear.yearEnd)}. By year{" "}
              {lastYear.year} it grows to {rs(lastYear.yearEnd)}. The second half of the line
              rises much faster than the first half.
            </>
          ) : (
            <>
              The blue line rises faster in the later years. That is when compounding starts
              to show on the chart.
            </>
          )}
        </WordChartNote>
      </WordKeepTogether>

      <WordKeepTogether>
        <WordBarChart
          title={`Where the ending amount comes from: ${rs(data.maturity)}`}
          categories={[
            {
              label: "Money put in",
              values: { sip: data.totalInvested },
            },
            {
              label: "Gain",
              values: { sip: data.gain },
            },
            {
              label: "Tax",
              values: { sip: data.tax },
            },
            {
              label: "After tax",
              values: { sip: data.netAfterTax },
            },
          ]}
          series={[{ key: "sip", label: "SIP", color: WORD.sipBar }]}
        />
        <WordChartNote>
          {data.gain > data.totalInvested ? (
            <>
              The <span style={{ color: WORD.green }}>Gain</span> bar is taller than the Money
              put in bar. The <span style={{ color: WORD.red }}>Tax</span> bar is much smaller,
              so tax takes only a small part of the growth.
            </>
          ) : (
            <>
              The Money put in bar is still taller than the{" "}
              <span style={{ color: WORD.green }}>Gain</span> bar. The{" "}
              <span style={{ color: WORD.red }}>Tax</span> bar is the smallest of the four.
            </>
          )}
        </WordChartNote>
      </WordKeepTogether>

      <WordConclusion>
        Keep the SIP of {rs(data.monthlyInvestment)} running for {data.investYears} years. You
        earn a <span style={{ color: WORD.green }}>gain of {rs(data.gain)}</span>, and{" "}
        <span style={{ color: WORD.red }}>tax takes {rs(data.tax)}</span>. After tax you keep{" "}
        <span style={{ color: WORD.green }}>{rs(data.netAfterTax)}</span>.
        {hasDelay
          ? ` Do not wait. A delay of ${data.delayMonths} months costs ${rs(data.costOfDelay!)}.`
          : " Starting now is better than waiting."}
      </WordConclusion>
    </WordReportSheet>
  );
}
