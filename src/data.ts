export const disciplines = ["Language", "Compiler", "AI tools", "Apps", "Data"] as const;
export type Discipline = (typeof disciplines)[number];

export interface Work {
  id: string;
  title: string;
  subtitle: string;
  discipline: Discipline;
  stack: string;
  summary: string;
  notes: string[];
  link?: string;
  site?: { label: string; url: string };
  /** A real logo from /public; otherwise a generated plate is drawn. */
  image?: string;
  snippet?: string;
}

const GH = "https://github.com/Serion89";

export const works: Work[] = [
  {
    id: "salivo",
    title: "Salivo",
    subtitle: "A systems language that compiles itself",
    discipline: "Language",
    stack: "Salivo · LLVM · Kiln",
    image: "salivo-logo.svg",
    summary:
      "A compiled language for CLIs, web backends, browser frontends and desktop games, with one standard library and one toolchain. Memory is owned and freed deterministically, with no garbage collector.",
    notes: [
      "The production compiler, Stage 3, is written in Salivo.",
      "Every change passes a three-generation bootstrap: C2 must equal C3, bit for bit.",
      "Standard library: HTTP/1.1 and HTTP/2 server, PostgreSQL, MySQL and SQLite drivers, reactive WebAssembly UI, OpenGL windows, a 2D game engine.",
      "Ships as a Windows SDK with installer, VS Code extension and language server.",
    ],
    link: `${GH}/Salivo`,
    site: { label: "salivo.pages.dev", url: "https://salivo.pages.dev" },
    snippet: `><salivo.std.core::{outln};

func main() -> int {
    let name = "Salivo";
    outln($"Hello from {name:upper}");
    return 0;
}`,
  },
  {
    id: "kiln",
    title: "Kiln",
    subtitle: "Salivo's own native backend, no LLVM",
    discipline: "Compiler",
    stack: "Salivo · x86-64",
    image: "kiln-logo.png",
    summary:
      "A code generator written from scratch that turns Salivo's SSA into machine code directly. It is measured program by program against the LLVM build of the same program.",
    notes: [
      "First or tied first in 6 of 14 benchmarks against C, Rust, Zig and Go.",
      "Hash table: 7.09 ms, ahead of Zig (8.29), Rust (10.54) and C (12.85).",
      "Matrix multiply 512x512: 8.90 ms in a 34 KB binary.",
      "Emits debug info: PDB on Windows, DWARF on Linux.",
    ],
    link: `${GH}/salivo-compiler`,
  },
  {
    id: "codeui",
    title: "CodeUI",
    subtitle: "The honest coding environment for computer labs",
    discipline: "Apps",
    stack: "Desktop IDE · Windows, Linux, macOS",
    image: "codeui-logo.png",
    summary:
      "A lightweight, Linux-first desktop IDE for college labs. Practical exams no longer force students back to Notepad or nano to prevent AI cheating.",
    notes: [
      "Syntax highlighting, project trees and an integrated terminal.",
      "No autocomplete, no code suggestions and no AI assistance, by design.",
      "Process supervision and isolation for lab-safe execution.",
      "Native installers: Windows, .deb, AppImage and macOS.",
    ],
    link: `${GH}/CodeUI`,
  },
  {
    id: "chef",
    title: "Head Chef",
    subtitle: "Claude at max efficiency",
    image: "headchef-logo.svg",
    discipline: "AI tools",
    stack: "Claude Code skill",
    summary:
      "A Claude Code skill where your model is the head chef: cheap Haiku reads, Sonnet builds, everyone talks terse. Built for Pro users and tight budgets.",
    notes: [
      "The head chef plans, reviews and does the final pass.",
      "Small models read and map; mid-tier models edit and build.",
    ],
    link: `${GH}/head-chef`,
  },
  {
    id: "hates",
    title: "Claude Hates You",
    subtitle: "Your project's biggest hater",
    discipline: "AI tools",
    stack: "Claude Code skill",
    summary: "A skill that turns Claude into a hostile reviewer that hunts every flaw it can find in a project, a decision or a proposal.",
    notes: ["Adversarial review, on purpose.", "Pairs with Head Chef for a build-then-break loop."],
    link: `${GH}/Claude-hates-you`,
  },
  {
    id: "gamevault",
    title: "GameVault",
    subtitle: "A 3D game collection manager",
    discipline: "Apps",
    stack: "React · Electron · Capacitor",
    summary: "A premium game library with infinite 3D scrolling that syncs between PC and mobile.",
    notes: ["One codebase for desktop (Electron) and phone (Capacitor).", "Infinite 3D scroll through the collection."],
    link: `${GH}/GameVault`,
  },
  {
    id: "corpus",
    title: "Salivo AI Corpus",
    subtitle: "Verified code for training models",
    discipline: "Data",
    stack: "Python · Salivo",
    summary: "Verified Salivo (.sal) code and datasets for training and fine-tuning language models on a new language.",
    notes: ["Every sample is checked by the compiler before it goes in."],
    link: `${GH}/salivo-ai-corpus`,
  },
];

