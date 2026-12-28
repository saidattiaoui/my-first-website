"use client";

import { useState, type CSSProperties } from "react";
import type { SiteStrings } from "@/data/i18n";
import { Reveal } from "@/components/ui/Reveal";

const MIN = 3000;
const MAX = 80000;
const STEP = 1000;
const DEFAULT_SPEND = 15000;
const ROAS = 4.8;

function formatUsd(n: number): string {
  return "$" + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export function ConversionSimulator({ s }: { s: SiteStrings }) {
  const [spend, setSpend] = useState(DEFAULT_SPEND);
  const progress = ((spend - MIN) / (MAX - MIN)) * 100;

  return (
    <Reveal className="sim glass" id="sim">
      <div>
        <span className="tag">{s.simTag}</span>
        <h2>{s.simTitle}</h2>
        <p>{s.simDesc}</p>
      </div>
      <div className="sim-ctl">
        <label htmlFor="spend">
          <span>{s.simBudget}</span>
          <output id="spendOut" htmlFor="spend">
            {formatUsd(spend)}
          </output>
        </label>
        <input
          type="range"
          id="spend"
          min={MIN}
          max={MAX}
          step={STEP}
          value={spend}
          onChange={(e) => setSpend(Number(e.target.value))}
          style={{ "--p": `${progress}%` } as CSSProperties}
        />
        <p className="sim-note">{s.simNote}</p>
      </div>
      <div className="sim-out" aria-live="polite">
        <div>
          <small>{s.simRevenue}</small>
          <b id="revOut">{formatUsd(spend * ROAS)}</b>
        </div>
        <div>
          <small>{s.simEff}</small>
          <b>{s.simEffVal}</b>
        </div>
        <div>
          <small>{s.simCac}</small>
          <b>{s.simCacVal}</b>
        </div>
      </div>
    </Reveal>
  );
}
