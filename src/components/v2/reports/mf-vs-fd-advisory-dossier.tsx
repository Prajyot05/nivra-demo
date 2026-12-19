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
  WordInputs,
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
      thankYou="Thank you for reviewing the customized MF vs FD report. We appreciate your trust in Nivra Fintech and remain committed to providing high-quality, goal-oriented financial solutions. Please contact us should you require any further assistance."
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

      <WordNote color={tied ? WORD.purple : WORD.blue}>
        {tied
          ? `After tax, both keep the same gain, ${rs(data.mf.postTax)}.`
          : mfAhead
            ? `After tax, the Mutual Fund keeps ${rs(gap)} more.`
            : `After tax, the Fixed Deposit keeps ${rs(gap)} more.`}
      </WordNote>
      <WordNote color={WORD.purple}>
        Compare the gain left after tax. A Fixed Deposit has a set rate. A Mutual Fund value can rise or fall.
      </WordNote>

      <WordBarChart
        title={`Same amount for ${period}`}
        categories={[
          {
            label: "AMOUNT INVESTED",
            values: { mf: data.mf.invested, fd: data.fd.invested },
          },
          {
            label: "GAIN",
            values: { mf: data.mf.gain, fd: data.fd.gain },
          },
          {
            label: "TAX",
            values: { mf: data.mf.tax, fd: data.fd.tax },
          },
          {
            label: "AMOUNT AT END",
            values: { mf: data.mf.net, fd: data.fd.net },
          },
        ]}
        series={[
          { key: "mf", label: "Mutual Fund", color: WORD.sipBar },
          { key: "fd", label: "Fixed Deposit", color: WORD.stepBar },
        ]}
      />
    </WordReportSheet>
  );
}
