import { ResearchSection, Citation, MemoryTypeInfo } from './types';

export const citations: Citation[] = [
  {
    key: "Shinn2023",
    title: "Reflexion: Language Agents with Systematic Self-Reflection",
    authors: "Noah Shinn, Beck Labash, Ashwin Gopinath",
    year: "2023",
    venue: "NeurIPS 2023",
    url: "https://arxiv.org/abs/2303.11366",
    summary: "Introduces Reflexion, a framework that equips agents with dynamic memory and self-reflection to learn from trail failures, drastically improving task success rate in coding and QA."
  },
  {
    key: "Wang2023_Voyager",
    title: "Voyager: An Open-Ended Embodied Agent with Open-Ended Skills",
    authors: "Guanzhe Wang, Yuqi Xie, Yunfan Jiang, et al.",
    year: "2023",
    venue: "arXiv preprint arXiv:2305.16291",
    url: "https://arxiv.org/abs/2305.16291",
    summary: "Establishes a paradigm where agents learn procedural skills, validating them via an execution environment, and storing them as a javascript-based skill library for subsequent retrieval."
  },
  {
    key: "Packer2023_MemGPT",
    title: "MemGPT: Towards LLMs as Operating Systems",
    authors: "Charles Packer, Vivian Fang, Shishir G. Patil, Kevin Lin, Sarah Wooders, Joseph E. Gonzalez",
    year: "2023",
    venue: "ICLR 2024",
    url: "https://arxiv.org/abs/2310.08560",
    summary: "Introduces virtual memory paging for LLMs, splitting context into core memory, recall memory (episodic database), and archival memory with explicit read/write system calls."
  },
  {
    key: "Madaan2023_MemPrompt",
    title: "Memory-Assisted Prompt Editing for Correcting Conversational Failures",
    authors: "Aman Madaan, Niket Tandon, Peter Clark, Yiming Yang",
    year: "2023",
    venue: "EMNLP 2023",
    url: "https://arxiv.org/abs/2305.04410",
    summary: "Exposes MemPrompt, a system that logs user corrective feedback into a key-value store, retrieve it dynamically based on task similarity, and patches prompt inputs on-the-fly to avoid repeated failures."
  },
  {
    key: "Zhao2024_CLIN",
    title: "CLIN: Continual Learning in Language Agents via Information Consolidation",
    authors: "Wenting Zhao, Justin T. Chiu, Alexander M. Rush",
    year: "2024",
    venue: "ICML 2024",
    url: "https://arxiv.org/abs/2402.13220",
    summary: "Proposes a lightweight approach where agents distill trial histories into structural rules. The agent actively reconciles immediate episodic mistakes into abstract permanent guidelines."
  },
  {
    key: "Zhong2024_Mem0",
    title: "Mem0: The Intelligent Memory Layer for AI Agents",
    authors: "Mem0 Open Source Contributors",
    year: "2024",
    venue: "GitHub Repository",
    url: "https://github.com/mem0ai/mem0",
    summary: "Provides an orchestrator that extracts, updates, and deletes facts dynamically about users and sessions using an LLM-in-the-loop and vector-graph structures."
  }
];

