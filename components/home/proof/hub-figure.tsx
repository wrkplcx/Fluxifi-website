import { CountUp } from "@/components/fx/motion"
import { ProofFrame } from "@/components/home/proof/proof-frame"

const HEADLINE = [
  { value: "6", label: "Months from start to live" },
  { value: "0", label: "New vendors approved" },
  { value: "0", label: "Software purchased" },
]

const WEEK = [
  { value: "204", label: "Checks completed" },
  { value: "17", label: "Devices installed" },
  { value: "5", label: "Punch items opened" },
  { value: "3", label: "Punch items closed" },
]

const LABEL = "font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground md:text-[12px]"

export function HubFigure() {
  return (
    <ProofFrame
      caption="FIG. 04 / PROJECT HUB / CLIENT RESULT"
      label="Client result: 6 months from start to live, 0 new vendors approved, 0 software purchased. One week in the hub: 204 checks completed, 17 devices installed, 5 punch items opened, 3 closed."
    >
      <dl className="grid flex-1 grid-cols-3">
        {HEADLINE.map((s, i) => (
          <div
            key={s.label}
            className={`flex flex-col justify-start gap-3 px-6 pt-10 pb-8 ${i > 0 ? "border-l border-border" : ""}`}
          >
            <dt className="sr-only">{s.label}</dt>
            <dd className="font-mono text-[48px] leading-none tracking-[-0.04em] md:text-[72px]">
              <CountUp value={s.value} />
            </dd>
            <dd aria-hidden="true" className={LABEL}>
              {s.label}
            </dd>
          </div>
        ))}
      </dl>

      <div className="border-t border-border px-6 py-3">
        <p className={LABEL}>One week in the hub</p>
      </div>

      <dl className="grid flex-1 grid-cols-2 border-t border-border md:grid-cols-4">
        {WEEK.map((s, i) => (
          <div
            key={s.label}
            className={`flex flex-col justify-start gap-3 px-6 pt-10 pb-6 ${i % 2 === 1 ? "border-l border-border" : ""} ${i === 2 ? "md:border-l" : ""} ${i > 1 ? "border-t border-border md:border-t-0" : ""}`}
          >
            <dt className="sr-only">{s.label}</dt>
            <dd className="font-mono text-[40px] leading-none tracking-[-0.03em]">
              <CountUp value={s.value} />
            </dd>
            <dd aria-hidden="true" className={LABEL}>
              {s.label}
            </dd>
          </div>
        ))}
      </dl>
    </ProofFrame>
  )
}
