"use client";

import { formatPercent } from "@nivra/ui";
import {
  DUMMY_REPORT_CONTACT,
  type ExecutiveContact,
} from "@/components/reports/executive-dossier";
import { type MfVsFdReportData } from "@/components/reports/mf-vs-fd-dossier";
import {
  rs,
  WORD,
  WordBarChart,
  WordChartNote,
  WordConclusion,
  WordInputs,
  WordKeepTogether,
  WordNote,
  WordReportSheet,
  WordSectionTitle,
  WordTable,
} from "@/components/v2/reports/word-report-sheet";

export const V2_MF_VS_FD_REPORT_ID = "v2-mf-vs-fd-report";

type Props = {
  id?: string;
  data: MfVsFdReportData;
};

function periodLabel(days: number) {
  if (days === 7) return "7 days";
  if (days === 15) return "15 days";
  if (days === 30) return "30 days";
  if (days === 90) return "90 days";
  if (days === 180) return "180 days";
  if (days === 365) return "1 year";
  if (days > 0 && days % 365 === 0) return `${days / 365} years`;
  return `${days} days`;
}

/**
 * V2-only MF vs FD PDF dossier. Classic /mf-vs-fd keeps MfVsFdDossier.
 */
export function V2MfVsFdAdvisoryDossier({
  id = V2_MF_VS_FD_REPORT_ID,
  data,
}: Props) {
  const client = data.clientName || "Client";
  const contact: ExecutiveContact = {
    email: data.email || DUMMY_REPORT_CONTACT.email,
    phone: data.phone || DUMMY_REPORT_CONTACT.phone,
  };
  const mfAhead = data.mf.postTax > data.fd.postTax;
  const fdAhead = data.fd.postTax > data.mf.postTax;
  const tied = !mfAhead && !fdAhead;
  const gap = Math.abs(data.mf.postTax - data.fd.postTax);
  const period = periodLabel(data.days);

  return (
    <WordReportSheet
      id={id}
      title="MF vs FD Report"
      clientName={client}
      age={data.age}
      contact={contact}
    >
      <WordInputs>
        <div>
          Amount: <b>{rs(data.amount)}</b>
          {" "}
          &nbsp;&nbsp; Time kept invested: <b>{period}</b>
        </div>
        <div>
          Mutual Fund return: <b>{formatPercent(data.mfReturnPct)}</b>
          {" "}
          &nbsp;&nbsp; FD interest: <b>{formatPercent(data.fdReturnPct)}</b>
        </div>
        <div>
          Tax on Mutual Fund gain: <b>{formatPercent(data.mfTaxPct)}</b>
          {" "}
          &nbsp;&nbsp; Tax on FD interest: <b>{formatPercent(data.fdTaxPct)}</b>
        </div>
      </WordInputs>

      <WordSectionTitle color={WORD.blue}>Side by Side</WordSectionTitle>
      <WordTable
        columns={[
          { key: "label", header: "Item", align: "left" },
          { key: "mf", header: "Mutual Fund", align: "right" },
          { key: "fd", header: "Fixed Deposit", align: "right" },
        ]}
        rows={[
          {
            label: "Amount Invested",
            mf: rs(data.mf.invested),
            fd: rs(data.fd.invested),
          },
          {
            label: "Gain before Tax",
            mf: rs(data.mf.preTax),
            fd: rs(data.fd.preTax),
            _tone: "green",
            _bold: true,
          },
          {
            label: "Tax",
            mf: rs(data.mf.tax),
            fd: rs(data.fd.tax),
            _tone: "red",
          },
          {
            label: "Gain after Tax",
            mf: rs(data.mf.postTax),
            fd: rs(data.fd.postTax),
            _tone: "green",
            _bold: true,
          },
          {
            label: "Amount at the End",
            mf: rs(data.mf.net),
            fd: rs(data.fd.net),
            _bold: true,
          },
        ]}
      />

      <WordNote color={WORD.purple}>
        A Fixed Deposit has a set rate. A Mutual Fund value can rise or fall.
      </WordNote>

      <WordKeepTogether>
        <WordBarChart
          title={`Same ${rs(data.amount)} kept for ${period}`}
          categories={[
            {
              label: "Money put in",
              values: { mf: data.mf.invested, fd: data.fd.invested },
            },
            {
              label: "Gain",
              values: { mf: data.mf.gain, fd: data.fd.gain },
            },
            {
              label: "Tax",
              values: { mf: data.mf.tax, fd: data.fd.tax },
            },
            {
              label: "Gain after tax",
              values: { mf: data.mf.postTax, fd: data.fd.postTax },
            },
            {
              label: "Amount at end",
              values: { mf: data.mf.net, fd: data.fd.net },
            },
          ]}
          series={[
            { key: "mf", label: "Mutual Fund", color: WORD.sipBar },
            { key: "fd", label: "Fixed Deposit", color: WORD.stepBar },
          ]}
        />
        <WordChartNote>
          {tied ? (
            <>
              The <span style={{ color: WORD.green }}>Gain after tax</span> bars are the same
              height. The chart does not show a winner on money kept after tax.
            </>
          ) : mfAhead ? (
            <>
              The Mutual Fund <span style={{ color: WORD.green }}>Gain after tax</span> bar is
              taller than the Fixed Deposit bar.{" "}
              {data.mf.tax > data.fd.tax ? (
                <>
                  The Mutual Fund <span style={{ color: WORD.red }}>Tax</span> bar is higher,
                  but that does not change which side finishes ahead.
                </>
              ) : (
                <>
                  The Mutual Fund <span style={{ color: WORD.red }}>Tax</span> bar is also
                  lower, so both tax and gain after tax favour the Mutual Fund.
                </>
              )}
            </>
          ) : (
            <>
              The Fixed Deposit <span style={{ color: WORD.green }}>Gain after tax</span> bar
              is taller than the Mutual Fund bar. That is the bar to compare, because it is
              what remains after tax.
            </>
          )}
        </WordChartNote>
      </WordKeepTogether>

      <WordConclusion>
        {tied ? (
          <>
            Both paths leave the same{" "}
            <span style={{ color: WORD.green }}>gain of {rs(data.mf.postTax)}</span> after tax.
            Choose the Fixed Deposit if you need a set rate. Choose the Mutual Fund if you
            want more flexibility.
          </>
        ) : mfAhead ? (
          <>
            Choose the Mutual Fund for this period. You keep a{" "}
            <span style={{ color: WORD.green }}>gain of {rs(data.mf.postTax)}</span>, against{" "}
            <span style={{ color: WORD.green }}>{rs(data.fd.postTax)}</span> in the Fixed
            Deposit. Tax on the Mutual Fund is{" "}
            <span style={{ color: WORD.red }}>{rs(data.mf.tax)}</span>, and you still finish{" "}
            {rs(gap)} ahead.
          </>
        ) : (
          <>
            Choose the Fixed Deposit for this period. You keep a{" "}
            <span style={{ color: WORD.green }}>gain of {rs(data.fd.postTax)}</span>, against{" "}
            <span style={{ color: WORD.green }}>{rs(data.mf.postTax)}</span> in the Mutual
            Fund. Tax on the Fixed Deposit is{" "}
            <span style={{ color: WORD.red }}>{rs(data.fd.tax)}</span>, and you still finish{" "}
            {rs(gap)} ahead.
          </>
        )}
      </WordConclusion>
    </WordReportSheet>
  );
}
