import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles, Stars, Box, MeshDistortMaterial, Html } from '@react-three/drei'
import { EffectComposer, Bloom, ChromaticAberration } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import { useRef, useState } from 'react'
import * as THREE from 'three'
import type { LevelContent } from '../story/content'
import { SECTIONS } from '../story/content'
import type { LearningLevel } from '../story/content'

interface Props {
  activeSectionId: string
  overclock: boolean
  level: LearningLevel
  /** 0–1: ambient + particles respond (linked to “Signal clarity” slider) */
  clarity: number
}

// Reusable Interactive Node component
function InteractiveNode({ label, detail, position, accentColor, level }: { label: string, detail: LevelContent, position: [number, number, number], accentColor: string, level: LearningLevel }) {
  const [open, setOpen] = useState(false)
  
  return (
    <Html position={position} center zIndexRange={[100, 0]}>
      <div 
        className={`sci-fi-node ${open ? 'open' : ''}`}
        onClick={(e) => { e.stopPropagation(); setOpen(!open) }}
        onPointerEnter={() => setOpen(true)}
        onPointerLeave={() => setOpen(false)}
        style={{ '--accent': accentColor } as React.CSSProperties}
      >
        <div className="node-dot"></div>
        <div className="node-line"></div>
        <div className="node-content">
          <div className="node-label">{label}</div>
          {open && <div className="node-detail">{detail[level]}</div>}
        </div>
      </div>
    </Html>
  )
}

function CPUCore({ active, overclock, level }: { active: boolean; overclock: boolean; level: LearningLevel }) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)
  const data = SECTIONS.find(s => s.id === 'cpu')!
  const mult = overclock ? 4 : 1

  useFrame((state) => {
    if (!active || !meshRef.current) return
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.5 * mult
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.4 * mult
    const scale = (hovered ? 1.2 : 1) + Math.sin(state.clock.elapsedTime * 4 * mult) * 0.05
    meshRef.current.scale.set(scale, scale, scale)
  })

  return (
    <Float speed={2 * mult} rotationIntensity={1 * mult} floatIntensity={2 * mult}>
      <mesh 
        ref={meshRef} visible={active}
        onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)}
      >
        <icosahedronGeometry args={[2, 2]} />
        <MeshDistortMaterial
          color={overclock ? "#fff" : "#f43f5e"} emissive={overclock ? "#ffedd5" : "#be123c"}
          emissiveIntensity={overclock ? 4 : 2} distort={0.4} speed={2 * mult} wireframe={true}
        />
        {active && data.nodes.map(n => <InteractiveNode key={n.id} {...n} accentColor={data.accent} level={level} />)}
      </mesh>
    </Float>
  )
}

function PSUCore({ active, overclock, level }: { active: boolean; overclock: boolean; level: LearningLevel }) {
  const groupRef = useRef<THREE.Group>(null)
  const data = SECTIONS.find(s => s.id === 'psu')!
  const mult = overclock ? 5 : 1

  useFrame((state) => {
    if (!active || !groupRef.current) return
    groupRef.current.rotation.z = state.clock.elapsedTime * 2 * mult
    groupRef.current.rotation.x = state.clock.elapsedTime * 1.5 * mult
  })

  return (
    <group ref={groupRef} visible={active}>
      <mesh>
        <octahedronGeometry args={[1.5, 0]} />
        <meshStandardMaterial color="#f59e0b" emissive="#d97706" emissiveIntensity={overclock ? 5 : 2} wireframe />
      </mesh>
      <mesh>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color={overclock ? "#fff" : "#fbbf24"} />
      </mesh>
      {active && data.nodes.map(n => <InteractiveNode key={n.id} {...n} accentColor={data.accent} level={level} />)}
    </group>
  )
}

function RAMGrid({ active, overclock, level }: { active: boolean; overclock: boolean; level: LearningLevel }) {
  const groupRef = useRef<THREE.Group>(null)
  const data = SECTIONS.find(s => s.id === 'ram')!
  const mult = overclock ? 6 : 1

  useFrame((state) => {
    if (!active || !groupRef.current) return
    groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2 * mult) * 0.5
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5 * mult) * 0.2
  })

  if (!active) return null
  const cubes = []
  for (let x = -2; x <= 2; x++) {
    for (let z = -2; z <= 2; z++) {
      cubes.push(
        <Box key={`${x}-${z}`} args={[0.6, 0.1, 0.6]} position={[x * 0.8, 0, z * 0.8]}>
          <meshStandardMaterial color="#3b82f6" emissive="#1d4ed8" emissiveIntensity={1.5} roughness={0.2} metalness={0.8} />
        </Box>
      )
    }
  }

  return (
    <group ref={groupRef} rotation={[0.4, 0, 0]}>
      {cubes}
      {data.nodes.map(n => <InteractiveNode key={n.id} {...n} accentColor={data.accent} level={level} />)}
    </group>
  )
}

function GPUCanvas({ active, overclock, level }: { active: boolean; overclock: boolean; level: LearningLevel }) {
  const meshRef = useRef<THREE.Mesh>(null)
  const data = SECTIONS.find(s => s.id === 'gpu')!
  const mult = overclock ? 10 : 1
  
  useFrame(() => {
    if (!active || !meshRef.current) return
    meshRef.current.rotation.z += 0.005 * mult
  })

  return (
    <mesh ref={meshRef} visible={active}>
      <torusKnotGeometry args={[1.5, 0.4, 256, 32]} />
      <meshPhysicalMaterial
        color={overclock ? "#facc15" : "#8b5cf6"} emissive={overclock ? "#ca8a04" : "#4c1d95"}
        emissiveIntensity={overclock ? 3 : 1} roughness={0.1} metalness={0.9} wireframe={true}
      />
      {active && data.nodes.map(n => <InteractiveNode key={n.id} {...n} accentColor={data.accent} level={level} />)}
    </mesh>
  )
}