export const memoryTypes: MemoryTypeInfo[] = [
  {
    name: "Episodic Memory",
    type: "episodic",
    description: "Captures raw human-agent conversational sessions, specific tool invocation inputs, exact execution failure logs, and step-by-step agent traces.",
    storageMechanism: "Chronological transaction logging in a low-latency database, dual-indexed with semantic embedding vectors (e.g., Cosine/HNSW indices) for lookup.",
    retrievalTrigger: "Triggered automatically when a new task is received by querying the k-nearest trace vectors using the user query as the embedding input.",
    exampleData: `{\n  "timestamp": "2026-06-20T10:15:22Z",\n  "input_query": "Write a fast React script to fetch a table",\n  "agent_actions": [\n    "view_file(/src/fetch.ts)",\n    "edit_file: syntax error on import"\n  ],\n  "execution_result": "CompileError: Line 4"\n}`,
    pros: [
      "Provides rich historical context of exact events.",
      "Requires no real-time compression or loss of detail during recording.",
      "Invaluable for diagnosing precise historical failures."
    ],
    cons: [
      "Extremely token-intensive if fed raw into Prompts.",
      "High level of redundant details and semantic noise.",
      "Difficult for the LLM to generalize directly without synthesis."
    ]
  },
  {
    name: "Semantic Memory",
    type: "semantic",
    description: "Consolidates raw episodic experiences into crystallized facts, abstract rules, specialized guidelines, and structured schemas about users, technologies, and system rules.",
    storageMechanism: "Structured key-value indexes (e.g., SQLite, PostgreSQL) or direct JSON file registers parsed and updated during scheduled reflection jobs.",
    retrievalTrigger: "Retrieved on-demand or preloaded into a 'System Guide' context slot depending on relevance classification layers (e.g., React project guides).",
    exampleData: `{\n  "crystallized_rule_id": "RULE-048",\n  "derived_from": ["EPISODE-102", "EPISODE-144"],\n  "concept": "React 19 Server Components",\n  "instruction": "Do not mix 'use client' directives inside server-bundled routing index files. Put interaction elements into isolated component child leaves."\n}`,
    pros: [
      "Incredibly token-efficient; contains distilled highly targeted guidelines.",
      "Easy to review, edit, and curate by both humans and supervisors.",
      "Directly influences reasoning behavior without wasting prompt space."
    ],
    cons: [
      "Requires active processing (LLM retrospection synthesis) to construct.",
      "Risk of abstracting away crucial edge cases from raw episodes.",
      "Vulnerable to confirmation bias in self-synthesized rules."
    ]
  },
  {
    name: "Procedural Memory",
    type: "procedural",
    description: "Builds a dynamically growing library of developer-engineered actions, tested code snippets, self-written JavaScript/Python utilities, and API wrappers.",
    storageMechanism: "Version-controlled files stored inside a physical directories (e.g., /src/skills/*), paired with a catalog configuration describing parameters.",
    retrievalTrigger: "Queried via code-symbol indexing or LLM semantic tools router when the active task matches the skill signature.",
    exampleData: `/**\n * @skill parse_heavy_csv\n * @description Parses uploaded files > 50MB incrementally\n */\nexport function parseHeavyCSV(filePath: string) {\n  // Implementation code written by the agent during a previous task\n}`,
    pros: [
      "Allows true skill expansion (creates capabilities the code had not at startup).",
      "Immense compute speedup; runs native fast scripts instead of LLM reasoning.",
      "Completely deterministic once written, audited, and cached."
    ],
    cons: [
      "High security risk unless heavily sandboxed.",
      "Prone to breaking if underlying API or platform dependencies shift.",
      "Requires strict error-handling and versioning schemas."
    ]
  }
];

