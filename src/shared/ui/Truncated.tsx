interface TruncatedProps {
  text: string
  length: number
  tail?: string
  className?: string
}

/**
 * Table cells shorten long values with an ellipsis instead of wrapping.
 * (`react-ellipsis-text` targets React 16 and its CommonJS default export does
 * not survive the ESM interop, so the same behaviour is implemented here.)
 */
export function Truncated({ text, length, tail = '...', className }: TruncatedProps) {
  const isTruncated = text.length > length

  return (
    <span className={className} title={isTruncated ? text : undefined}>
      {isTruncated ? `${text.slice(0, length).trimEnd()}${tail}` : text}
    </span>
  )
}
