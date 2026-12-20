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
  WordBarChart,
  WordChartNote,
  WordConclusion,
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
  const firstYear = yearlyRows[0];
  const emiTurn = yearlyRows.find((row) => row.principal > row.interest);
  const interestTurn = yearlyRows.find(
    (row) => row.balance > 0 && row.interestToDate > row.balance,
  );

  return (
    <WordReportSheet
      id={id}
      title="Loan EMI Report"
      clientName={client}
      age={data.age}
      contact={contact}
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
          {
            label: "Monthly EMI",
            value: rs(data.emi),
            tone: "blue",
            emphasis: true,
          },
        ]}
        right={[
          {
            label: "Total EMI Paid at end of term",
            value: rs(data.totalPaid),
            tone: "red",
            emphasis: true,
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
            tone: "blue",
            emphasis: true,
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

      <WordKeepTogether>
        <WordBarChart
          title="Loan reduced and interest paid each year"
          categories={yearlyRows.map((row) => ({
            label: `Y${row.year}`,
            values: { principal: row.principal, interest: row.interest },
          }))}
          series={[
            { key: "principal", label: "Loan reduced", color: WORD.blue },
            { key: "interest", label: "Interest paid", color: WORD.red },
          ]}
        />
        <WordChartNote>
          {emiTurn && firstYear && firstYear.interest >= firstYear.principal ? (
            <>
              Until year {emiTurn.year}, more of the EMI goes to{" "}
              <span style={{ color: WORD.red }}>interest</span>. After that, more of the EMI
              starts reducing the loan.
            </>
          ) : emiTurn ? (
            <>
              From year {emiTurn.year}, more of the EMI reduces the loan than goes to{" "}
              <span style={{ color: WORD.red }}>interest</span>. The blue bars then stay taller
              than the red bars.
            </>
          ) : (
            <>
              In every year, <span style={{ color: WORD.red }}>interest</span> stays higher
              than the loan reduced. That is why total interest reaches{" "}
              <span style={{ color: WORD.red }}>{rs(data.totalInterest)}</span>.
            </>
          )}
        </WordChartNote>
      </WordKeepTogether>

      <WordKeepTogether>
        <WordLineChart
          title="Amount still owed and interest paid so far"
          xLabel="Year"
          data={yearlyRows.map((row) => ({
            x: row.year,
            balance: row.balance,
            interest: row.interestToDate,
          }))}
          series={[
            { key: "balance", label: "Amount still owed", color: WORD.blue },
            { key: "interest", label: "Interest paid so far", color: WORD.red },
          ]}
        />
        <WordChartNote>
          {interestTurn ? (
            <>
              The lines cross in year {interestTurn.year}. After that, the red line stays
              above the blue line, because{" "}
              <span style={{ color: WORD.red }}>interest paid so far</span> is more than the
              loan still left.
            </>
          ) : data.totalInterest > data.principal ? (
            <>
              The red line keeps rising even as the blue line falls. By the last year,{" "}
              <span style={{ color: WORD.red }}>interest paid so far</span> is higher than the
              original loan.
            </>
          ) : (
            <>
              The loan falls each year, while{" "}
              <span style={{ color: WORD.red }}>interest paid so far</span> keeps rising to{" "}
              <span style={{ color: WORD.red }}>{rs(data.totalInterest)}</span>.
            </>
          )}
        </WordChartNote>
      </WordKeepTogether>

      <WordConclusion>
        Pay {rs(data.emi)} every month until the loan is closed. The extra cost is{" "}
        <span style={{ color: WORD.red }}>{rs(data.totalInterest)} in interest</span>. Start
        the optional SIP of {rs(data.recoverMonthlySip)} now so that interest can be covered
        by the end.
      </WordConclusion>
    </WordReportSheet>
  );
}
