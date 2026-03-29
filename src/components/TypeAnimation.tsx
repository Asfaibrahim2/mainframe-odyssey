import { useEffect, useState } from 'react'

export function TypeAnimation({ text }: { text: string }) {
  const [displayedText, setDisplayedText] = useState('')

  useEffect(() => {
    setDisplayedText('')
    let i = 0
    const interval = setInterval(() => {
      setDisplayedText(text.slice(0, i))
      i++
      if (i > text.length) {
        clearInterval(interval)
      }
    }, 20) // Fast typing effect
    return () => clearInterval(interval)
  }, [text])

  return (
    <>
      {displayedText}
      <span className="cursor-blink" aria-hidden="true">
        _
      </span>
    </>
  )
}
