import { lazy, Suspense, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { clsx } from 'clsx'
import { motion, useScroll, useSpring } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  INTRO_SECTION,
  SECTIONS,
  NAV_ITEMS,
  LEVEL_LABELS,
  storyBeatForSectionId,
  type LearningLevel,
} from './story/content'

const Scene3D = lazy(() =>
  import('./components/Scene3D').then((mod) => ({ default: mod.Scene3D })),
)
import { TypeAnimation } from './components/TypeAnimation'
import { Loader } from './components/Loader'
import { QuizComponent } from './components/QuizComponent'
import { AiNeuralLoop } from './components/AiNeuralLoop'
import { ParallaxField } from './components/ParallaxField'
import { StoryBeatRail } from './components/StoryBeatRail'
import { ClaritySlider } from './components/ClaritySlider'
import { InsightFlipCard } from './components/InsightFlipCard'
import { usePrefersReducedMotion } from './utils/usePrefersReducedMotion'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

const STORY_BLOCKS = [INTRO_SECTION, ...SECTIONS]
const SCROLL_IDS = [...STORY_BLOCKS.map((s) => s.id), 'quiz'] as const

const LEVELS: LearningLevel[] = ['beginner', 'intermediate', 'advanced']

export default function App() {
  const [activeSectionId, setActiveSectionId] = useState<string>(SCROLL_IDS[0])
  const [overclock, setOverclock] = useState(false)
  const [level, setLevel] = useState<LearningLevel>('beginner')
  const [booted, setBooted] = useState(false)
  const [clarity, setClarity] = useState(58)
  const reducedMotion = usePrefersReducedMotion()
  const mainRef = useRef<HTMLElement>(null)
  const sectionRefs = useRef<(HTMLElement | null)[]>([])

  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 })

  const activeMeta = useMemo(() => {
    const ch = STORY_BLOCKS.find((s) => s.id === activeSectionId)
    if (ch) return { title: ch.title, kicker: ch.kicker }
    if (activeSectionId === 'quiz') return { title: 'Knowledge check', kicker: 'EPILOGUE' }
    return { title: 'Mainframe Odyssey', kicker: 'SCROLL NARRATIVE' }
  }, [activeSectionId])

  const narrativeBeat = useMemo(() => storyBeatForSectionId(activeSectionId), [activeSectionId])

  useEffect(() => {
    if (booted) {
      document.body.style.overflow = 'auto'
    } else {
      document.body.style.overflow = 'hidden'
      window.scrollTo(0, 0)
    }
  }, [booted])

  useEffect(() => {
    const ctx = gsap.context(() => {
      sectionRefs.current.forEach((el, index) => {
        if (!el) return
        const id = SCROLL_IDS[index]
        ScrollTrigger.create({
          trigger: el,
          start: 'top center',
          end: 'bottom center',
          onToggle: (self) => {
            if (self.isActive) setActiveSectionId(id)
          },
        })

        const elements = el.querySelectorAll('.reveal-el')
        if (elements.length) {
          gsap.fromTo(
            elements,
            { y: 50, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              stagger: 0.08,
              duration: 0.85,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 78%',
                once: true,
              },
            }
          )
        }
      })
    }, mainRef)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const ids = [...SCROLL_IDS]
    const onKey = (e: KeyboardEvent) => {
      const t = e.target
      if (t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement || t instanceof HTMLSelectElement)
        return
      const i = ids.indexOf(activeSectionId)
      if (e.key === 'ArrowDown' && i >= 0 && i < ids.length - 1) {
        e.preventDefault()
        document.getElementById(ids[i + 1])?.scrollIntoView({ behavior: 'smooth' })
      }
      if (e.key === 'ArrowUp' && i > 0) {
        e.preventDefault()
        document.getElementById(ids[i - 1])?.scrollIntoView({ behavior: 'smooth' })
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeSectionId])

  return (
    <>
      {!booted && <Loader onDone={() => setBooted(true)} />}

      <div
        className="canvas-container"
        aria-hidden="true"
        style={{ opacity: booted ? 1 : 0, transition: 'opacity 1s ease' }}
      >
        <Suspense
          fallback={<div className="canvas-fallback" aria-hidden="true" />}
        >
          <Scene3D
            activeSectionId={activeSectionId}
            overclock={overclock}
            level={level}
            clarity={clarity / 100}
          />
        </Suspense>
      </div>

      <ParallaxField reducedMotion={reducedMotion} />

      <div
        className="grain"
        aria-hidden="true"
        style={{ opacity: booted ? 0.04 : 0, transition: 'opacity 1s ease' }}
      />

      <motion.div
        className="scroll-progress"
        style={{ scaleX: smoothProgress }}
        aria-hidden="true"
      />

      <div
        className="overlay"
        style={{
          opacity: booted ? 1 : 0,
          transition: 'opacity 1s ease',
          pointerEvents: booted ? 'auto' : 'none',
          ['--ui-clarity' as string]: String(clarity / 100),
        } as CSSProperties}
      >
        <a href="#main-content" className="skip-link">
          Skip to story
        </a>
        <div className="sr-only" aria-live="polite" aria-atomic="true">
          {booted ? `Current chapter: ${activeMeta.title}` : ''}
        </div>

        <StoryBeatRail activeBeat={narrativeBeat} />

        <header className="header">
          <div className="header-left">
            <a href="#intro" className="logo">
              Mainframe Odyssey
            </a>
            <div className="chapter-pill" key={activeSectionId}>
              <span className="chapter-pill-kicker">{activeMeta.kicker}</span>
              <span className="chapter-pill-title">{activeMeta.title}</span>
            </div>
          </div>
          <div className="header-controls">
            <ClaritySlider value={clarity} onChange={setClarity} />
            <div className="level-toggle" role="group" aria-label="Explanation depth">
              {LEVELS.map((lv) => (
                <button
                  key={lv}
                  type="button"
                  className={clsx('toggle-btn', level === lv && 'active')}
                  onClick={() => setLevel(lv)}
                  aria-pressed={level === lv}
                >
                  {LEVEL_LABELS[lv]}
                </button>
              ))}
            </div>
            <button
              type="button"
              className={clsx('hud-btn', 'overclock-pill', overclock && 'overclock-active')}
              onClick={() => setOverclock((o) => !o)}
              aria-pressed={overclock}
            >
              {overclock ? 'Overclock on' : 'Visual boost'}
            </button>
          </div>
        </header>

        <p className="kbd-hint" aria-hidden="true">
          Tip: use arrow ↑ ↓ to move between chapters
        </p>

        <main id="main-content" ref={mainRef} className="story" tabIndex={-1}>
          {STORY_BLOCKS.map((section, idx) => {
            const isLeft = idx % 2 === 0
            const isIntro = section.id === 'intro'
            return (
              <section
                key={section.id}
                id={section.id}
                className={clsx('story-section', isIntro && 'story-section--hero')}
                ref={(el) => {
                  sectionRefs.current[idx] = el
                }}
                style={
                  {
                    justifyContent: isLeft ? 'flex-start' : 'flex-end',
                    '--accent': section.accent,
                  } as CSSProperties
                }
              >
                <div className={clsx('panel', 'reveal-el', isIntro && 'panel--hero')}>
                  {isIntro && (
                    <div className="hero-grid">
                      <AiNeuralLoop className={clsx(reducedMotion && 'ai-neural-wrap--static')} />
                      <div className="hero-copy">
                        <div className="kicker reveal-el">{section.kicker}</div>
                        <h1 className="title title--hero reveal-el">{section.title}</h1>
                        <p className="lead lead--hero reveal-el">
                          <TypeAnimation text={section.lead[level]} key={`${section.id}-${level}`} />
                        </p>
                        {section.bridge && (
                          <p className="story-bridge reveal-el">
                            <span className="story-bridge-label">Next</span>
                            {section.bridge}
                          </p>
                        )}
                        {section.insight && (
                          <div className="reveal-el insight-hero-slot">
                            <InsightFlipCard
                              accent={section.accent}
                              title="Why this format?"
                              text={section.insight[level]}
                            />
                          </div>
                        )}
                        <a className="scroll-cue reveal-el" href="#architecture">
                          Begin the descent
                          <span className="scroll-cue-line" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  )}
                  {!isIntro && (
                    <>
                      <div className="kicker reveal-el">{section.kicker}</div>
                      <h2 className="title reveal-el">{section.title}</h2>
                      <div className="lead reveal-el">
                        <TypeAnimation text={section.lead[level]} key={`${section.id}-${level}`} />
                      </div>
                      {section.bridge && (
                        <p className="story-bridge reveal-el">
                          <span className="story-bridge-label">Next</span>
                          {section.bridge}
                        </p>
                      )}
                      {section.insight && (
                        <div className="reveal-el insight-chapter-slot">
                          <InsightFlipCard accent={section.accent} text={section.insight[level]} />
                        </div>
                      )}
                      {section.imageSrc && (
                        <motion.div
                          className="image-hologram"
                          initial={{ opacity: 0, scale: 0.92, rotateY: 24 }}
                          whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                          viewport={{ once: true, margin: '-80px' }}
                          transition={{ duration: 0.75, type: 'spring', bounce: 0.35 }}
                          whileHover={{
                            scale: 1.03,
                            rotateY: 8,
                            rotateX: 4,
                            boxShadow: `0 0 40px ${section.accent}55`,
                          }}
                        >
                          <img src={section.imageSrc} alt={section.title} className="hologram-img" />
                          <div className="hologram-scanline" />
                          {section.imageCaption && (
                            <p className="hologram-caption">{section.imageCaption}</p>
                          )}
                        </motion.div>
                      )}
                    </>
                  )}
                </div>
              </section>
            )
          })}

          <section
            id="quiz"
            className="story-section story-section--quiz"
            style={{ justifyContent: 'center', ['--accent' as string]: '#facc15' } as CSSProperties}
            ref={(el) => {
              sectionRefs.current[STORY_BLOCKS.length] = el
            }}
          >
            <div className="panel panel--wide reveal-el">
              <QuizComponent level={level} />
            </div>
          </section>
        </main>

        <nav className="hud-nav" aria-label="Section navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={clsx('hud-btn', activeSectionId === item.id && 'hud-btn--active')}
              aria-pressed={activeSectionId === item.id}
              onClick={() => {
                document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              <span className="hud-short">{item.short}</span>
            </button>
          ))}
        </nav>
      </div>
    </>
  )
}
