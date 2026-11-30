const FIELD_MARK =
  'inline-flex items-center bg-ink px-1.5 py-0.5 font-sans text-xs font-semibold uppercase tracking-[0.04em] text-paper-elevated'

const FIELD_NOTE = 'font-sans text-xs font-normal tracking-normal text-accent'

type FieldMarkProps = {
  field: string
  note: string
}

export function FieldMark({ field, note }: FieldMarkProps) {
  if (!field) {
    return null
  }
  return (
    <p lang="en" className="flex flex-wrap items-center gap-x-3 gap-y-1">
      <span className={FIELD_MARK}>{field}</span>
      {note ? <span className={FIELD_NOTE}>{note}</span> : null}
    </p>
  )
}
