export type LevelContent = {
  beginner: string
  intermediate: string
  advanced: string
}

export type NodePoint = {
  id: string
  position: [number, number, number]
  label: string
  detail: LevelContent
}

export type StoryBeatId = 'hero' | 'introduction' | 'exploration' | 'insight' | 'conclusion'

/** Maps the scroll journey to the hackathon’s five-beat narrative arc */
export const STORY_BEATS: {
  id: StoryBeatId
  label: string
  tagline: string
  sectionIds: readonly string[]
}[] = [
  { id: 'hero', label: 'Hero', tagline: 'Invitation inside', sectionIds: ['intro'] },
  { id: 'introduction', label: 'Introduction', tagline: 'Map & current', sectionIds: ['architecture', 'psu'] },
  { id: 'exploration', label: 'Exploration', tagline: 'Think & render', sectionIds: ['cpu', 'ram', 'gpu'] },
  { id: 'insight', label: 'Insight', tagline: 'Keep & connect', sectionIds: ['storage', 'network'] },
  { id: 'conclusion', label: 'Conclusion', tagline: 'What you learned', sectionIds: ['quiz'] },
] as const

export function storyBeatForSectionId(sectionId: string): StoryBeatId {
  const hit = STORY_BEATS.find((b) => b.sectionIds.includes(sectionId))
  return hit?.id ?? 'hero'
}

export type ComputerSection = {
  id: string
  kicker: string
  title: string
  lead: LevelContent
  /** One-line narrative bridge to the next chapter (storytelling) */
  bridge?: string
  /** “Aha” moment — interactive flip card per chapter */
  insight?: LevelContent
  nodes: NodePoint[]
  accent: string
  imageSrc?: string
  imageCaption?: string
}

export const INTRO_SECTION: ComputerSection = {
  id: 'intro',
  kicker: 'PROLOGUE · NEURAL GUIDE ONLINE',
  title: 'Descent into the Machine',
  lead: {
    beginner:
      'You are about to shrink down and walk through a real computer—not as a list of parts, but as a story. Scroll to follow power, thought, memory, pictures, storage, and the line that reaches the world.',
    intermediate:
      'Treat this page like a guided tour of the PC stack: platform wiring, power delivery, compute, memory hierarchy, parallelism, persistence, and I/O. Each chapter layers vocabulary onto the last.',
    advanced:
      'This is a systems narrative: buses and coherency, VRM transients, OoO cores and caches, bandwidth-bound GPU shaders, FTL flash translation, and NIC offload—presented as a single coherent descent.',
  },
  bridge: 'First stop: the motherboard—the map that lets every subsystem negotiate time and space.',
  insight: {
    beginner: 'You do not need to memorize chip names yet—just notice that every chapter is one “conversation” happening inside the case.',
    intermediate:
      'The narrative follows signal flow: reference *platform*, then *rails*, then the *hot* paths (CPU, DRAM, GPU), then *slow* persistence and *egress*.',
    advanced:
      'Treat each scroll act as one hop in a mental performance model: latency, bandwidth, coherency, and power—not isolated trivia.',
  },
  nodes: [],
  accent: '#22d3ee',
}

