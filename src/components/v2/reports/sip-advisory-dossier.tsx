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
  WordInputs,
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

  return (
    <WordReportSheet
      id={id}
      title="SIP Calculator Report"
      clientName={client}
      age={data.age}
      contact={contact}
      thankYou="Thank you for reviewing the customized SIP Calculator report. We appreciate your trust in Nivra Fintech and remain committed to providing high-quality, goal-oriented financial solutions. Please contact us should you require any further assistance."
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
            bold: true,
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
          { label: "Amount at the End", value: rs(data.maturity) },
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

      <WordLineChart
        title="Investment Performance"
        xLabel="Year"
        data={data.schedule.map((row) => ({
          x: row.year,
          value: row.yearEnd,
          real: row.inflationAdjusted ?? row.yearEnd,
        }))}
        series={[
          { key: "value", label: "Investment Value", color: "#5B9BD5" },
          { key: "real", label: "Today's Rupees", color: "#70AD47" },
        ]}
      />

      <WordBarChart
        title={`Amount at the end: ${rs(data.maturity)}`}
        categories={[
          {
            label: "AMOUNT INVESTED",
            values: { sip: data.totalInvested },
          },
          {
            label: "GAIN",
            values: { sip: data.gain },
          },
          {
            label: "TAX",
            values: { sip: data.tax },
          },
          {
            label: "AFTER TAX",
            values: { sip: data.netAfterTax },
          },
        ]}
        series={[{ key: "sip", label: "SIP", color: WORD.sipBar }]}
      />
    </WordReportSheet>
  );
}