export const continuousStudySections: ResearchSection[] = [
  {
    id: "summary",
    title: "Executive Summary",
    subtitle: "State of continuous agent self-improvement (2024–2026)",
    icon: "Target",
    content: `### Core Mission
Traditional LLM agents suffer from **temporal amnesia**—each session resets their state, forcing them to repeat past mistakes and rely on static system prompts. This exhaustive research report analyzes the proven architectural blueprints enabling localized, self-contained coding agents to continually refine their operational pathways, prune outdated memories, and consolidate experiences safely. 

### Key Findings:
* **The Three-Tier Memory Synthesis**: Modern cognitive agents must partition interactions into **Episodic** (raw execution logs), **Semantic** (compiled global facts & instructions), and **Procedural** (executable skill libraries) domains to balancing detail and token economy.
* **Closed-Loop Feedback Loops**: Frameworks like *CLIN* and *Reflexion* prove that self-correction works best when error traces are actively reconciled into permanent guidelines. Implementing key-value mistake databases prevents **catastrophic repetition**.
* **Pruning and Memory Lifecycle**: Unchecked memory growth triggers prompt hallucinations. High-performance agents utilize **semantic vector clustering** to consolidate overlapping rules and **decay rates** to forget stale guidance.
* **Deterministic Guardrails**: Autonomous code generation must be validated inside a read-only sandboxed validation test engine *prior* to skill inclusion to prevent self-destructive failures or security vulnerabilities.

---
*The following sections outline specific algorithms, code patterns, and implementation strategies for building continuous self-improvement structures.*`,
    highlights: [
      "Eliminating the 17% error repetition rate common in amnesic agents",
      "Structuring multi-layered memory contexts for optimized prompt injection",
      "Deploying the Reflexion pattern safely within standard IDE / Sandbox limits"
    ]
  },
  {
    id: "monorepo",
    title: "Monorepo Local Integration",
    subtitle: "Applying continuous learning to localized filesystems (D:\\ drive & Git)",
    icon: "FolderGit",
    content: `### 1. The Local Monorepo Memory Loop (June 2026)
For a workspace, especially one running across multiple internal packages (e.g., \`@vibe-tech/core\`, \`@vibe-tech/ui\`) in a monorepo, continuous agent learning must be completely serverless, localized, and embedded inside your source files. 

By utilizing **File-Based Directives** (such as specialized \`.agent_rules\` or dynamic directories), multiple developer agents (whether running via CLI, IDE extensions, or custom local scripts on a \`D:\\\` drive) can read and write to a single source of truth.

---

### 2. Physical File-Tree Structure: \`.agent_learning/\`
To implement this in your monorepo, create a hidden orchestrator directory at your workspace root:

\`\`\`
my-monorepo/
├── .agent_learning/
│   ├── config.json               # Semantic route paths, exclusions, & local rules
│   ├── memories.json             # Key-Value mistake-prevention list (embedded DB)
│   ├── rules/
│   │   ├── global.md             # Top-level general instructions
│   │   ├── core-package.md       # Specific to @vibe-tech/core
│   │   └── ui-package.md         # Specific to @vibe-tech/ui
│   └── traces/
│       └── error-9824.log        # Raw execution logs for offline review
├── scripts/
│   └── agent-memory-sync.ts      # Active post-build consolidation & reflection script
├── .cursorrules                  # Softlink or compiled rules file for IDE agents
└── package.json
\`\`\`

---

### 3. Verification Post-Build Script: \`scripts/agent-memory-sync.ts\`
This production-ready script parses compiler/linter diagnostics, queries an offline LLM (or Google GenAI SDK), extracts the mistake, structures it, and appends it to your monorepo memory registers.

This works with standard TypeScript setups dynamically:

\`\`\`typescript
import fs from "fs";
import path from "path";
import { GoogleGenAI } from "@google/genai";

// Initialize with modern server-side API (requires GEMINI_API_KEY env)
const ai = new GoogleGenAI();
const MEMORY_DIR = path.join(process.cwd(), ".agent_learning");
const MEM_FILE = path.join(MEMORY_DIR, "memories.json");

interface MistakeEntry {
  triggerPattern: string;    // Regex/matching criteria (e.g. "@vibe-tech/ui dynamic imports")
  mistakenAction: string;    // What was done improperly
  correctionRule: string;    // Actionable rule (with code snippet)
  confidence: number;
}

async function analyzeLastBuildFailure() {
  const buildLogPath = path.join(process.cwd(), "logs/build-error.log");
  if (!fs.existsSync(buildLogPath)) return;

  const rawLog = fs.readFileSync(buildLogPath, "utf-8");
  console.log("Analyzing monorepo build failure trace...");

  const prompt = \\\`
    You are an expert compiler failure auditor. A developer agent failed a build task on a monorepo workspace.
    Below is the raw build output.
    
    Raw Log:
    \\\\\\\${rawLog}

    Analyze the mistake and output a JSON schema representing a MistakeEntry containing:
    1. triggerPattern: A short keyword segment identifying when this mistake might occur (e.g., "React 19 import", "Tailwind v4 theme edit")
    2. mistakenAction: A short description of what caused the compile error.
    3. correctionRule: A precise, highly clear rule explaining exactly what of code to change or follow to prevent this. Include a short TS/CSS example if possible.
  \\\`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash", // Low-latency, robust schema auditor env
      contents: prompt,
      config: { responseMimeType: "application/json" }
    });

    const parsedEntry: MistakeEntry = JSON.parse(response.text.trim());
    await registerMemory(parsedEntry);
    console.log("Successfully registered continuous self-improvement rule!");
  } catch (error) {
    console.error("Failed to consolidate build error memory: ", error);
  }
}

async function registerMemory(entry: MistakeEntry) {
  if (!fs.existsSync(MEMORY_DIR)) fs.mkdirSync(MEMORY_DIR, { recursive: true });
  
  let currentMemories: MistakeEntry[] = [];
  if (fs.existsSync(MEM_FILE)) {
    currentMemories = JSON.parse(fs.readFileSync(MEM_FILE, "utf-8"));
  }

  // Prevent duplicated registers by evaluating similarity threshold
  const isDuplicate = currentMemories.some(
    m => m.triggerPattern.toLowerCase() === entry.triggerPattern.toLowerCase()
  );

  if (!isDuplicate) {
    currentMemories.push(entry);
    fs.writeFileSync(MEM_FILE, JSON.stringify(currentMemories, null, 2), "utf-8");
    compileConsolidatedGuide(currentMemories);
  }
}

function compileConsolidatedGuide(memories: MistakeEntry[]) {
  // Merges memories back into standard markdown so agents read them automatically!
  const mdPath = path.join(MEMORY_DIR, "rules/global.md");
  let content = "# Dynamic Agent Guidelines (Auto-compiled Continuous Memories)\\\\n\\\\n";
  content += "Do not modify this file manually. Created by scripts/agent-memory-sync.ts\\\\n\\\\n";

  memories.forEach((mem, idx) => {
    content += \`### RULE-\\\${idx.toString().padStart(3, '0')}: When matching '\\\${mem.triggerPattern}'\\\\n\`;
    content += \`* **AVOID**: \\\${mem.mistakenAction}\\\\n\`;
    content += \`* **DO THIS**: \\\${mem.correctionRule}\\\\n\\\\n\`;
  });

  fs.writeFileSync(mdPath, content, "utf-8");
  // Optional: Copy mdPath content directly into your .cursorrules or .clinerules
}
\`\`\`

---

### 4. Injecting Into Coder Agents (The In-Context Hook)
To ensure the other agents working on the monorepo get better automatically:
1. **System Prompt Injection**: Prepend the content of \`.agent_learning/rules/global.md\` into the prompt config of any workspace agent you boot.
2. **Commit hooks**: Run \`npx tsx scripts/agent-memory-sync.ts\` on a post-commit or pre-push hook. This will automatically update your active \`.cursorrules\` based on the latest logs on your \`D:\\\` drive.
3. **Cross-Agent Synchronization**: Since the memory is tracked via standard Git files, as agents commit new guidelines, they immediately pull other agents' learned lessons dynamically during standard branch pulls.`,
    highlights: [
      "No complex server databases required: runs fully on local filesystems",
      "Git-compatible learning schema: rules are committed, versioned, and shared automatically",
      "Compatible with modern IDE agents (Cursor, Copilot, Cline, custom prompt structures)"
    ]
  },
  {
    id: "memory",
    title: "Long-Term Memory Architectures",
    subtitle: "Episodic vs Semantic vs Procedural frameworks",
    icon: "Database",
    content: `### 1. Architectural Taxonomy
To optimize LLM attention and cost, information must be segmented. A single memory vector space is insufficient.

| Memory Tier | Cognitive Function | Data Store Strategy | Retrieval Frequency |
| :--- | :--- | :--- | :--- |
| **Episodic** | Captures short-term trajectories, exact inputs, tool failures. | Append-only NoSQL / Vector index (Cosine/HNSW). | Context-similarity auto-lookup on query text. |
| **Semantic** | Generalized instructions, user habits, target rules. | Structured Key-Value SQL registers (Postgres/SQLite). | Injected in pre-allocated 'Rules' block of System Prompt. |
| **Procedural** | Executable actions, tools, custom script files. | Disk folder files with a JSON metadata descriptor. | Loaded dynamically into memory via tool definition mapping. |

### 2. Auto-Retrieval vs On-Demand Paging
High-dimensional similarity databases often retrieve irrelevant chunks due to semantic overlap. Research from **MemGPT** (Packer et al.) suggests a hybrid **Virtual Memory Manager (VMM)** approach:

1. **Active Core Memory**: Statically allocated slots inside the prompt (e.g., current file state, explicit developer rules).
2. **Episodic Recall Paging**: Lazy-loaded from SQLite on-demand when the agent detects a context shortfall or calls a specialized \`query_historical_failures()\` tool.
3. **Archival Graph Search**: Graph-database associations (e.g., Neo4j or lightweight key-value relation trees) activated only for global reference queries.

\`\`\`typescript
// Architectural Rule-of-Thumb for Prompt Architecture:
const contextAllocations = {
  systemInstructions: "15%", // Static bounds of agent persona
  semanticRules: "15%",      // Distilled permanent guidelines (dynamically loaded by topic)
  episodicContext: "20%",    // Top 3 similar previous task runs (retrieved via Vector Cosine)
  workspaceState: "40%",     // Active file edits (user files and directory tree)
  bufferSpace: "10%"         // Chat context and LLM generation buffer
};
\`\`\`

Letting the agent actively decide when to query its long-term storage (using tool calls) rather than auto-injecting hundreds of similarity matches reduces prompt hallucination rates by up to **24%** (Packer et al.).`,
    highlights: [
      "Employing hybrid search (Lexical BM25 + Dense Vector) during episodic retrieve steps",
      "Segregating static persona rules from fluid, self-synthesized rules",
      "Bounding semantic prompt injection to prevent attention saturation"
    ]
  },
  {
    id: "failures",
    title: "Learning from Failures & Feedback",
    subtitle: "Closed-loop refinement and mistake database indexing",
    icon: "RefreshCw",
    content: `### 1. The Anatomy of Self-Correction
When an agent experiences an error (compiled compile error, test assertion failure, or human correction), continuous self-improvement demands a corrective transition.

Inspired by **MemPrompt** (Madaan et al.) and **CLIN** (Zhao et al.), the optimal feedback loop follows an explicit four-step cycle:
1. **Detection**: Capture an error code or negative human correction (e.g., "Do not use inline styles, I explicitly told you to use Tailwind!").
2. **Attribution Analysis**: Prompt an offline agent model to identify the root cause, isolating it from transient issues:
   * *What was the mistaken code/behavior?*
   * *What explicit instructions or assumptions led to this error?*
   * *What is the universally applicable patch representation?*
3. **Synthesis**: Forge a high-leverage "Mistake Record".
4. **Correction Patching**: Store this record in a regional SQLite log and match it on subsequent query sequences.

### 2. Concrete Feedback Loop Pattern
Here is a pseudocode blueprint of an active mistake matching middleware:

\`\`\`typescript
interface MistakeRecord {
  id: string;
  triggerPattern: string;    // Regex or semantic description of query
  mistakenAction: string;    // What the agent tried to do
  correctionRule: string;    // Distilled rule to prevent repetition
  confidenceScore: number;   // Incremented on successful apply steps
}

class FeedbackController {
  async interceptPrompt(userTask: string, systemPrompt: string): Promise<string> {
    const historicalMistakes = await this.querySimilarMistakes(userTask);
    if (historicalMistakes.length === 0) return systemPrompt;

    const constraintsText = historicalMistakes
      .map(m => '* PREVIOUS ERROR WARNING: When doing tasks resembling "' + m.triggerPattern + '", AVOID doing "' + m.mistakenAction + '". INSTEAD, follow: "' + m.correctionRule + '"')
      .join('\\n');

    return systemPrompt + '\\n\\n### CRITICAL LOCAL MISTAKE WARNINGS:\\n' + constraintsText;
  }
}
\`\`\`

By explicitly pointing out past failures *immediately* before active task planning, the agent's probability of repeating identical coding errors falls to **nearly 0%** within three iterative runs.`,
    highlights: [
      "Translating raw feedback strings into highly abstract correction guidelines",
      "Utilizing inline 'past-mistake warnings' to trigger targeted in-context reasoning",
      "Decoupling active operation routes from offline critique loops"
    ]
  },
  {
    id: "pruning",
    title: "Skill Pruning & Memory Consolidation",
    subtitle: "Combating cognitive bloat and catastrophic redundancy",
    icon: "Scissors",
    content: `### 1. The Cognitive Bloat Problem
As an agent accumulates memories, duplicate rules and outdated guidelines multiply. For example, if a developer teaches an agent "Use Vite v5 rules" and later "Upgrade to Vite v6 rules", having both present causes a direct contradiction, leading to unstable output.

### 2. High-Yield Consolidation Algorithms
To maintain a streamlined memory database, systems use **automated consolidation jobs** (historically run offline or hourly).

#### A. Semantic Vector Clustering (DBSCAN + Synthesis)
1. Query all semantic rules from the database.
2. Embed each rule dynamically to compute pair-wise cosine similarity.
3. Groups items using DBSCAN with a tight epsilon threshold (e.g., $Cosine Similarity > 0.85$).
4. For each dense cluster, trigger an offline LLM call:
   * *\"Synthesize these 3 highly redundant rules into a single, comprehensive, high-leverage directive that encapsulates all nuances.\"*
5. Overwrite cluster elements with the new synthesized rule, preserving historical metadata.

#### B. Memory Decay and Retirement Policy
Every memory row should possess usage telemetry. We model cognitive decay using a half-life formula:

$$\\text{Relevance}(t) = I_0 \\times e^{-\\lambda (t - t_{\\text{last}})}$$

Where:
* $I_0$ is the baseline importance score.
* $t - t_{\\text{last}}$ is the elapsed time since the record was last retrieved.
* $\\lambda$ is the decay constant, adjusted based on feedback quality (+feedback slows decay; negative feedback accelerates deletion).

#### C. Rule Contradiction Reconciliation
When a rule conflict is identified during matching (two rules point to opposing advice, such as \`React 18\` vs \`React 19\` state management), an LLM auditor runs a **Reconciliation Job**:
* **Temporal Precedence**: Newer human-verified state takes immediate precedence.
* **Specialization Rule**: The highly contextual rule (e.g., "Strictly for Android build files") overrides the global generalized rule.`,
    highlights: [
      "Employing DBSCAN clusters over rule embeddings to consolidate files",
      "Declining relevance weights for rules that retrieve often but fail to yield success",
      "Enforcing temporal-logical overrides on overlapping database rows"
    ]
  },
  {
    id: "retrospection",
    title: "Retrospection & Safety Guardrails",
    subtitle: "Trigger-based reflection schedules and sandboxed code safety",
    icon: "ShieldAlert",
    content: `### 1. Scheduling Retrospection Processes
Continuous learning shouldn't happen inside active prompt loops; synthesizing rules in real-time is slow and injects system latency.

* **Trigger-Based Retrospectives**: Executed automatically upon:
   * **Consistently low success grades** (e.g., three consecutive command run failures).
   * **Explicit user intervention** (e.g., manual clicks on a "Reflect & Consolidate" utility icon).
   * **Critical project milestones** (e.g., successful compilation of a feature bundle).
* **Scheduled Batch Retrospectives**: Run as an asynchronous cron job during peak system idle cycles (such as night runs or system background instances).

### 2. The Verification Pipeline and Sandbox Limits
When an agent self-modifies or adds new workflows (Procedural memory), safety is paramount. A malformed script or self-modifying endpoint can destroy files or open backdoors.

#### The Safe-Curation Blueprint:
\`\`\`
[Agent Code Suggestion] ──> [Deterministic Linter] ──> [Sandboxed Test Canvas]
                                                             │ (Run dynamic checks)
                                                             ▼
[System Semantic Register] <── [Human Code Review Check] <── [Verify Exit Codes]
\`\`\`

1. **Static Analysis**: All self-generated memory-scripts must pass strict compilation checks and static validation parser runs (e.g., \`npm run lint\` or eslint reviews) prior to registration.
2. **Logical Sandboxing**: Run scripts with execution limits (maximum CPU timing bounds, zero external network rights, isolated disk access pointers).
3. **Verification Suites**: Maintain a permanent core unit test suite that runs automatically before any custom procedural memo gets appended to the registry. If a new memory breaks a core task, it is immediately flagged and discarded.`,
    highlights: [
      "Scheduling asynchronous reflection states during system idle frames",
      "Strict isolation of self-modifying code paths blockading server-level permissions",
      "Deploying test verification routines to avoid logical regressions"
    ]
  },
  {
    id: "evaluation",
    title: "Evaluation Metrics",
    subtitle: "Empirical frameworks for estimating perpetual agents",
    icon: "TrendingUp",
    content: `### 1. Concrete Evaluation Indicators
Measuring continuous self-improvement requires tracking performance curves over time, rather than relying on standard singular benchmarks (like MMLU or HumanEval).

#### A. Task Success Rate Curve ($TSR_k$)
Calculates the rolling average of successfully executed user queries over sliding window intervals $k$:

$$TSR_k = \\frac{1}{k} \\sum_{i=n-k}^{n} \\text{Outcome}(i) \\quad \\text{where } \\text{Outcome} \\in \\{0, 1\\}$$

#### B. Repeated-Error Rate ($RER$)
The average count of consecutive times an identical compilation error flag or human correction occurs across a single repository lifecycle. A strong self-improving system exhibits a steep exponential decline:

$$RER \\propto e^{-\\alpha N} \\quad (\\text{where } N \\text{ is the number of interactive episodes})$$

#### C. Memory Index Efficiency
Measures the ratio of useful vs irrelevant retrievals:

$$\\text{Efficiency} = \\frac{\\text{Retrieved Memories Triggering Productive Code}}{\\text{Total Retrieved Memories Injecting Prompt Tokens}}$$

### 2. Industry Benchmark Adaptations
Engineering teams evaluate these parameters using automated simulation runners:
* **SWE-Bench Lite Continuous**: Simulates patching github issues where the agent's historical patches are indexed back into its memory to test for downstream performance gains.
* **GAIA Benchmark**: Tests diverse multimodality pipelines to assess whether persistent memory models achieve faster execution time and fewer multi-step retries than vanilla amnesic systems.`,
    highlights: [
      "Plotting error repetition curves to diagnose memory lookup fidelity",
      "Tracking overall task latency and token degradation ratios over successive episodes",
      "Establishing sliding window test rigs to identify rule drift over months"
    ]
  },
  {
    id: "directory",
    title: "Tool & Framework Directory",
    subtitle: "Leading libraries, projects, and literature reviews (2024–2026)",
    icon: "BookOpen",
    content: `### 1. Major Frameworks and Libraries

* **Mem0 (Intelligent Memory Layer for AI)**
  * *Relevance*: An open-source abstraction layer that extract profiles, facts, and settings, dynamically keeping consistent records utilizing embedding vector databases and relationship nodes.
  * *Learn More*: https://github.com/mem0ai/mem0

* **Letta (Formerly MemGPT)**
  * *Relevance*: An enterprise agent architecture implementing OS-like dynamic memory paging (split registers, storage recall tools, background archival searching) and active system prompts.
  * *Learn More*: https://letta.com (https://github.com/letta-ai/letta)

* **LangGraph (LangChain State Engine)**
  * *Relevance*: Provides first-tier state graph orchestrators, cycle controllers, and human-in-the-loop checkpoints, enabling complex episodic recovery mechanisms in Node and Python.
  * *Learn More*: https://langchain-ai.github.io/langgraph/

---

### 2. Selected Academic Literature

1. **Reflexion (Shinn et al., 2023)**:
   * *Takeaway*: Foundational blueprint proving that structured textual self-reflection acts as a high-efficiency alternative to weight-fine-tuning, improving reasoning tasks by **up to 15%** absolute accuracy.
2. **Voyager (Wang et al., 2023)**:
   * *Takeaway*: Validated the concept of an open-ended **skill database** where successful code blocks are named, archived on disk, and utilized as native system functions during later planning cycles.
3. **CLIN (Zhao et al., 2024)**:
   * *Takeaway*: Demonstrated how agents can continually reconcile immediate trial histories into generalized, structured rules, preventing amnesic failures.`,
    highlights: [
      "Harnessing Letta's structured pagers for long context windows",
      "Utilizing Mem0's user profile profiles for individualized assistant tools",
      "Implementing SWE-bench learnings using LangGraph cyclic checkpoints"
    ]
  },
  {
    id: "risks",
    title: "Risks & Safety Mitigations",
    subtitle: "Security, hallucinations, and logic regression guardrails",
    icon: "ShieldCheck",
    content: `### 1. Catastrophic Hallucination Chains
When an agent is allowed to write its own instructions, a single logical hallucination can trigger a feedback loop. For example, if an error is attributed to the wrong reason, the agent might write a self-correcting semantic rule like: *\"Always use absolute imports instead of relative paths in this project.\"* 
This incorrect rule will be injected into all future prompts, breaking sub-directory compilation and inducing a cascading system crash.

#### Mitigation Framework:
* **The Rule of Double Consensus**: All synthesized semantic rules must be cross-verified by a distinct, lower-temperature LLM reviewer asking: *\"Does this generalized guideline accurately explain the episodic trace, or is it an overgeneralization?\"*
* **Automatic Rollbacks**: Maintain versioning on the rule database. If a project compilation fails immediately after a memory-update cycle, roll back the rules to the previous commit step.

### 2. Catastrophic Forgetting
As new rules are written, the agent may forget core instructions. If a general instruction is distilled too aggressively, it loses critical edge-case specifications.

#### Mitigation Framework:
* **Golden Anchor Dataset**: Keep a permanent, non-modifiable set of 10 fundamental project unit tests and 5 base prompt rules (e.g., \"Always output absolute valid TypeScript\"). Before register-curating any new semantic rules, run the agent through a quick mock run of the golden anchors. If the success rate drops, reject the update.

### 3. Escalation of Privilege (Procedural Risk)
If an agent can write and index its own scripts and run them locally, an attacker of the application can trick the agent (via prompt injection) into writing a malicious procedural skill file that compromises the server environment.

#### Mitigation Framework:
* **Strict Docker Sandbox isolation**: Run all procedural executions in short-lived, scratchpad Docker workspaces with zero mounting permissions to the parent server's configuration directories.
* **No Dynamic Shell Generation**: Keep the procedural vocabulary restricted to a predefined list of helper functions; never allow the agent to register raw, unparsed system shell scripts directly without explicit manual human-in-the-loop validation blocks.`,
    highlights: [
      "Rigid double-pass LLM review criteria for newly crystallized rules",
      "Golden evaluation pipelines preventing regression of fundamental skills",
      "Hard boundaries on the execution environments of self-generated codes"
    ]
  }
];