/** The compiler pipeline, shown in the pinned scroll section. */
export const pipeline = [
  { name: "Lexer", path: "compiler/stage3/lexer.sal", text: "Source text becomes tokens: the >< import operator, $\"...\" templates, 1_000_000 literals." },
  { name: "Pratt parser", path: "compiler/stage3/parser.sal", text: "Tokens become a syntax tree. Precedence climbing handles postfix ? and :upper converters." },
  { name: "Semantic analysis", path: "compiler/stage3/semantic.sal", text: "Types, scopes and ownership. String literals coerce to StrSlice or String where needed." },
  { name: "HIR", path: "compiler/stage3/hir.sal", text: "The tree is lowered to a simpler form. ? becomes an early return; Drop calls are placed at scope exits." },
  { name: "SSA optimizer", path: "compiler/stage3/ssa.sal", text: "Constant propagation, value numbering, loop-invariant motion and dead-code removal over the whole program." },
  { name: "LLVM or Kiln", path: "--backend llvm | kiln", text: "The same SSA goes to LLVM, or to Kiln, Salivo's own backend, which writes x86-64 directly." },
  { name: "Binary", path: "app.exe · app.wasm", text: "A native executable of a few dozen KB, or WebAssembly for the browser." },
];

/** From BENCHMARKS.md, measured 2026-12-06, Windows x86-64. Compute time, lower is better. */
export const benchmarks = [
  {
    name: "Hash table",
    detail: "500,000 inserts and lookups, same algorithm in every language",
    rows: [
      ["Salivo · Kiln", 7.09],
      ["Salivo · LLVM", 7.63],
      ["Zig 0.13", 8.29],
      ["Rust 1.93", 10.54],
      ["C (Clang 16)", 12.85],
      ["Go 1.22", 14.3],
    ] as [string, number][],
  },
  {
    name: "Matrix multiply",
    detail: "512x512 doubles, triple loop",
    rows: [
      ["Salivo · Kiln", 8.9],
      ["Salivo · LLVM", 9.03],
      ["C (Clang 16)", 9.31],
      ["Rust 1.93", 9.54],
      ["Zig 0.13", 9.67],
      ["Go 1.22", 41.22],
    ] as [string, number][],
  },
];

/** Lower-case and strip accents, so "cafe" finds "café". */
export function fold(text: string): string {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

export function matches(work: Work, query: string): boolean {
  const q = fold(query.trim());
  if (!q) return true;
  return fold([work.title, work.subtitle, work.summary, work.discipline, work.stack, ...work.notes].join(" ")).includes(q);
}

/** Skills by area. `ids` name the works that show each skill; empty means shown by this site or the toolchain only. */
export const skills: { area: string; shown: string; items: { name: string; ids: string[] }[] }[] = [
  {
    area: "Languages",
    shown: "Shown in Salivo, salivo-compiler, this site, GameVault and the AI Corpus.",
    items: [
      { name: "Salivo", ids: ["salivo", "kiln", "corpus"] },
      { name: "Rust", ids: ["salivo"] },
      { name: "TypeScript", ids: [] },
      { name: "JavaScript", ids: ["gamevault"] },
      { name: "Python", ids: ["corpus"] },
      { name: "C", ids: ["salivo"] },
      { name: "PowerShell", ids: ["salivo"] },
    ],
  },
  {
    area: "Compilers",
    shown: "Shown in Salivo Stage 3 and Kiln.",
    items: [
      { name: "Lexing and Pratt parsing", ids: ["salivo"] },
      { name: "Type and ownership analysis", ids: ["salivo"] },
      { name: "SSA optimization", ids: ["salivo", "kiln"] },
      { name: "x86-64 code generation", ids: ["kiln"] },
      { name: "Self-hosting bootstrap", ids: ["salivo"] },
      { name: "PDB and DWARF debug info", ids: ["kiln"] },
    ],
  },
  {
    area: "Systems",
    shown: "Shown in Salivo and its benchmark suite.",
    items: [
      { name: "Memory without a GC", ids: ["salivo"] },
      { name: "Runtime in C", ids: ["salivo"] },
      { name: "WebAssembly", ids: ["salivo"] },
      { name: "Benchmarking", ids: ["salivo", "kiln"] },
    ],
  },
  {
    area: "Tooling",
    shown: "Shown in the Salivo SDK and spm.",
    items: [
      { name: "Language server", ids: ["salivo"] },
      { name: "VS Code extension", ids: ["salivo"] },
      { name: "Package manager", ids: ["salivo"] },
      { name: "Installers and winget", ids: ["salivo", "codeui"] },
      { name: "CI", ids: ["salivo"] },
    ],
  },
  {
    area: "Frontend and apps",
    shown: "Shown in this site, GameVault and CodeUI.",
    items: [
      { name: "React", ids: ["gamevault"] },
      { name: "Vite", ids: [] },
      { name: "Tailwind", ids: [] },
      { name: "Motion", ids: [] },
      { name: "Electron", ids: ["gamevault"] },
      { name: "Capacitor", ids: ["gamevault"] },
      { name: "Desktop IDE", ids: ["codeui"] },
    ],
  },
  {
    area: "AI",
    shown: "Shown in Head Chef, Claude Hates You and the AI Corpus.",
    items: [
      { name: "Claude Code skills", ids: ["chef", "hates"] },
      { name: "Multi-agent workflows", ids: ["chef"] },
      { name: "Training datasets", ids: ["corpus"] },
    ],
  },
];

export const contact = {
  email: "serionkasmorv@gmail.com",
  github: GH,
  availability: "Available for freelance projects and full-time roles",
};

export const liveSites = [
  {
    title: "Salivo Ecosystem",
    host: "demosalivoeco.pages.dev",
    url: "https://demosalivoeco.pages.dev",
    detail: "Interactive 3D showcase of the seven Salivo systems: language, Kiln backend, Kasiel VCS, Siara forge, Cieri LLM, Csotic IDE, and Sasila OS.",
  },
  {
    title: "Download Salivo",
    host: "salivo.pages.dev",
    url: "https://salivo.pages.dev",
    detail: "Official SDK download site, written in Salivo itself and compiled to WebAssembly.",
  },
] as const;
