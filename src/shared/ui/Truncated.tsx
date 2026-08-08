import EllipsisText from 'react-ellipsis-text'

interface TruncatedProps {
  text: string
  length: number
  className?: string
}

/** Table cells shorten long values with an ellipsis instead of wrapping. */
export function Truncated({ text, length, className }: TruncatedProps) {
  return (
    <span className={className} title={text.length > length ? text : undefined}>
      <EllipsisText text={text} length={length} />
    </span>
  )
}
