import { motion, useScroll, useTransform } from 'framer-motion'

type Props = { reducedMotion: boolean }

/**
 * Scroll-linked parallax atmosphere (hackathon: scroll-based interaction).
 */
export function ParallaxField({ reducedMotion }: Props) {
  const { scrollYProgress } = useScroll()

  const ySlow = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [0, 180])
  const yFast = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [0, -120])
  const yRose = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [0, 90])
  const rotate = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [0, 18])
  const rotateNeg = useTransform(rotate, (r) => -r * 0.62)
  const scale = useTransform(scrollYProgress, [0, 1], reducedMotion ? [1, 1] : [1, 1.08])

  return (
    <div className="parallax-field" aria-hidden="true">
      <motion.div
        className="parallax-blob parallax-blob--cyan"
        style={{ y: ySlow, rotate, scale }}
      />
      <motion.div
        className="parallax-blob parallax-blob--violet"
        style={{ y: yFast, rotate: rotateNeg }}
      />
      <motion.div className="parallax-blob parallax-blob--rose" style={{ y: yRose }} />
    </div>
  )
}
