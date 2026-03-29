type Props = {
  value: number
  onChange: (v: number) => void
}

/** Drives 3D atmosphere + UI “signal”—distinct interactive control for the hackathon rubric */
export function ClaritySlider({ value, onChange }: Props) {
  return (
    <div className="clarity-control">
      <label className="clarity-label" htmlFor="signal-clarity">
        Signal clarity
      </label>
      <input
        id="signal-clarity"
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="clarity-slider"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
        aria-describedby="clarity-hint"
      />
      <span id="clarity-hint" className="clarity-hint">
        Tune how “loud” the world feels—lights and particles follow you.
      </span>
    </div>
  )
}
