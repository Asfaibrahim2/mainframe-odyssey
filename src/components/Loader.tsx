import { useEffect, useState } from 'react'

const BOOT_LOGS = [
  'bios.rom_check() ... [OK]',
  'Frontend Odyssey · Theme 3 payload ... [OK]',
  'Initialize Primary Databus ... [OK]',
  'Establishing Secure Subroutines ...',
  'Neural guide: online',
  "Entity: 'I am here to walk you through the machine.'",
  'Loading Mainframe Odyssey UI ... [OK]',
  'Access granted — scroll to descend.',
]

export function Loader({ onDone }: { onDone: () => void }) {
  const [logs, setLogs] = useState<string[]>([])
  const [done, setDone] = useState(false)

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setLogs((prev) => [...prev, BOOT_LOGS[index]])
      index++
      if (index === BOOT_LOGS.length) {
        clearInterval(interval)
        setTimeout(() => {
          setDone(true)
          setTimeout(onDone, 1000)
        }, 1500)
      }
    }, 450)

    return () => clearInterval(interval)
  }, [onDone])

  return (
    <div className={`boot-loader ${done ? 'boot-done' : ''}`} aria-hidden={done ? 'true' : 'false'}>
      <div className="boot-terminal">
        {logs.map((log, i) => (
          <div key={i} className="boot-line">{`> ${log}`}</div>
        ))}
        {!done && <div className="boot-line cursor-blink">_</div>}
      </div>
    </div>
  )
}
