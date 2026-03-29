import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { LearningLevel } from '../story/content'

const QUIZ_QUESTIONS: Record<LearningLevel, { q: string; a: string; options: string[] }[]> = {
  beginner: [
    { q: "Which component is considered the 'Brain' of the computer?", a: 'CPU', options: ['GPU', 'RAM', 'CPU', 'Motherboard'] },
    { q: 'Where does the computer store its short-term working data while powered on?', a: 'RAM', options: ['Hard Drive', 'RAM', 'PSU', 'GPU'] },
    { q: 'What part is specialized for drawing pixels, shaders, and parallel math?', a: 'GPU', options: ['Network', 'Motherboard', 'GPU', 'Storage'] },
  ],
  intermediate: [
    {
      q: 'What does the memory controller issue to keep DRAM cells from leaking their charge?',
      a: 'Refresh commands',
      options: ['Refresh commands', 'Ray casts', 'DNS lookups', 'Shader dispatches'],
    },
    {
      q: 'Which layer translates logical disk addresses to physical flash blocks on an SSD?',
      a: 'FTL',
      options: ['FTL', 'ALU', 'PCIe', 'HDMI'],
    },
    {
      q: 'Roughly speaking, what does “SIMD” mean for a GPU?',
      a: 'Same instruction, many data lanes',
      options: ['Same instruction, many data lanes', 'Single disk interface', 'System idle mode', 'Serial input bus'],
    },
  ],
  advanced: [
    {
      q: 'Which protocol suite manages routing of fragmented data packets across heterogeneous networks?',
      a: 'TCP/IP',
      options: ['HTTP', 'TCP/IP', 'FTP', 'ARP only'],
    },
    {
      q: 'What flash-management technique prolongs life by spreading writes across physical blocks?',
      a: 'Wear Leveling',
      options: ['Wear Leveling', 'Cache Flushing', 'Context Switching', 'Branch Prediction'],
    },
    {
      q: 'Which structure feeds the CPU instruction pipeline at core clock with the lowest latency?',
      a: 'L1 Cache',
      options: ['NAND Flash', 'VRAM', 'L1 Cache', 'PCIe Bus'],
    },
  ],
}

export function QuizComponent({ level }: { level: LearningLevel }) {
  const [currentQ, setCurrentQ] = useState(0)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const questions = QUIZ_QUESTIONS[level]

  const handleAnswer = (option: string) => {
    if (option === questions[currentQ].a) setScore((s) => s + 1)
    if (currentQ < questions.length - 1) {
      setCurrentQ((c) => c + 1)
    } else {
      setFinished(true)
    }
  }

  const reset = () => {
    setCurrentQ(0)
    setScore(0)
    setFinished(false)
  }

  return (
    <div className="quiz-container">
      <p className="quiz-eyebrow">EPILOGUE</p>
      <h3 className="quiz-title">Knowledge check</h3>
      <p className="quiz-lead">
        Questions match your selected depth ({level}). They reward the story you just read—not trivia for its own sake.
      </p>
      <AnimatePresence mode="wait">
        {!finished ? (
          <motion.div
            key={currentQ}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="quiz-card"
          >
            <p className="quiz-q">{questions[currentQ].q}</p>
            <div className="quiz-options">
              {questions[currentQ].options.map((opt) => (
                <button key={opt} type="button" onClick={() => handleAnswer(opt)} className="quiz-btn">
                  {opt}
                </button>
              ))}
            </div>
            <div className="quiz-progress">
              Question {currentQ + 1} of {questions.length}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="finished"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="quiz-result"
          >
            <h4>Chapter closed</h4>
            <p className="score">
              {score} / {questions.length}
            </p>
            <p className="quiz-outro">You can raise the difficulty and run it again—each level asks different questions.</p>
            <button type="button" onClick={reset} className="hud-btn reset-btn">
              Retry
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
