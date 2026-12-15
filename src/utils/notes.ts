/**
 * Checks whether `content` matches `pattern`, treating `pattern` first as a regular expression
 * and falling back to a plain substring match if it is not a valid regex.
 *
 * Returns `false` when either argument is empty.
 */
export const shouldSkip = (content: string, pattern: string): boolean => {
  if (!pattern || !content) {
    return false
  }

  try {
    return new RegExp(pattern).test(content)
  } catch {
    return content.includes(pattern)
  }
}

/**
 * Builds the new release body by joining the non-empty parts in order with a blank line.
 *
 * Equivalent to the original prepend/append composition: `prepend`, then the current body,
 * then `append`, dropping any empty piece.
 */
export const buildBody = (parts: { prepend: string; current: string; append: string }): string =>
  [parts.prepend, parts.current, parts.append].filter(Boolean).join('\n\n')
