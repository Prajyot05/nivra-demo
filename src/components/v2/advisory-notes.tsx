"use client";

import { type ReactNode } from "react";
import { formatINRCurrency } from "@nivra/ui";

const GREEN = "#4EA72E";
const RED = "#FF0000";

type MoneyFn = (value: number) => string;

function Gain({ children }: { children: ReactNode }) {
  return <span style={{ color: GREEN }}>{children}</span>;
}

function Tax({ children }: { children: ReactNode }) {
  return <span style={{ color: RED }}>{children}</span>;
}

export function V2ChartNote({ children }: { children: ReactNode }) {
  return (
    <p className="mt-2 text-[14px] font-normal leading-snug text-[var(--v2-ink)]">{children}</p>
  );
}

export function V2ClosingTakeaway({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-[var(--v2-radius)] border border-[var(--v2-border)] bg-[var(--v2-surface)] px-4 py-3 text-center">
      <p className="text-[16px] font-medium leading-snug text-[var(--v2-ink)]">
        {children}
      </p>
    </div>
  );
}

export function sipGrowthNote(schedule: Array<{
  year: number;
  investedToDate: number;
  yearEnd: number;
}>, money: MoneyFn = formatINRCurrency) {
  const lastYear = schedule[schedule.length - 1];
  const midYear = schedule[Math.floor((schedule.length - 1) / 2)];
  const gainYear = schedule.find(
    (row) => row.yearEnd - row.investedToDate > row.investedToDate,
  );

  if (gainYear && lastYear && gainYear.year < lastYear.year) {
    return (
      <>
        In year {gainYear.year}, the <Gain>gain</Gain> becomes larger than the money you put
        in. After that year the line climbs faster, so the later years do most of the work.
      </>
    );
  }
  if (midYear && lastYear) {
    return (
      <>
        Halfway, in year {midYear.year}, the investment is {money(midYear.yearEnd)}. By year{" "}
        {lastYear.year} it grows to {money(lastYear.yearEnd)}. The second half of the line
        rises much faster than the first half.
      </>
    );
  }
  return <>The line rises faster in the later years. That is when compounding starts to show.</>;
}

export function sipMixNote(
  gain: number,
  totalInvested: number,
) {
  if (gain > totalInvested) {
    return (
      <>
        The <Gain>gain</Gain> is larger than the money put in. <Tax>Tax</Tax> takes only a
        small part of the growth.
      </>
    );
  }
  return (
    <>
      The money put in is still larger than the <Gain>gain</Gain>. <Tax>Tax</Tax> is the
      smallest part of the mix.
    </>
  );
}

export function sipClosingNote(
  data: {
    monthlyInvestment: number;
    investYears: number;
    gain: number;
    tax: number;
    netAfterTax: number;
    delayMonths: number;
    costOfDelay: number | null;
  },
  money: MoneyFn = formatINRCurrency,
) {
  const hasDelay = data.delayMonths > 0 && data.costOfDelay != null;
  return (
    <>
      Keep the SIP of {money(data.monthlyInvestment)} running for {data.investYears} years.
      You earn a <Gain>gain of {money(data.gain)}</Gain>, and{" "}
      <Tax>tax takes {money(data.tax)}</Tax>. After tax you keep{" "}
      <Gain>{money(data.netAfterTax)}</Gain>.
      {hasDelay
        ? ` Do not wait. A delay of ${data.delayMonths} months costs ${money(data.costOfDelay!)}.`
        : " Starting now is better than waiting."}
    </>
  );
}

export function loanEmiSplitNote(
  yearlyRows: Array<{ year: number; principal: number; interest: number }>,
  totalInterest: number,
  money: MoneyFn = formatINRCurrency,
) {
  const firstYear = yearlyRows[0];
  const emiYear = yearlyRows.find((row) => row.principal > row.interest);
  if (emiYear && firstYear && firstYear.interest >= firstYear.principal) {
    return (
      <>
        Until year {emiYear.year}, more of the EMI goes to <Tax>interest</Tax>. After that,
        more of the EMI starts reducing the loan.
      </>
    );
  }
  if (emiYear) {
    return (
      <>
        From year {emiYear.year}, more of the EMI reduces the loan than goes to{" "}
        <Tax>interest</Tax>.
      </>
    );
  }
  return (
    <>
      In every year, <Tax>interest</Tax> stays higher than the loan reduced. That is why
      total interest reaches <Tax>{money(totalInterest)}</Tax>.
    </>
  );
}

