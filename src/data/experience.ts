export type Experience = {
  organization: string;
  role: string;
  kind: "Research" | "Internship" | "Fellowship";
  dates: string;
  location?: string;
  details: string[];
  technologies?: string[];
};

export const experience: Experience[] = [
  {
    organization: "Sherwood Lab, UC Santa Barbara",
    role: "Undergraduate Researcher",
    kind: "Research",
    dates: "Sept. 2026 – Present",
    location: "Santa Barbara, CA",
    details: [
      "Led trace-driven experiments in Accel-Sim 2.0 to study how GPU L2 cache capacity and allocation policies affect simulated cycles and DRAM traffic for matrix multiplication (GEMM) workloads used in artificial intelligence (AI) and machine learning (ML).",
      "Built simulator instrumentation in C++ and Python analysis tools to reconstruct cache-line lifetimes and measure sector reuse and evictions.",
      "Developed a trace-derived model of per-operand memory traffic and verified its counts against simulator counters. Used native regression fixtures to test data visibility and confirm that validation rejected corrupted evidence.",
    ],
    technologies: ["C++", "Python", "Accel-Sim 2.0", "GPU architecture", "Linux"],
  },
  {
    organization: "PLAXCO Lab",
    role: "Undergraduate Researcher",
    kind: "Research",
    dates: "Aug. 2025 – Present",
    location: "Santa Barbara, CA",
    details: [
      "Processed 44 electrochemical exports spanning 11 datasets, two electrodes, and two methods with Python, converting potentiostat outputs into concentration metrics and plots.",
      "Built injection-aware two-compartment fitting with Python/SciPy, multistart optimization, and optional nonnegative fitted initial states. Produced exploratory fits for 7 of 11 experiments.",
      "Reduced the main SACMES Python module from 5,268 to 4,834 lines and verified the refactor with 8 passing regression comparisons.",
    ],
    technologies: ["Python", "NumPy", "pandas", "SciPy"],
  },
  {
    organization: "Stealth Startup",
    role: "Technology Intern",
    kind: "Internship",
    dates: "June 2026 – Sept. 2026",
    location: "San Jose, CA",
    details: [
      "Built a Python computer vision pipeline with Roboflow, Segment Anything, and depth estimation to detect vegetation near cellular infrastructure for wildfire-risk screening.",
    ],
    technologies: ["Python", "Roboflow", "Depth Estimation", "Segment Anything"],
  },
  {
    organization: "Handshake AI Fellowship",
    role: "AI Evaluation Fellow",
    kind: "Fellowship",
    dates: "Jan. 2026 – Present",
    location: "Remote",
    details: [
      "Completed 200+ rubric-based evaluations of AI-generated image edits, assessing realism and coherence.",
      "Wrote structured justifications to support consistent model-quality assessments.",
    ],
  },
];