function StorageVault({ active, overclock, level }: { active: boolean; overclock: boolean; level: LearningLevel }) {
  const groupRef = useRef<THREE.Group>(null)
  const data = SECTIONS.find(s => s.id === 'storage')!
  const mult = overclock ? 8 : 1

  useFrame((state) => {
    if (!active || !groupRef.current) return
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.5 * mult
  })

  if (!active) return null

  return (
    <group ref={groupRef} rotation={[0.5, 0, 0]}>
      {[-1.5, -0.5, 0.5, 1.5].map((y, i) => (
        <mesh key={i} position={[0, y, 0]}>
          <cylinderGeometry args={[2, 2, 0.2, 64]} />
          <meshPhysicalMaterial color="#ec4899" emissive={overclock ? "#fbcfe8" : "#be185d"} emissiveIntensity={overclock ? 2 : 0.8} metalness={1} roughness={0.2} clearcoat={1} />
        </mesh>
      ))}
      {data.nodes.map(n => <InteractiveNode key={n.id} {...n} accentColor={data.accent} level={level} />)}
    </group>
  )
}

function DataHighway({ active, overclock, level }: { active: boolean; overclock: boolean; level: LearningLevel }) {
  if (!active) return null
  const data = SECTIONS.find(s => s.id === 'network')!
  
  return (
    <group>
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={overclock ? 15 : 3} />
      {data.nodes.map(n => <InteractiveNode key={n.id} {...n} accentColor={data.accent} level={level} />)}
    </group>
  )
}

function ArchitectureBg({ active, overclock, level }: { active: boolean; overclock: boolean; level: LearningLevel }) {
  if (!active) return null
  const data = SECTIONS.find(s => s.id === 'architecture')!
  
  return (
    <group>
      <Sparkles count={1000} scale={12} size={2} speed={overclock ? 2 : 0.4} opacity={1} color={overclock ? "#fff" : "#10b981"} />
      {data.nodes.map(n => <InteractiveNode key={n.id} {...n} accentColor={data.accent} level={level} />)}
    </group>
  )
}

/** Prologue — calm knot + sparkles; pairs with AiNeuralLoop in the DOM */
function IntroNexus({ active, overclock }: { active: boolean; overclock: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null)
  const mult = overclock ? 2.2 : 1

  useFrame((state) => {
    if (!active || !meshRef.current) return
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.18 * mult
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.32 * mult
  })

  if (!active) return null

  return (
    <Float speed={1.4 * mult} rotationIntensity={0.45 * mult} floatIntensity={1.4 * mult}>
      <mesh ref={meshRef}>
        <torusKnotGeometry args={[1.15, 0.32, 128, 16]} />
        <meshPhysicalMaterial
          color="#22d3ee"
          emissive="#0891b2"
          emissiveIntensity={overclock ? 2.4 : 1.1}
          roughness={0.25}
          metalness={0.88}
          wireframe
        />
      </mesh>
      <Sparkles count={600} scale={10} size={1.8} speed={overclock ? 1.2 : 0.35} opacity={0.9} color="#67e8f9" />
    </Float>
  )
}

function QuizAtmosphere({ active, overclock }: { active: boolean; overclock: boolean }) {
  if (!active) return null
  return (
    <group>
      <Stars radius={90} depth={45} count={3500} factor={3.5} saturation={0.15} fade speed={overclock ? 10 : 2.5} />
      <Sparkles count={350} scale={14} size={2} speed={overclock ? 1 : 0.28} opacity={0.45} color="#facc15" />
    </group>
  )
}

export function Scene3D({ activeSectionId, overclock, level, clarity }: Props) {
  const c = Math.min(1, Math.max(0, clarity))
  const amb = 0.28 + 0.62 * c
  const pt = 0.35 + 0.65 * c
  const sparkOpacity = 0.06 + 0.22 * c

  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
      <color attach="background" args={['#030712']} />
      <ambientLight intensity={amb} />
      <directionalLight position={[10, 10, 5]} intensity={0.75 + 0.45 * c} />
      <pointLight position={[-10, -10, -5]} intensity={pt} color="#fff" />
      
      <Sparkles
        count={280 + Math.round(120 * c)}
        scale={15}
        size={1.5}
        speed={overclock ? 0.5 : 0.08 + c * 0.08}
        opacity={sparkOpacity}
      />

      <IntroNexus active={activeSectionId === 'intro'} overclock={overclock} />
      <QuizAtmosphere active={activeSectionId === 'quiz'} overclock={overclock} />

      <ArchitectureBg active={activeSectionId === 'architecture'} overclock={overclock} level={level} />
      <PSUCore active={activeSectionId === 'psu'} overclock={overclock} level={level} />
      <CPUCore active={activeSectionId === 'cpu'} overclock={overclock} level={level} />
      <RAMGrid active={activeSectionId === 'ram'} overclock={overclock} level={level} />
      <GPUCanvas active={activeSectionId === 'gpu'} overclock={overclock} level={level} />
      <StorageVault active={activeSectionId === 'storage'} overclock={overclock} level={level} />
      <DataHighway active={activeSectionId === 'network'} overclock={overclock} level={level} />

      {overclock ? (
        <EffectComposer>
          <Bloom luminanceThreshold={1} mipmapBlur intensity={1.5} />
          <ChromaticAberration
            blendFunction={BlendFunction.NORMAL}
            offset={new THREE.Vector2(0.005, 0.005)}
          />
        </EffectComposer>
      ) : (
        <EffectComposer>
          <Bloom luminanceThreshold={1} mipmapBlur intensity={1.5} />
        </EffectComposer>
      )}
    </Canvas>
  )
}