export function loanBalanceNote(
  yearlyRows: Array<{ year: number; balance: number; interestToDate: number }>,
  totalInterest: number,
  principal: number,
  money: MoneyFn = formatINRCurrency,
) {
  const cross = yearlyRows.find(
    (row) => row.balance > 0 && row.interestToDate > row.balance,
  );
  if (cross) {
    return (
      <>
        The lines cross in year {cross.year}. After that,{" "}
        <Tax>interest paid so far</Tax> is more than the loan still left.
      </>
    );
  }
  if (totalInterest > principal) {
    return (
      <>
        Interest keeps rising even as the loan falls. By the last year,{" "}
        <Tax>interest paid so far</Tax> is higher than the original loan.
      </>
    );
  }
  return (
    <>
      The loan falls each year, while <Tax>interest paid so far</Tax> keeps rising to{" "}
      <Tax>{money(totalInterest)}</Tax>.
    </>
  );
}

export function loanClosingNote(
  data: { emi: number; totalInterest: number; recoverMonthlySip: number },
  money: MoneyFn = formatINRCurrency,
) {
  return (
    <>
      Pay {money(data.emi)} every month until the loan is closed. The extra cost is{" "}
      <Tax>{money(data.totalInterest)} in interest</Tax>. Start the optional SIP of{" "}
      {money(data.recoverMonthlySip)} now so that interest can be covered by the end.
    </>
  );
}

export function mfCompareNote(data: {
  mf: { postTax: number; tax: number; net: number };
  fd: { postTax: number; tax: number; net: number };
}) {
  const mfAhead = data.mf.net > data.fd.net;
  const fdAhead = data.fd.net > data.mf.net;
  if (!mfAhead && !fdAhead) {
    return (
      <>
        The Net bars are the same height. The chart does not show a winner on the amount at
        the end.
      </>
    );
  }
  if (mfAhead) {
    return (
      <>
        The Mutual Fund <Gain>Net</Gain> bar is taller than the Fixed Deposit bar.{" "}
        {data.mf.tax > data.fd.tax ? (
          <>
            The Mutual Fund <Tax>Tax</Tax> bar is higher, but that does not change which side
            finishes ahead.
          </>
        ) : (
          <>
            The Mutual Fund <Tax>Tax</Tax> bar is also lower, so both tax and the ending
            amount favour the Mutual Fund.
          </>
        )}
      </>
    );
  }
  return (
    <>
      The Fixed Deposit <Gain>Net</Gain> bar is taller than the Mutual Fund bar. That is the
      bar to compare, because it is the amount left at the end.
    </>
  );
}

export function mfClosingNote(
  data: {
    mf: { postTax: number; tax: number };
    fd: { postTax: number; tax: number };
  },
  money: MoneyFn = formatINRCurrency,
) {
  const mfAhead = data.mf.postTax > data.fd.postTax;
  const fdAhead = data.fd.postTax > data.mf.postTax;
  const gap = Math.abs(data.mf.postTax - data.fd.postTax);
  if (!mfAhead && !fdAhead) {
    return (
      <>
        Both paths leave the same <Gain>gain of {money(data.mf.postTax)}</Gain> after tax.
        Choose the Fixed Deposit if you need a set rate. Choose the Mutual Fund if you want
        more flexibility.
      </>
    );
  }
  if (mfAhead) {
    return (
      <>
        Choose the Mutual Fund for this period. You keep a{" "}
        <Gain>gain of {money(data.mf.postTax)}</Gain>, against{" "}
        <Gain>{money(data.fd.postTax)}</Gain> in the Fixed Deposit. Tax on the Mutual Fund is{" "}
        <Tax>{money(data.mf.tax)}</Tax>, and you still finish {money(gap)} ahead.
      </>
    );
  }
  return (
    <>
      Choose the Fixed Deposit for this period. You keep a{" "}
      <Gain>gain of {money(data.fd.postTax)}</Gain>, against{" "}
      <Gain>{money(data.mf.postTax)}</Gain> in the Mutual Fund. Tax on the Fixed Deposit is{" "}
      <Tax>{money(data.fd.tax)}</Tax>, and you still finish {money(gap)} ahead.
    </>
  );
}
