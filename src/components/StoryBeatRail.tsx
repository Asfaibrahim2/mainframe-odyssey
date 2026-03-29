import { clsx } from 'clsx'
import { STORY_BEATS, type StoryBeatId } from '../story/content'

type Props = {
  activeBeat: StoryBeatId
}

/** Five-beat narrative spine: Hero → Introduction → Exploration → Insight → Conclusion */
export function StoryBeatRail({ activeBeat }: Props) {
  return (
    <aside className="story-beat-rail" aria-label="Story structure">
      <p className="story-beat-rail-title">Narrative arc</p>
      <ol className="story-beat-list">
        {STORY_BEATS.map((beat) => {
          const isActive = beat.id === activeBeat
          return (
            <li key={beat.id} className={clsx('story-beat-item', isActive && 'story-beat-item--active')}>
              <button
                type="button"
                className="story-beat-hit"
                onClick={() => {
                  const id = beat.sectionIds[0]
                  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                <span className="story-beat-dot" aria-hidden="true" />
                <span className="story-beat-copy">
                  <span className="story-beat-label">{beat.label}</span>
                  <span className="story-beat-tag">{beat.tagline}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </aside>
  )
}
