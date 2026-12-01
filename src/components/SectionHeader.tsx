export default function SectionHeader({
  kicker,
  title,
  subtitle,
  actionLabel,
  onAction,
}: {
  kicker?: string
  title: string
  subtitle: string
  actionLabel?: string
  onAction?: () => void
}) {
  return (
    <div className="section-heading">
      <div>
        {kicker ? <p className="section-kicker">{kicker}</p> : null}
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>
      {actionLabel && onAction ? (
        <button className="text-button" onClick={onAction} type="button">
          {actionLabel}
        </button>
      ) : null}
    </div>
  )
}
