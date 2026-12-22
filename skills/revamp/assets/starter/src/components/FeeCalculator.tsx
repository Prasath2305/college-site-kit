"use client";

import { useState } from "react";
import type { Fees } from "@/data/site";

const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export function FeeCalculator({ fees }: { fees: Fees }) {
  const [level, setLevel] = useState(0);
  const [way, setWay] = useState(0);
  const [months, setMonths] = useState(5);

  const tuition = fees.tuition[level];
  const travel = fees.travel[way];
  const extra = travel ? travel.amount * (travel.monthly ? months : 1) : 0;

  return (
    <div className="fees">
      <form className="fees-form" onSubmit={(e) => e.preventDefault()}>
        <fieldset>
          <legend>I’m joining</legend>
          {fees.tuition.map((t, i) => (
            <label key={t.label}>
              <input type="radio" name="level" checked={level === i} onChange={() => setLevel(i)} />
              <span>{t.label}</span>
            </label>
          ))}
        </fieldset>
        {fees.travel.length > 1 && (
          <fieldset>
            <legend>I’ll get there</legend>
            {fees.travel.map((t, i) => (
              <label key={t.label}>
                <input type="radio" name="travel" checked={way === i} onChange={() => setWay(i)} />
                <span>{t.label}</span>
              </label>
            ))}
          </fieldset>
        )}
        {travel?.monthly && (
          <label className="months">
            How many months?
            <input type="range" min={1} max={12} value={months} onChange={(e) => setMonths(Number(e.target.value))} />
            <output>{months}</output>
          </label>
        )}
      </form>
      <div className="fees-total">
        <dl>
          <div>
            <dt>Tuition</dt>
            <dd>{rupees(tuition.amount)}</dd>
          </div>
          {extra > 0 && (
            <div>
              <dt>
                {travel.label}
                {travel.monthly && `, ${months} ${months === 1 ? "month" : "months"}`}
              </dt>
              <dd>{rupees(extra)}</dd>
            </div>
          )}
        </dl>
        <p aria-live="polite">
          <b>{rupees(tuition.amount + extra)}</b> {fees.period}
        </p>
        <small>Based on the fees the college publishes. Ask the office about exam, lab or other charges.</small>
      </div>
    </div>
  );
}
