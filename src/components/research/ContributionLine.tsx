const CONTRIBUTION = 'mt-2 break-keep font-sans text-xs font-normal leading-relaxed text-ink/70'

function contributionTags(text: string): string[] {
  return text
    .split('\n')
    .map((tag) => tag.trim())
    .filter(Boolean)
}

export function ContributionLine({ text }: { text: string }) {
  const tags = contributionTags(text)
  if (tags.length === 0) {
    return null
  }
  return (
    <p lang="ko" className={CONTRIBUTION}>
      {tags.join(', ')}
    </p>
  )
}
