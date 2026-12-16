import { ProofFrame } from "@/components/home/proof/proof-frame"

const LABEL = "font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground md:text-[12px]"

const STATS = [
  { value: "80", label: "Offices on the program" },
  { value: "11,000", label: "Employees supported" },
]

export function CoverageFigure() {
  return (
    <ProofFrame
      caption="FIG. 05 / PROJECT COVERAGE / CLIENT RESULT"
      label="Client result: projects a year with drawings and project management went from 3 to 5 to 15 to 20. 80 offices on the program, 11,000 employees supported."
    >
      <dl className="flex flex-1 flex-col">
        <div className="flex flex-1 flex-col justify-start gap-3 px-6 pt-10 pb-8">
          <dt className="sr-only">Projects a year with drawings and project management</dt>
          <dd className="flex flex-wrap items-baseline gap-x-4 gap-y-2 font-mono text-[34px] leading-none tracking-[-0.04em] sm:text-[56px] md:text-[72px]">
            <span className="text-muted-foreground">3 to 5</span>
            <span aria-hidden="true" className="text-primary">
              {"→"}
            </span>
            <span className="sr-only">to</span>
            <span className="text-foreground">15 to 20</span>
          </dd>
          <dd aria-hidden="true" className={LABEL}>
            Projects a year with drawings and project management
          </dd>
        </div>

        <div className="grid grid-cols-2 border-t border-border">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col justify-start gap-3 px-6 pt-8 pb-8 ${i > 0 ? "border-l border-border" : ""}`}
            >
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-mono text-[28px] leading-none tracking-[-0.04em] text-foreground sm:text-[40px] md:text-[48px]">
                {s.value}
              </dd>
              <dd aria-hidden="true" className={LABEL}>
                {s.label}
              </dd>
            </div>
          ))}
        </div>
      </dl>
    </ProofFrame>
  )
}
