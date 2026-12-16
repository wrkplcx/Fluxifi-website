import { CountUp } from "@/components/fx/motion"
import { ProofFrame } from "@/components/home/proof/proof-frame"

const STATS = [
  { value: "385", label: "Rooms closed out" },
  { value: "15,534", label: "Checks recorded" },
  { value: "3,192", label: "Assets tracked" },
  { value: "2,755", label: "Items photo-documented" },
]

const LABEL = "font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground md:text-[12px]"

export function HubFigure() {
  return (
    <ProofFrame
      caption="FIG. 06 / PROJECT HUB, SINCE LAUNCH"
      label="Project hub since launch: 385 rooms closed out, 15,534 checks recorded, 3,192 assets tracked, 2,755 items photo-documented."
    >
      <dl className="grid flex-1 grid-cols-2">
        {STATS.map((s, i) => (
          <div
            key={s.label}
            className={`flex flex-col justify-start gap-3 px-6 pt-10 pb-8 ${i % 2 === 1 ? "border-l border-border" : ""} ${i > 1 ? "border-t border-border" : ""}`}
          >
            <dt className="sr-only">{s.label}</dt>
            <dd className="font-mono text-[34px] leading-none tracking-[-0.04em] sm:text-[56px] md:text-[72px]">
              <CountUp value={s.value} duration={0.8} />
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
