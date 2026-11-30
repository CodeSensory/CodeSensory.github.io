type ProseLinesProps = {
  text: string
  className?: string
}

const PARAGRAPH_BREAK = /\n\s*\n/

/**
 * 문구 원본(MD)은 한 문장을 한 줄에 적는다. 문장 사이를 살짝 띄워, 폭이 넓을 때 생기는
 * 자동 줄바꿈과 새 문장의 시작을 구분한다. 빈 줄은 문단 경계로 더 크게 띄운다.
 */
export function ProseLines({ text, className = '' }: ProseLinesProps) {
  const paragraphs = text
    .split(PARAGRAPH_BREAK)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)

  return (
    <div className={`space-y-5 ${className}`}>
      {paragraphs.map((paragraph, paragraphIndex) => (
        <div key={paragraphIndex} className="space-y-1.5">
          {paragraph.split('\n').map((line, lineIndex) => (
            <p key={lineIndex}>{line}</p>
          ))}
        </div>
      ))}
    </div>
  )
}
