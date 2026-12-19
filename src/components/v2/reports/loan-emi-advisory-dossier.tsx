"use client";

import { formatPercent } from "@nivra/ui";
import {
  DUMMY_REPORT_CONTACT,
  type ExecutiveContact,
} from "@/components/reports/executive-dossier";
import { type LoanEmiReportData } from "@/components/reports/loan-emi-dossier";
import {
  rs,
  WORD,
  WordInputs,
  WordKvTable,
  WordLineChart,
  WordKeepTogether,
  WordNote,
  WordReportSheet,
  WordSectionTitle,
  WordTable,
} from "@/components/v2/reports/word-report-sheet";

export const V2_LOAN_EMI_REPORT_ID = "v2-loan-emi-report";

type Props = {
  id?: string;
  data: LoanEmiReportData;
};

function durationLabel(months: number) {
  if (months > 0 && months % 12 === 0) return `${months / 12} yrs`;
  return `${months} months`;
}

function buildYearlyRows(schedule: LoanEmiReportData["schedule"]) {
  const rows: Array<{
    year: number;
    principal: number;
    interest: number;
    balance: number;
    interestToDate: number;
  }> = [];
  if (schedule.length === 0) return rows;

  let year = 1;
  let principal = 0;
  let interest = 0;
  let interestToDate = 0;
  for (let i = 0; i < schedule.length; i++) {
    const row = schedule[i]!;
    principal += row.principal;
    interest += row.interest;
    interestToDate += row.interest;
    const isYearEnd = row.month % 12 === 0 || i === schedule.length - 1;
    if (isYearEnd) {
      rows.push({
        year,
        principal,
        interest,
        balance: row.balance,
        interestToDate,
      });
      year += 1;
      principal = 0;
      interest = 0;
    }
  }
  return rows;
}

/**
 * V2-only Loan EMI PDF dossier. Classic loans page keeps LoanEmiDossier.
 */
export function V2LoanEmiAdvisoryDossier({
  id = V2_LOAN_EMI_REPORT_ID,
  data,
}: Props) {
  const client = data.clientName || "Client";
  const contact: ExecutiveContact = {
    email: data.email || DUMMY_REPORT_CONTACT.email,
    phone: data.phone || DUMMY_REPORT_CONTACT.phone,
  };
  const yearlyRows = buildYearlyRows(data.schedule);
  const delayExtra = Math.max(
    0,
    data.delayedRecoverMonthlySip - data.recoverMonthlySip,
  );
  const first = data.schedule[0];

  return (
    <WordReportSheet
      id={id}
      title="Loan EMI Report"
      clientName={client}
      age={data.age}
      contact={contact}
      thankYou="Thank you for reviewing the customized Loan EMI report. We appreciate your trust in Nivra Fintech and remain committed to providing high-quality, goal-oriented financial solutions. Please contact us should you require any further assistance."
    >
      <WordSectionTitle color={WORD.purpleTitle}>
        Loan Analysis for {client}
      </WordSectionTitle>

      <WordInputs>
        <div>
          Loan Amount: <b>{rs(data.principal)}</b>
          {" "}
          &nbsp;&nbsp; Interest Rate: <b>{formatPercent(data.interestPct)}</b>
          {" "}
          &nbsp;&nbsp; Loan Term: <b>{data.years} yrs</b>
        </div>
      </WordInputs>

      <WordSectionTitle color={WORD.blue}>Current Loan Plan</WordSectionTitle>
      <WordKvTable
        leftFill={WORD.cyan}
        left={[
          { label: "Loan Amount", value: rs(data.totalPrincipal), bold: true },
          { label: "Interest Rate", value: formatPercent(data.interestPct), bold: true },
          { label: "Loan Term", value: `${data.years} yrs`, bold: true },
          { label: "Monthly EMI", value: rs(data.emi), bold: true },
        ]}
        right={[
          {
            label: "Total EMI Paid at end of term",
            value: rs(data.totalPaid),
            tone: "red",
            bold: true,
          },
          {
            label: "Total Interest Paid at end of term",
            value: rs(data.totalInterest),
            tone: "red",
            bold: true,
          },
          {
            label: "Number of monthly payments",
            value: String(data.schedule.length),
          },
        ]}
      />

      <WordNote>Net Cost of Loan: {rs(data.totalInterest)}</WordNote>
      <WordNote color={WORD.purple}>
        EMI is the fixed monthly payment. Interest is the extra cost of the loan.
      </WordNote>
      {first ? (
        <WordNote color={WORD.blue}>
          First EMI of {rs(data.emi)}: {rs(first.principal)} reduces the loan,{" "}
          {rs(first.interest)} is interest.
        </WordNote>
      ) : null}

      <WordSectionTitle color={WORD.blue}>
        Optional monthly investment to cover interest
      </WordSectionTitle>
      <WordKvTable
        leftFill={WORD.mint}
        left={[
          {
            label: "Monthly SIP Amount",
            value: rs(data.recoverMonthlySip),
            bold: true,
          },
          {
            label: "Expected Rate of Return",
            value: formatPercent(data.recoverReturnPct),
            bold: true,
          },
          { label: "How long it runs", value: durationLabel(data.recoverMonths) },
        ]}
        right={[
          {
            label: "Total SIP Amount Paid",
            value: rs(data.recoverInvested),
            tone: "red",
            bold: true,
          },
          {
            label:
              data.delayMonths > 0
                ? `SIP if started after ${data.delayMonths} months`
                : "SIP if started later",
            value: rs(data.delayedRecoverMonthlySip),
            tone: "red",
            bold: true,
          },
          {
            label: "Total put in if delayed",
            value: rs(data.delayedRecoverInvested),
          },
        ]}
      />
      <WordNote color={WORD.purple}>
        This SIP is optional. It does not reduce the monthly loan payment.
      </WordNote>
      {delayExtra > 0 ? (
        <WordNote>
          Waiting {data.delayMonths} months raises the optional SIP by {rs(delayExtra)} a
          month.
        </WordNote>
      ) : null}

      <WordKeepTogether>
      <WordSectionTitle color={WORD.blue}>Principal and Interest by Year</WordSectionTitle>
      <WordTable
        columns={[
          { key: "year", header: "Year" },
          { key: "principal", header: "Loan reduced", align: "right" },
          { key: "interest", header: "Interest paid", align: "right", headerColor: WORD.red },
          { key: "balance", header: "Still owed", align: "right" },
        ]}
        rows={yearlyRows.map((row) => ({
          year: row.year,
          principal: rs(row.principal),
          interest: rs(row.interest),
          balance: rs(row.balance),
          _tone: row.year === yearlyRows.length ? "green" : "ink",
          _bold: row.year === yearlyRows.length,
        }))}
      />
      </WordKeepTogether>

      <WordLineChart
        title="Loan Payment Performance"
        xLabel="Year"
        data={yearlyRows.map((row) => ({
          x: row.year,
          balance: row.balance,
          interest: row.interestToDate,
        }))}
        series={[
          { key: "balance", label: "Amount still owed", color: "#5B9BD5" },
          { key: "interest", label: "Interest paid so far", color: "#C0504D" },
        ]}
      />
    </WordReportSheet>
  );
}
