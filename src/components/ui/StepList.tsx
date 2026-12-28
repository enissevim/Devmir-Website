interface StepListProps {
  steps: readonly { title: string; text: string }[]
  dark?: boolean
}

/** Numbered because the order matters: each step builds on the one before. */
export function StepList({ steps, dark = false }: StepListProps) {
  return (
    <ol className="grid gap-x-12 gap-y-9 sm:grid-cols-2">
      {steps.map((step, index) => (
        <li
          key={step.title}
          className={`border-t pt-6 ${dark ? 'border-white/20' : 'border-border'}`}
        >
          <h3
            className={`flex gap-3 font-display text-xl font-semibold ${dark ? 'text-white' : 'text-navy'}`}
          >
            <span className={dark ? 'text-on-deep' : 'text-accent'}>{index + 1}.</span>
            {step.title}
          </h3>
          <p className={`mt-3 text-base leading-relaxed ${dark ? 'text-on-deep' : 'text-muted'}`}>
            {step.text}
          </p>
        </li>
      ))}
    </ol>
  )
}