export const SECTIONS: ComputerSection[] = [
  {
    id: 'architecture',
    kicker: 'CHAPTER 01 · THE MOTHERBOARD',
    title: 'The Architecture',
    lead: {
      beginner:
        'Think of this as the city map. Everything connects here so parts can talk to each other.',
      intermediate:
        'The motherboard is the platform: traces, sockets, and chipset logic route power and packets between CPU, memory, storage, and peripherals.',
      advanced:
        'The grand central station. High-speed PCIe lanes and system buses sync the CPU, RAM, and peripherals with minimal latency.',
    },
    bridge: 'Power has to enter somewhere safe—follow the current to the supply.',
    nodes: [
      {
        id: 'bus',
        position: [-2, 1.5, 0],
        label: 'System Bus',
        detail: {
          beginner: 'Tiny roads for data to travel on.',
          intermediate: 'Logical pathways (address, data, control) that time-multiplex access to memory and devices.',
          advanced: 'Microscopic pathways passing gigatransfers of data at lightspeed.',
        },
      },
      {
        id: 'vr',
        position: [2, -1.5, 0],
        label: 'Voltage Regulators',
        detail: {
          beginner: 'Keeps the power safe so nothing burns out.',
          intermediate: 'Switching regulators near the CPU socket that convert 12V into precise core voltages.',
          advanced: 'VRMs (Voltage Regulator Modules) ensure the processor never gets fried by nanosecond power spikes.',
        },
      },
    ],
    accent: '#10b981',
    imageSrc: '/motherboard.svg',
    imageCaption: 'Platform topology — traces fan out like streets.',
    insight: {
      beginner: 'If the motherboard is a city, the CPU is not the mayor—it is the traffic cop deciding who speaks, and when.',
      intermediate:
        'Chipset and PCIe fan-out determine what the OS can talk to at line rate versus through slower embedded controllers.',
      advanced:
        'Topology constrains NUMA distance, DMA isolation, and DMI/PCIe bifurcation—your bottleneck often starts on the PCB.',
    },
  },
  {
    id: 'psu',
    kicker: 'CHAPTER 02 · POWER SUPPLY',
    title: 'The Beating Heart',
    lead: {
      beginner: 'It takes electricity from your wall and makes it safe for the computer to use.',
      intermediate:
        'AC from the wall is rectified, filtered, and regulated into the +12V, +5V, and +3.3V rails your components expect.',
      advanced:
        'Converts chaotic AC wall voltage into clean, regulated DC power trails with active power factor correction (PFC).',
    },
    bridge: 'With stable rails, the system can finally “think”—meet the CPU.',
    nodes: [
      {
        id: 'capacitor',
        position: [1, 1.5, 1],
        label: 'Capacitors',
        detail: {
          beginner: 'Tiny batteries that stop sudden shut downs.',
          intermediate: 'Bulk capacitance absorbs load steps when the GPU or CPU suddenly demands more current.',
          advanced: 'Stores bursts of energy to smooth ripple and prevent voltage droop during high loads.',
        },
      },
      {
        id: 'transformer',
        position: [-1.5, -1, 0],
        label: 'Transformer',
        detail: {
          beginner: 'Changes strong power into gentle power.',
          intermediate: 'High-frequency transformer stages in an LLC or forward converter topology chop and step voltage.',
          advanced: 'Steps down lethal 120V/240V AC into safe 12V, 5V, and 3.3V DC levels via high-frequency switching.',
        },
      },
    ],
    accent: '#f59e0b',
    insight: {
      beginner: 'Nothing “runs” without steady power—when games stutter, sometimes it is the wall, not the GPU.',
      intermediate:
        'Transient loads (CPU/GPU spikes) expose VRM response; 80 PLUS rating is efficiency, not voltage stability.',
      advanced:
        'Hold-up time, ripple, and OCP behavior matter more than wattage headroom for OC—brownouts show up as silent corruption or WHEA.',
    },
  },
  {
    id: 'cpu',
    kicker: 'CHAPTER 03 · CENTRAL PROCESSING',
    title: 'The Core Maestro',
    lead: {
      beginner: 'The brain of the computer. It thinks about everything and tells everyone else what to do.',
      intermediate:
        'The CPU fetches instructions from memory, executes them out-of-order when possible, and coordinates OS threads.',
      advanced:
        'The central arbiter. It fetches instructions, decodes them, and executes parallel operations across multiple hyper-threaded silicon cores.',
    },
    bridge: 'Brains need scratch space—next is the fast, forgetful desk: RAM.',
    nodes: [
      {
        id: 'alu',
        position: [1.5, 1.5, 1],
        label: 'ALU',
        detail: {
          beginner: 'The math wizard.',
          intermediate: 'Executes integer math and bitwise ops that higher-level code eventually compiles down to.',
          advanced: 'The Arithmetic Logic Unit handles all raw integer and bitwise mathematical operations natively.',
        },
      },
      {
        id: 'cache',
        position: [-1.5, -1.5, 1.5],
        label: 'L1 Cache',
        detail: {
          beginner: "Super fast sticky notes so the brain doesn't forget.",
          intermediate: 'Small SRAM very close to cores; misses push you outward to L2/L3 and then RAM.',
          advanced: 'SRAM etched directly on the die operating at core clock speed to feed the instruction pipeline.',
        },
      },
    ],
    accent: '#f43f5e',
    imageSrc: '/cpu.svg',
    imageCaption: 'Instruction flow — fetch, decode, execute, retire.',
    insight: {
      beginner: 'The CPU does not “know” things—it *executes* tiny steps insanely fast, guided by software you never see.',
      intermediate:
        'Branch prediction and OoO execution hide memory latency until your working set no longer fits cache.',
      advanced:
        'IPC × frequency is shorthand; uop caches, ROB depth, and memory-level parallelism are where microarch fights happen.',
    },
  },
  {
    id: 'ram',
    kicker: 'CHAPTER 04 · VOLATILE MEMORY',
    title: 'The RAM Grid',
    lead: {
      beginner: "Your computer's short term memory or desk space. Files here vanish when turned off!",
      intermediate:
        'DRAM provides byte-addressable working set pages; the OS swaps cold pages to disk when pressure rises.',
      advanced:
        'High-bandwidth volatile workspace directly addressed by the CPU. Operates dynamically, requiring constant electron refresh cycles.',
    },
    bridge: 'Some workloads are not about one fast thread—they are about thousands of tiny shaders.',
    nodes: [
      {
        id: 'bank',
        position: [1.5, 0.5, -1.5],
        label: 'Memory Bank',
        detail: {
          beginner: 'A stack of files kept close by.',
          intermediate: 'Rank and bank interleaving spreads access across chips for higher throughput.',
          advanced: 'Rows and columns of capacitors storing bits across interleaved DDR (Double Data Rate) channels.',
        },
      },
      {
        id: 'controller',
        position: [-1.5, 0, 1.5],
        label: 'Controller',
        detail: {
          beginner: 'Keeps the memory fresh so it is not lost.',
          intermediate: 'Issues timing constraints (tRCD, CAS latency) and refresh commands on a fixed schedule.',
          advanced:
            'The memory controller issues CAS and RAS signals to refresh the charge in the silicon transistors thousands of times a second.',
        },
      },
    ],
    accent: '#3b82f6',
    insight: {
      beginner: 'RAM is like a desk: huge files can exist, but only what is *on the desk* is instant to grab.',
      intermediate: 'Page faults and swap are the OS admitting the desk is full—you pay disk latency on every miss.',
      advanced:
        'Rowhammer and refresh rates remind us DRAM is analog charge in a digital costume; ECC is a reliability contract, not magic.',
    },
  },
  {
    id: 'gpu',
    kicker: 'CHAPTER 05 · GRAPHICS PROCESSING',
    title: 'The Parallel Matrix',
    lead: {
      beginner: 'The artist of the computer. It draws the pictures, videos, and games on your screen.',
      intermediate:
        'GPUs excel at SIMD: the same instruction over huge vectors—pixels, vertices, tensors, or CUDA/OpenCL kernels.',
      advanced:
        'A massively parallel multi-processor specialized in floating point math to render millions of shader vectors and ray-traced lighting pipelines simultaneously.',
    },
    bridge: 'What you render and compile has to live somewhere permanent—enter storage.',
    nodes: [
      {
        id: 'cuda',
        position: [1.2, 1.2, 0],
        label: 'Compute Cores',
        detail: {
          beginner: 'A team of tiny painters working together.',
          intermediate: 'Warps/wavefronts hide memory latency by switching when one batch stalls.',
          advanced: 'Thousands of simplified ALUs architected to run single-instruction multiple-data (SIMD) workloads.',
        },
      },
      {
        id: 'vram',
        position: [-1.5, -0.5, 0],
        label: 'VRAM',
        detail: {
          beginner: 'Memory just for pictures.',
          intermediate: 'High-bandwidth GDDR tied to the GPU for framebuffers and large texture atlases.',
          advanced: 'GDDR6X memory optimized for immense throughput to store 4K framebuffers and massive texture caches.',
        },
      },
    ],
    accent: '#8b5cf6',
    imageSrc: '/gpu.svg',
    imageCaption: 'Throughput — many simple workers in lockstep.',
    insight: {
      beginner: 'Games look smooth when thousands of simple jobs finish together—GPUs are a choir, not a soloist.',
      intermediate:
        'You are often bandwidth-bound: feeding shaders from VRAM matters as much as “how many cores” on paper.',
      advanced:
        'Occupancy, coalescing, and cache hierarchy on-GPU decide whether you are math-limited or waiting on texels.',
    },
  },
  {
    id: 'storage',
    kicker: 'CHAPTER 06 · PERMANENT STORAGE',
    title: 'The Deep Vault',
    lead: {
      beginner: 'The big filing cabinet. It keeps all your pictures, games, and files safe forever.',
      intermediate:
        'SSDs and HDDs sit off the memory bus; the OS pages data in through block I/O and filesystem caches.',
      advanced:
        'Non-volatile mass storage. Traps electrons in microscopic floating gates using quantum tunneling to preserve bit states infinitely.',
    },
    bridge: 'Locally you are fast—but the world is reached through a thin cable and a stack of protocols.',
    nodes: [
      {
        id: 'flash',
        position: [0, 1.8, 1],
        label: 'NAND Flash',
        detail: {
          beginner: 'Tiny boxes that trap information.',
          intermediate: 'Pages and blocks; erase is coarser than write, which shapes filesystem design.',
          advanced: 'Multi-layer 3D-stacked silicon capturing varying voltage levels to store multiple bits per cell (TLC/QLC).',
        },
      },
      {
        id: 'wear',
        position: [0, -1.8, -1],
        label: 'Wear Leveling',
        detail: {
          beginner: "Makes sure the drive doesn't break quickly.",
          intermediate: 'The FTL remaps logical LBAs so writes do not hammer the same physical cells.',
          advanced:
            'Microcontroller algorithm dynamically shifting write allocations across blocks globally to prolong the finite P/E cycle lifespan of flash memory.',
        },
      },
    ],
    accent: '#ec4899',
    insight: {
      beginner: 'Restarting clears RAM but not your drive—that is why “save your work” means writing to storage.',
      intermediate:
        'TRIM, over-provisioning, and wear leveling are invisible janitors keeping flash honest under write amplification.',
      advanced:
        'FTL indirection, read disturb, and erase units make SSDs feel simple at the LBA—until you benchmark queue depth and consistency.',
    },
  },
  {
    id: 'network',
    kicker: 'CHAPTER 07 · GLOBAL CONNECTIVITY',
    title: 'The Data Highway',
    lead: {
      beginner: 'How your computer talks to the internet and shares things with the world.',
      intermediate:
        'NICs frame Ethernet packets, checksum them, and DMA into RAM while the kernel handles the TCP/IP stack.',
      advanced:
        'The Network Interface Controller orchestrates local data frames into light pulses or radio waves traversing the global optical/copper backbone.',
    },
    bridge: 'You have crossed the stack—seal the journey with a quick knowledge check.',
    nodes: [
      {
        id: 'tcp',
        position: [2, 1, -2],
        label: 'TCP/IP',
        detail: {
          beginner: 'A mailman that delivers packages of data.',
          intermediate: 'Reliable streams built atop unreliable IP; congestion control reacts to packet loss.',
          advanced: 'A complex protocol suite managing handshakes, checksums, and routing of fragmented data packets over the WAN.',
        },
      },
      {
        id: 'fiber',
        position: [-2, -1, 2],
        label: 'Fiber Optics',
        detail: {
          beginner: 'Glass wires that shoot light lasers.',
          intermediate: 'Long-haul links multiplex many wavelengths on one strand for huge aggregate bitrate.',
          advanced: 'Total internal reflection propagating multiplexed photons beneath oceans at near the speed of light.',
        },
      },
    ],
    accent: '#06b6d4',
    insight: {
      beginner: 'The internet is not “in the air” for your PC—it is a wire, a card, and stacks of polite handshakes.',
      intermediate:
        'DMA lets the NIC write packets into RAM while the CPU does other work—until the kernel schedules the stack.',
      advanced:
        'Offload, RSS, and interrupt moderation are how we buy CPU back at line rate; latency still ends at physics.',
    },
  },
]

export type LearningLevel = 'beginner' | 'intermediate' | 'advanced'

export const LEVEL_LABELS: Record<LearningLevel, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
}

/** Sticky HUD labels (keep short for mobile) */
export const NAV_ITEMS: { id: string; short: string }[] = [
  { id: 'intro', short: 'Start' },
  { id: 'architecture', short: 'Board' },
  { id: 'psu', short: 'PSU' },
  { id: 'cpu', short: 'CPU' },
  { id: 'ram', short: 'RAM' },
  { id: 'gpu', short: 'GPU' },
  { id: 'storage', short: 'SSD' },
  { id: 'network', short: 'I/O' },
  { id: 'quiz', short: 'Quiz' },
]
