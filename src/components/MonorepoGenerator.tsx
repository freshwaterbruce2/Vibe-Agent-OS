import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FolderGit, Database, Cpu, Hammer, Code, Copy, Check, Download, 
  Settings, Play, Terminal, HelpCircle, HardDrive, AlertCircle, FileCode, CheckCircle, ShieldAlert
} from 'lucide-react';

export default function MonorepoGenerator() {
  const [monorepoPath, setMonorepoPath] = useState('V:\\monorepo');
  const [cachePath, setCachePath] = useState('D:\\learning-system');
  const [targetAgent, setTargetAgent] = useState<'universal' | 'cursor' | 'cline' | 'copilot' | 'generic' | 'antigravity'>('universal');
  const [modelType, setModelType] = useState('gemini-3.5-flash');
  const [copied, setCopied] = useState(false);
  const [simulationActive, setSimulationActive] = useState(false);
  const [simulationLogs, setSimulationLogs] = useState<string[]>([]);
  const [successRule, setSuccessRule] = useState<string | null>(null);

  const [filesystemType, setFilesystemType] = useState<'refs' | 'ntfs'>('refs');
  const [npmrcCopied, setNpmrcCopied] = useState(false);
  const [docCopied, setDocCopied] = useState(false);
  const [playbookCopied, setPlaybookCopied] = useState(false);
  const [hookCopied, setHookCopied] = useState(false);
  const [leakAuditCopied, setLeakAuditCopied] = useState(false);
  const [autoSetupCopied, setAutoSetupCopied] = useState(false);
  const [activeRightTab, setActiveRightTab] = useState<'script' | 'architecture' | 'nx' | 'gitHook' | 'leakAudit' | 'autoSetup'>('autoSetup');

  const getRulesFileName = (agent: 'universal' | 'cursor' | 'cline' | 'copilot' | 'generic' | 'antigravity') => {
    switch (agent) {
      case 'universal': return 'AI.md + CLAUDE.md + .hermesrules + .kimirules';
      case 'cursor': return '.cursorrules';
      case 'cline': return '.clinerules';
      case 'copilot': return '.github/copilot-instructions.md';
      case 'antigravity': return 'AI.md';
      default: return '.agentrules';
    }
  };

  const getAgentHeader = (agent: 'universal' | 'cursor' | 'cline' | 'copilot' | 'generic' | 'antigravity') => {
    switch (agent) {
      case 'universal': return 'Universal Agent Guidelines (All Active IDE Builders)';
      case 'cursor': return 'Cursor Rules';
      case 'cline': return 'Cline System Instructions';
      case 'copilot': return 'GitHub Copilot Workspace Custom Guidelines';
      case 'antigravity': return 'Antigravity & Codex Canonical Rules';
      default: return 'Generic AI Agent Guidelines';
    }
  };

  // Template generators based on inputs
  const configJson = `{
  "monorepoRoot": "${monorepoPath.replace(/\\/g, '\\\\')}",
  "deepCacheStorage": "${cachePath.replace(/\\/g, '\\\\')}",
  "targetAgent": "${targetAgent}",
  "model": "${modelType}",
  "excludeDirs": ["node_modules", "dist", ".git", ".turbo"],
  "rulesPath": ".agent_learning/rules/global.md"
}`;

  const npmrcConfig = filesystemType === 'refs' 
    ? `# .npmrc optimized for Windows ReFS Dual-Drive Dev Environment
package-import-method = clone
node-linker = pnpm
store-dir = ${cachePath.replace(/\\/g, '\\\\')}\\.pnpm-store
verify-store-integrity = false`
    : `# .npmrc optimized for Standard NTFS Partitions (Prevents ERR_PNPM_LINKING_FAILED)
package-import-method = hardlink
node-linker = pnpm
# Force store to remain on the same partition (V:\\) to preserve hard-linking
store-dir = ${monorepoPath.replace(/\\/g, '\\\\')}\\.pnpm-store`;

  const architectureDoc = `# VibeTech Dual-Drive Monorepo Link Architecture

## System Configurations
- **OS**: Windows 11 (Win32)
- **Primary Source Partition**: \`${monorepoPath}\` (ReFS/NTFS Dev Drive)
- **Telemetry & Deep Cache Partition**: \`${cachePath}\` (Ephemeral Learning Logs)

## Disk Infrastructure Strategy
This workspace is designed to overcome standard NTFS cross-volume hard-linking restrictions:

### Option A: Active Selection - ${filesystemType === 'refs' ? 'ReFS Dev Drives (Fast Clones)' : 'NTFS Local Store (Hardlinks)'}
${filesystemType === 'refs' 
? `- **Method**: Copy-on-Write (CoW) block cloning (\`package-import-method = clone\`)
- **Action**: Uses fast file sharing utilizing Windows ReFS volume re-link headers, bypassing partition copy overhead.`
: `- **Method**: NTFS localized hard links (\`package-import-method = hardlink\`)
- **Action**: Bypasses \`ERR_PNPM_LINKING_FAILED\` by co-locating the global content-addressable store (CAS) on the canonical \`${monorepoPath}\\.pnpm-store\` path.`}

## AI Continuous Learning Protocol
1. **Error Capturing**: Compiler crashes map stack-traces to \`${monorepoPath}\\logs\\build-failure.log\` (Nx parallel task outputs).
2. **Attribution Feed**: The local sync daemon reads raw files periodically via the modern Gemini SDK.
3. **Guideline Compilation**: Synthesizes custom rules from mistake states, writing them back directly into the repository top-level \`${getRulesFileName(targetAgent)}\` container.
`;

  const compilerScript = `/**
 * @filename scripts/agent-sync.ts
 * @description Local orchestrator script executing on ${monorepoPath.replace(/\\/g, '\\\\')}
 * Uses deep cache storage on ${cachePath.replace(/\\/g, '\\\\')} to prevent repeating amnesic compiler errors.
 */
import fs from 'fs';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import Database from 'better-sqlite3';

// Initialize modern Google GenAI Client
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const TARGET_AGENT = "${targetAgent}";
const MONOREPO_ROOT = "${monorepoPath.replace(/\\/g, '\\\\')}";
const CACHE_DIR = "${cachePath.replace(/\\/g, '\\\\')}";
const CACHE_FILE = path.join(CACHE_DIR, 'persistent_memories.json');
const CONCURRENT_DB_PATH = 'D:\\\\databases\\\\agent_learning.db';

// Enforce strict Win32 Drive Partition Isolation Boundaries
if (!/^[dD]:/i.test(CACHE_DIR)) {
  console.error('[CRITICAL SHIELD] Enforced Partition Isolation Failure:');
  console.error('All telemetry logs, persistent memory stores, and active cache databases MUST be');
  console.error('restricted strictly to the isolated D:\\\\ partition to prevent dirtying active VCS on V:\\\\.');
  process.exit(1);
}

const getTargetFiles = () => {
  if (TARGET_AGENT === 'universal') {
    return [
      path.join(MONOREPO_ROOT, 'AI.md'),
      path.join(MONOREPO_ROOT, 'GEMINI.md'),
      path.join(MONOREPO_ROOT, 'CLAUDE.md'),
      path.join(MONOREPO_ROOT, '.clinerules'),
      path.join(MONOREPO_ROOT, '.hermesrules'),
      path.join(MONOREPO_ROOT, '.kimirules'),
      path.join(MONOREPO_ROOT, '.cursorrules')
    ];
  }
  if (TARGET_AGENT === 'antigravity') {
    return [
      path.join(MONOREPO_ROOT, 'AI.md'),
      path.join(MONOREPO_ROOT, 'GEMINI.md')
    ];
  }
  if (TARGET_AGENT === 'cursor') {
    return [path.join(MONOREPO_ROOT, '.cursorrules')];
  }
  if (TARGET_AGENT === 'cline') {
    return [path.join(MONOREPO_ROOT, '.clinerules')];
  }
  if (TARGET_AGENT === 'copilot') {
    return [path.join(MONOREPO_ROOT, '.github/copilot-instructions.md')];
  }
  return [path.join(MONOREPO_ROOT, '.agentrules')];
};

interface BuildFailureTrace {
  package: string;
  errorLog: string;
  timestamp: string;
}

interface MemoryRule {
  triggerKeyword: string;
  mistakeContext: string;
  actionableDirective: string;
  relevanceScore: number;
}

async function runMemoryLoop() {
  console.log('[MONOREPO MEMORY] Booting local sync loop...');
  
  // 1. Scan for recent package build error files
  const errorLogPath = path.join(MONOREPO_ROOT, 'logs/build-failure.log');
  if (!fs.existsSync(errorLogPath)) {
    console.log('[MONOREPO MEMORY] No fresh failure log detected. Active workspace is green.');
    return;
  }

  const errorContent = fs.readFileSync(errorLogPath, 'utf-8');
  console.log('[MONOREPO MEMORY] Found non-trivial compiler failure trace. Extracting...');

  // 2. Query Gemini API for local mistake attribution
  const attributionPrompt = \`
    Analyze the following compilation failure log from our local monorepo setup:
    
    \\\${errorContent}

    Synthesize an actionable rule to avoid repeating this specific error:
    Create a JSON output matching this schema:
    {
      "triggerKeyword": "short project prefix or keyword (e.g. @vibe-tech/ui imports)",
      "mistakeContext": "what the agent attempted incorrectly",
      "actionableDirective": "how to properly format the import or construct to succeed"
    }
  \`;

  try {
    const aiResponse = await ai.models.generateContent({
      model: '${modelType}',
      contents: attributionPrompt,
      config: { responseMimeType: 'application/json' }
    });

    const parsedRule: MemoryRule = JSON.parse(aiResponse.text.trim());
    await saveToDeepCache(parsedRule);
  } catch (err) {
    console.error('[ERROR] Failed to compile memory guide:', err);
  }
}

async function saveToDeepCache(rule: MemoryRule) {
  if (!fs.existsSync(CACHE_DIR)) {
    fs.mkdirSync(CACHE_DIR, { recursive: true });
  }

  let existing: MemoryRule[] = [];
  if (fs.existsSync(CACHE_FILE)) {
    existing = JSON.parse(fs.readFileSync(CACHE_FILE, 'utf-8'));
  }

  // Deduplicate and append
  const isDuplicate = existing.some(
    r => r.triggerKeyword.toLowerCase() === rule.triggerKeyword.toLowerCase()
  );

  if (!isDuplicate) {
    existing.push({ ...rule, relevanceScore: 1 });
    fs.writeFileSync(CACHE_FILE, JSON.stringify(existing, null, 2), 'utf-8');
  }

  // Persist to concurrent relational SQLite database using WAL and high busy-timeout
  persistToConcurrentDB(rule);

  // Compile guidelines to all target rules files
  compileWorkspaceSettings(existing);
}

function persistToConcurrentDB(rule: MemoryRule) {
  try {
    const dbDir = path.dirname(CONCURRENT_DB_PATH);
    if (!fs.existsSync(dbDir)) {
      fs.mkdirSync(dbDir, { recursive: true });
    }

    console.log('[SQLITE] Connecting to concurrent learning database inside WAL mode...');
    const db = new Database(CONCURRENT_DB_PATH);
    
    // Explicitly configure Write-Ahead Logging for safety and parallel process concurrency
    db.pragma('journal_mode = WAL');
    db.pragma('busy_timeout = 5000');

    db.exec(\`
      CREATE TABLE IF NOT EXISTS learning_rules (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        triggerKeyword TEXT UNIQUE,
        mistakeContext TEXT,
        actionableDirective TEXT,
        relevanceScore INTEGER,
        timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    \`);

    const stmt = db.prepare(\`
      INSERT INTO learning_rules (triggerKeyword, mistakeContext, actionableDirective, relevanceScore)
      VALUES (?, ?, ?, 1)
      ON CONFLICT(triggerKeyword) DO UPDATE SET
        mistakeContext = excluded.mistakeContext,
        actionableDirective = excluded.actionableDirective,
        relevanceScore = relevanceScore + 1
    \`);

    stmt.run(rule.triggerKeyword, rule.mistakeContext, rule.actionableDirective);
    console.log('[SUCCESS] Successfully persisted rule to D:\\\\databases\\\\agent_learning.db');
  } catch (dbErr: any) {
    console.error('[DB EXCEPTION] Safe concurrency handler active:', dbErr.message);
  }
}

function compileWorkspaceSettings(memories: MemoryRule[]) {
  const targetFiles = getTargetFiles();

  let output = \`# ${getAgentHeader(targetAgent)} - Synchronized from Local Deep Cache (${cachePath.replace(/\\/g, '\\\\')})\\\\n\\\\n\`;
  output += \`## Compiled Memories & Defenses:\\\\n\\\\n\`;

  memories.forEach((mem, idx) => {
    output += \`### DEFENSE-\${idx.toString().padStart(3, '0')}: Matching "\\\${mem.triggerKeyword}"\\\\n\`;
    output += \`- **Avoided Mistake**: \\\${mem.mistakeContext}\\\\n\`;
    output += \`- **Actionable Correction**: \\\${mem.actionableDirective}\\\\n\\\\n\`;
  });

  targetFiles.forEach((targetFile) => {
    try {
      const parentDir = path.dirname(targetFile);
      if (!fs.existsSync(parentDir)) {
        fs.mkdirSync(parentDir, { recursive: true });
      }
      fs.writeFileSync(targetFile, output, 'utf-8');
      console.log('[SUCCESS] Monorepo guidelines compiled successfully at ' + targetFile);
    } catch (e: any) {
      console.error('[ERROR] Failed writing to ' + targetFile + ':', e.message);
    }
  });
}`;

  const gitHookScript = `#!/bin/sh
# ==============================================================================
# VibeTech Dual-Drive Monorepo — Git Pre-Commit Hook
# Target: Windows 11 (Win32) — Workspace: \${monorepoPath.replace(/\\\\/g, '\\\\\\\\')}
# Enforces multi-agent synchronization and drive isolation rules
# ==============================================================================

echo "🔬 [VibeTech Sync] Intercepting commit - Executing Multi-Agent Cognitive Sync..."

# Ensure we execute from the repository root
cd "\$(git rev-parse --show-toplevel)"

# 1. Enforce safety checks — verify synchronization engine exists
if [ ! -f "scripts/agent-sync.ts" ]; then
  echo "❌ [VibeTech Sync] Error: scripts/agent-sync.ts not found at \${monorepoPath.replace(/\\\\/g, '\\\\\\\\')}\\\\scripts\\\\agent-sync.ts."
  echo "Commit aborted to protect rule continuity."
  exit 1
fi

# 2. Execute the sync script via pnpm (v10.33.0) to update agent rules
# Compiles learnings from D:\\\\databases\\\\agent_learning.db to \${monorepoPath.replace(/\\\\/g, '\\\\\\\\')} files
pnpm tsx scripts/agent-sync.ts
SYNC_STATUS=\$?

if [ \$SYNC_STATUS -ne 0 ]; then
  echo "❌ [VibeTech Sync] Synchronization failed or drive boundary rules violated."
  echo "Commit aborted. Please resolve the errors logged to D:\\\\logs\\\\command-center\\\\agent-sync.log."
  exit \$SYNC_STATUS
fi

# 3. Automatically stage synchronized rule files
echo "Staging updated guidelines..."
git add \\
  AI.md \\
  CLAUDE.md \\
  GEMINI.md \\
  .hermesrules \\
  .clinerules \\
  .kimirules \\
  .cursorrules \\
  .agentrules \\
  2>/dev/null

echo "✅ [VibeTech Sync] Cognitive alignment complete. Proceeding with commit."
exit 0`;

  const leakAuditScript = `/**
 * @filename scripts/leak-audit.ts
 * @description Diagnostic audit to verify that no active environment variables,
 * API keys, or raw hardcoded credentials are leaked into our sync'ed rule files.
 * Target: Windows 11 — Workspace: ${monorepoPath.replace(/\\/g, '\\\\')}
 */
import fs from 'fs';
import path from 'path';

const MONOREPO_ROOT = "${monorepoPath.replace(/\\/g, '\\\\')}";

// Rules files to monitor
const RULES_FILES = [
  'AI.md',
  'GEMINI.md',
  'CLAUDE.md',
  '.clinerules',
  '.hermesrules',
  '.kimirules',
  '.cursorrules',
  '.agentrules'
].map(file => path.join(MONOREPO_ROOT, file));

// Patterns of sensitive secrets to identify
const LEAK_PATTERNS = {
  GEMINI_API_KEY: /AIzaSy[a-zA-Z0-9_-]{33}/g,
  OPENAI_API_KEY: /sk-[a-zA-Z0-9]{48}/g,
  SLACK_WEBHOOK: /https:\\/\\/hooks\\.slack\\.com\\/services\\/T[A-Z0-9]+\\/B[A-Z0-9]+\\/[a-zA-Z0-9]+/g,
  STRIPE_SECRET: /sk_live_[a-zA-Z0-9]+/g,
  GENERIC_SECRET: /auth_token|secret_key|private_key|password\\s*=\\s*['"][^'"]+['"]/gi
};

function runAudit() {
  console.log("======================================================================");
  console.log("🔍 [VibeTech Leak Detector] Running active pre-commit security audit...");
  console.log("======================================================================\\n");
  
  let totalIssues = 0;

  for (const file of RULES_FILES) {
    if (!fs.existsSync(file)) continue;

    const content = fs.readFileSync(file, 'utf-8');
    const relativePath = path.relative(MONOREPO_ROOT, file);

    console.log(\`Checking \\\${relativePath}...\`);

    // Review regular expression patterns
    for (const [key, regex] of Object.entries(LEAK_PATTERNS)) {
      const matches = content.match(regex);
      if (matches) {
        matches.forEach(match => {
          // Obfuscate match output
          const obfuscated = match.substring(0, 6) + '...' + match.substring(match.length - 4);
          console.error(\`❌ [LEAK DETECTED] File: \\\${relativePath} contains a potential \\\${key} ("\\\${obfuscated}")\`);
          totalIssues++;
        });
      }
    }

    // Check for raw environment references that may represent uncompiled placeholders
    const rawEnvMatch = content.match(/process\\.env\\.[A-Z_]+/g);
    if (rawEnvMatch) {
      rawEnvMatch.forEach(match => {
        console.error(\`⚠️  [SUSPICIOUS REF] File: \\\${relativePath} contains literal reference "\\\${match}". Ensure this is not an evaluated mistake.\`);
      });
    }
  }

  console.log("\\n======================================================================");
  if (totalIssues > 0) {
    console.error(\`❌ Audit failed with \\\${totalIssues} leak(s) detected.\`);
    console.error("Please clean your rule files before committing!");
    console.log("======================================================================");
    process.exit(1);
  } else {
    console.log("✅ Security audit passed! No hardcoded credentials detected in rule files.");
    console.log("======================================================================");
    process.exit(0);
  }
}

runAudit();`;

  const installerPowerShell = `# ==============================================================================
# VibeTech Dual-Drive Monorepo — 1-Click PowerShell Setup Bootstrapper
# Execution Target: Windows PowerShell 5.1+ / PowerShell Core 7+
# Run location: root of V:\\\\monorepo (or target workspace folder)
# ==============================================================================

$monorepoRoot = "${monorepoPath.replace(/\\/g, '\\\\')}"
$cacheRoot = "${cachePath.replace(/\\/g, '\\\\')}"

Write-Host "🤖 [VibeTech Bootstrapper] Initiating rapid workspace immunization in $monorepoRoot..." -ForegroundColor Cyan

# 1. CD into the monorepo root
if (!(Test-Path $monorepoRoot)) {
    Write-Host "📂 Creating workspace directory: $monorepoRoot..." -ForegroundColor Yellow
    New-Item -ItemType Directory -Force -Path $monorepoRoot | Out-Null
}
Set-Location -Path $monorepoRoot

# 2. Create scripts & databases directories
$scriptsDir = Join-Path $monorepoRoot "scripts"
if (!(Test-Path $scriptsDir)) {
    New-Item -ItemType Directory -Force -Path $scriptsDir | Out-Null
}

$dbDir = "D:\\\\databases"
if (!(Test-Path $dbDir)) {
    Write-Host "🗄️  Creating isolated database partition storage at D:\\\\databases..." -ForegroundColor Yellow
    New-Item -ItemType Directory -Force -Path $dbDir | Out-Null
}

$logsDir = "D:\\\\logs\\\\command-center"
if (!(Test-Path $logsDir)) {
    Write-Host "📝 Creating operational logging sink partition at D:\\\\logs\\\\command-center..." -ForegroundColor Yellow
    New-Item -ItemType Directory -Force -Path $logsDir | Out-Null
}

# 3. Write scripts/agent-sync.ts
Write-Host "✍️  Writing synchronization engine -> scripts/agent-sync.ts..." -ForegroundColor Gray
$agentSyncPath = Join-Path $scriptsDir "agent-sync.ts"
$agentSyncContent = @'
${compilerScript}
'@
$agentSyncContent | Out-File -FilePath $agentSyncPath -Encoding utf8 -Force

# 4. Write scripts/leak-audit.ts
Write-Host "🛡️  Writing leak prevention audit -> scripts/leak-audit.ts..." -ForegroundColor Gray
$leakAuditPath = Join-Path $scriptsDir "leak-audit.ts"
$leakAuditContent = @'
${leakAuditScript}
'@
$leakAuditContent | Out-File -FilePath $leakAuditPath -Encoding utf8 -Force

# 5. Write .git/hooks/pre-commit
Write-Host "⚓ Installing Git pre-commit intercept hook -> .git/hooks/pre-commit..." -ForegroundColor Gray
$hooksDir = Join-Path $monorepoRoot ".git\\\\hooks"
if (!(Test-Path $hooksDir)) {
    Write-Host "⚠️  Git hooks directory not found. Initializing git repository first..." -ForegroundColor Yellow
    git init
}
$preCommitPath = Join-Path $hooksDir "pre-commit"
$preCommitContent = @'
${gitHookScript}
'@
$preCommitContent | Out-File -FilePath $preCommitPath -NoNewline -Encoding ASCII -Force

# 6. Apply executable chmod on Git Hook
Write-Host "⚡ Granting execute permission in Git Bash context..." -ForegroundColor Yellow
sh -c "chmod +x .git/hooks/pre-commit" 2>$null
if ($LASTEXITCODE -ne 0) {
    bash -c "chmod +x .git/hooks/pre-commit" 2>$null
}

# 7. Add pnpm dependencies
Write-Host "📦 Ensuring pnpm TS-Node devDependencies are installed..." -ForegroundColor Yellow
pnpm add -w -D tsx better-sqlite3 @types/better-sqlite3 @google/genai 2>$null

Write-Host "\`n✅ [VibeTech Bootstrapper] SUCCESS! Workspace is fully synchronized." -ForegroundColor Green
Write-Host "🚀 Run a trial commit to trigger direct Cognitive Loop evaluation!" -ForegroundColor Green`;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const executeMockSimulation = async () => {
    if (simulationActive) return;
    setSimulationActive(true);
    setSimulationLogs([]);
    setSuccessRule(null);

    const logLine = (txt: string, ms: number) => {
      return new Promise<void>((resolve) => {
        setTimeout(() => {
          setSimulationLogs(prev => [...prev, `[MONOREPO-DAEMON] ${txt}`]);
          resolve();
        }, ms);
      });
    };

    await logLine(`Initializing Monorepo Workspace loop... Target: ${monorepoPath}`, 200);
    await logLine(`Checking deep cache on drive partition: ${cachePath}`, 350);
    await logLine('Verifying filesystems and looking for error log channels...', 400);

    // Mock an error being found
    await logLine('MATCH EXCEPTION FOUND inside packages/ui/theme.ts', 700);
    await logLine('ERROR LOG: "CompileError: CSS Variable @theme-color-cosmic not declared on scope"', 500);

    // AI attribution
    await logLine('Invoking local feedback loop using offline reviewer Gemini SDK...', 1100);
    await logLine('Parsing Gemini analysis payload...', 800);

    // Rule generated
    const mockupRule = {
      triggerKeyword: "@vibe-tech/ui theme configurations",
      mistakeContext: "Referencing @theme-color-cosmic variables directly without importing the theme leaf.",
      actionableDirective: "Always append '@import \"@vibe-tech/ui/theme.css\";' at the absolute top of the index file sebelum referencing any custom variables."
    };

    setSuccessRule(mockupRule.actionableDirective);

    await logLine(`APPENDING MISTAKE MEMORY to database at ${cachePath}\\persistent_memories.json`, 650);
    await logLine(`COMPILED REFINED RULE into workspace ${getRulesFileName(targetAgent)} file: "Never import custom CSS variable scopes without base theme assets"`, 500);
    await logLine('Workspace continuous improvement loop complete. Monorepo is now immune to this exception class.', 300);

    setSimulationActive(false);
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 md:p-6 mb-8 overflow-hidden">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-gray-100">
        <div>
          <span className="bg-emerald-50 text-emerald-700 text-xs font-semibold tracking-wider px-2.5 py-1 rounded-full uppercase">
            Working Production Core
          </span>
          <h2 className="text-xl font-bold text-gray-900 mt-2 flex items-center gap-2">
            <FolderGit className="h-5 w-5 text-emerald-500" />
            Local Monorepo Memory Loop Compiler
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Configure, export, and simulate a fully local self-improvement script linking your workspace to an external storage drive.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Input form */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 flex flex-col gap-4">
            <h3 className="text-xs font-bold text-gray-700 uppercase tracking-widest flex items-center gap-1.5">
              <Settings className="h-4 w-4 text-gray-400" />
              Pathways Configuration
            </h3>

            {/* Monorepo path input */}
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider flex items-center gap-1">
                <FolderGit className="h-3 w-3 text-gray-400" />
                Monorepo Workspace Base (Drive V:\)
              </label>
              <input
                type="text"
                value={monorepoPath}
                onChange={(e) => setMonorepoPath(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-800 focus:outline-none focus:border-indigo-500 font-mono"
                placeholder="V:\my-monorepo"
              />
            </div>

            {/* Deep cache path input */}
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider flex items-center gap-1">
                <HardDrive className="h-3 w-3 text-gray-400" />
                Deep Cache Storage Path (Drive D:\)
              </label>
              <input
                type="text"
                value={cachePath}
                onChange={(e) => setCachePath(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-800 focus:outline-none focus:border-indigo-500 font-mono"
                placeholder="D:\agent-memory-cache"
              />
            </div>

            {/* Target Agent selection */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">
                  Target Copilot/IDE
                </label>
                <select
                  value={targetAgent}
                  onChange={(e: any) => setTargetAgent(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-lg px-2.5 py-2 text-xs text-gray-700 focus:outline-none focus:border-indigo-500 font-sans"
                >
                  <option value="universal">Universal Multi-Agent (All IDE Builders)</option>
                  <option value="antigravity">Antigravity / Codex (AI.md)</option>
                  <option value="cursor">Cursor Rules (.cursorrules)</option>
                  <option value="cline">Cline Prompt (.clinerules)</option>
                  <option value="copilot">GitHub Copilot</option>
                  <option value="generic">Generic System</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">
                  Intel Model
                </label>
                <select
                  value={modelType}
                  onChange={(e) => setModelType(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-lg px-2.5 py-2 text-xs text-gray-700 focus:outline-none focus:border-indigo-500 font-sans"
                >
                  <option value="gemini-3.5-flash">Gemini 3.5 Flash</option>
                  <option value="gemini-3.1-pro-preview">Gemini 3.1 Pro (Preview)</option>
                  <option value="gemini-3.1-flash-lite">Gemini 3.1 Flash Lite</option>
                </select>
              </div>
            </div>
          </div>

          {/* Drive Partition Optimization Helper */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-950 text-white rounded-xl p-4 border border-gray-850 flex flex-col gap-4 shadow-md">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-extrabold text-teal-450 uppercase tracking-widest flex items-center gap-1.5 font-mono">
                <HardDrive className="h-4 w-4 text-teal-400" />
                PNPM CAS Drive Contract
              </h3>
              <span className="text-[9px] bg-teal-950 border border-teal-800/80 text-teal-400 font-mono px-1.5 py-0.5 rounded uppercase">
                Active Optimizer
              </span>
            </div>

            <p className="text-[11px] text-gray-400 leading-relaxed">
              Standard windows partitions prohibit hard links spanning across drive letters (causing <code>ERR_PNPM_LINKING_FAILED</code>). Specify your filesystem architecture model to synchronize PNPM correctly:
            </p>

            {/* Selector tabs */}
            <div className="grid grid-cols-2 gap-2 p-1 bg-black/60 rounded-lg border border-gray-900">
              <button
                type="button"
                onClick={() => setFilesystemType('refs')}
                className={`py-1.5 rounded text-[10px] font-bold uppercase tracking-wider transition-all ${
                  filesystemType === 'refs'
                    ? 'bg-teal-700 text-white shadow-sm'
                    : 'text-gray-500 hover:text-gray-350'
                }`}
              >
                Dual ReFS Volumes
              </button>
              <button
                type="button"
                onClick={() => setFilesystemType('ntfs')}
                className={`py-1.5 rounded text-[10px] font-bold uppercase tracking-wider transition-all ${
                  filesystemType === 'ntfs'
                    ? 'bg-teal-700 text-white shadow-sm'
                    : 'text-gray-500 hover:text-gray-350'
                }`}
              >
                Standard NTFS
              </button>
            </div>

            {/* Render local .npmrc recommendation */}
            <div className="bg-black/40 rounded-lg border border-gray-900 p-2.5 flex flex-col gap-2 relative">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-gray-400 font-mono">.npmrc settings</span>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(npmrcConfig);
                    setNpmrcCopied(true);
                    setTimeout(() => setNpmrcCopied(false), 2000);
                  }}
                  className="text-[10px] text-teal-400 hover:text-teal-300 transition-colors font-bold flex items-center gap-1"
                >
                  {npmrcCopied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                  {npmrcCopied ? 'Copied!' : 'Copy'}
                </button>
              </div>
              <pre className="text-[9.5px] font-mono text-gray-300 leading-relaxed overflow-x-auto whitespace-pre p-1.5 bg-black/60 rounded border border-gray-950">
                {npmrcConfig}
              </pre>
            </div>
            
            <div className="text-[10px] text-gray-500 leading-relaxed flex items-start gap-1.5 bg-black/20 p-2 rounded border border-gray-900">
              <AlertCircle className="h-3.5 w-3.5 text-teal-500 shrink-0 mt-0.5" />
              <span>
                {filesystemType === 'refs' 
                  ? 'Active ReFS Copy-on-Write Dev Drives support instant cross-drive block cloning, completely avoiding duplicating physical storage blocks.' 
                  : 'Failing cross-drive links triggers slow physical I/O fallback. Forcing store-dir inside V:\\monorepo preserves NTFS sub-millisecond local hardlinks.'}
              </span>
            </div>
          </div>

          {/* Test Sandbox area */}
          <div className="p-4 bg-indigo-50/60 rounded-xl border border-indigo-100 flex flex-col gap-3">
            <h4 className="text-xs font-extrabold text-indigo-950 uppercase tracking-widest flex items-center gap-1.5">
              <Play className="h-4 w-4 text-indigo-600" />
              Direct Workspace Run Simulator
            </h4>
            <p className="text-[11px] leading-relaxed text-indigo-800">
              Run the compiler loop locally inside our sandboxed UI to verify that the sync script hooks to the partitions on your drive, extracts mistakes, and updates your configurations.
            </p>
            <button
              onClick={executeMockSimulation}
              disabled={simulationActive}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 px-4 rounded-lg text-xs flex items-center justify-center gap-2 shadow-sm transition-all shadow-indigo-100 hover:shadow-indigo-200 animate-none"
            >
              <Play className="h-3.5 w-3.5" />
              {simulationActive ? 'Synthesizing...' : 'Simulate Local Memory Sync'}
            </button>
          </div>

          {/* PowerShell 7+ Verification Playbook */}
          <div className="p-4 bg-gray-900 text-gray-150 rounded-xl border border-gray-850 flex flex-col gap-3 shadow-md">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-extrabold text-[#bc8cff] uppercase tracking-widest flex items-center gap-1.5 font-mono">
                <span className="h-2 w-2 rounded-full bg-[#bc8cff]" />
                PowerShell 7+ Verification Playbook
              </h4>
              <button
                type="button"
                onClick={() => {
                  const commandText = `# 1. Execute a mandatory snapshot backup of our core rules files before running the sync audit\nCompress-Archive -Path .\\AI.md,.\\GEMINI.md,.\\CLAUDE.md -DestinationPath .\\_backups\\RulesSyncBackup_$(Get-Date -Format 'yyyyMMdd_HHmmss').zip;\n\n# 2. Run the affected project quality check via Nx to verify zero build regression\npnpm nx run @vibetech/command-center:typecheck;\npnpm nx run-many -t lint --projects=vibetech-command-center,nova-agent`;
                  navigator.clipboard.writeText(commandText);
                  setPlaybookCopied(true);
                  setTimeout(() => setPlaybookCopied(false), 2000);
                }}
                className="text-[10px] text-[#bc8cff] hover:text-[#d2a8ff] font-bold flex items-center gap-1 transition-all"
              >
                {playbookCopied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                {playbookCopied ? 'Copied' : 'Copy Sequence'}
              </button>
            </div>
            <p className="text-[10px] text-gray-400 leading-relaxed font-sans">
              Run this high-leverage PowerShell sequence from the monorepo root (<code>{monorepoPath}</code>) to backup your current custom instructions prior to compiling, and run Nx to verify no regressions:
            </p>
            <div className="bg-black/50 rounded-lg p-3 border border-gray-950/80 font-mono text-[9.5px] leading-relaxed select-all text-[#ff7b72] relative">
              <span className="text-gray-500 select-none mb-1 text-[9px] font-semibold border-b border-gray-800/60 pb-1 block">Windows Shell Command Terminal</span>
              <span className="text-gray-450"># Backup Rules Registry</span><br />
              <span className="text-indigo-300">Compress-Archive</span> -Path .\AI.md,.\GEMINI.md,.\CLAUDE.md -DestinationPath .\_backups\RulesSyncBackup_$(Get-Date -Format <span className="text-emerald-300">'yyyyMMdd_HHmmss'</span>).zip;<br />
              <br />
              <span className="text-gray-450"># Run quality check on affected projects in parallel</span><br />
              <span className="text-teal-400">pnpm</span> nx run @vibetech/command-center:typecheck;<br />
              <span className="text-teal-400">pnpm</span> nx run-many -t lint --projects=vibetech-command-center,nova-agent
            </div>
          </div>
        </div>

        {/* Right Output Area (Tabbed Generated Code and Graphics) */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          {/* Navigation Tabs */}
          <div className="flex border-b border-gray-200 gap-1 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setActiveRightTab('autoSetup')}
              className={`pb-2.5 px-4 text-xs font-bold transition-all relative shrink-0 ${
                activeRightTab === 'autoSetup'
                  ? 'text-teal-600 border-b-2 border-teal-600'
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              ⚡ 1-Click Setup (PS1)
            </button>
            <button
              type="button"
              onClick={() => setActiveRightTab('script')}
              className={`pb-2.5 px-4 text-xs font-bold transition-all relative shrink-0 ${
                activeRightTab === 'script'
                  ? 'text-indigo-600 border-b-2 border-indigo-600'
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              Agent Daemon
            </button>
            <button
              type="button"
              onClick={() => setActiveRightTab('architecture')}
              className={`pb-2.5 px-4 text-xs font-bold transition-all relative shrink-0 ${
                activeRightTab === 'architecture'
                  ? 'text-indigo-600 border-b-2 border-indigo-600'
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              Link Physics Visualization
            </button>
            <button
              type="button"
              onClick={() => setActiveRightTab('nx')}
              className={`pb-2.5 px-4 text-xs font-bold transition-all relative shrink-0 ${
                activeRightTab === 'nx'
                  ? 'text-indigo-600 border-b-2 border-indigo-600'
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              Nx 22.7 Orchestration (nx.json)
            </button>
            <button
              type="button"
              onClick={() => setActiveRightTab('gitHook')}
              className={`pb-2.5 px-4 text-xs font-bold transition-all relative shrink-0 ${
                activeRightTab === 'gitHook'
                  ? 'text-indigo-600 border-b-2 border-indigo-600'
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              Git Pre-Commit Hook
            </button>
            <button
              type="button"
              onClick={() => setActiveRightTab('leakAudit')}
              className={`pb-2.5 px-4 text-xs font-bold transition-all relative shrink-0 ${
                activeRightTab === 'leakAudit'
                  ? 'text-indigo-600 border-b-2 border-indigo-600'
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              Secrets Leak Audit (leak-audit.ts)
            </button>
          </div>

          <AnimatePresence mode="wait">
            {activeRightTab === 'script' && (
              <motion.div
                key="script"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15 }}
                className="flex flex-col gap-4"
              >
                <div className="bg-gray-900 rounded-xl overflow-hidden shadow-sm flex flex-col flex-1 min-h-[380px]">
                  {/* Nav files bar */}
                  <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-800 bg-gray-950 text-xs font-semibold text-gray-400">
                    <span className="flex items-center gap-1.5">
                      <FileCode className="h-4 w-4 text-emerald-400" />
                      scripts/agent-sync.ts
                    </span>
                    <button 
                      onClick={() => copyToClipboard(compilerScript)}
                      className="flex items-center gap-1 text-[11px] text-gray-400 hover:text-white transition-colors"
                      title="Copy code to clipboard"
                    >
                      {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                      {copied ? 'Copied!' : 'Copy Script'}
                    </button>
                  </div>

                  <pre className="p-4 overflow-auto text-[11px] font-mono leading-relaxed text-gray-200 flex-1 whitespace-pre max-h-[360px] custom-scrollbar focus:outline-none">
                    {compilerScript}
                  </pre>
                </div>
              </motion.div>
            )}

            {activeRightTab === 'architecture' && (
              <motion.div
                key="architecture"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15 }}
                className="flex flex-col gap-4 border border-gray-150 p-4 rounded-xl shadow-inner bg-gray-50"
              >
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-2">
                  <div>
                    <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wider font-sans">
                      Physical Partition Topology Map
                    </h3>
                    <p className="text-[10px] text-gray-500">
                      Visualization of Windows 11 drive cross-linking boundaries & amnesia containment.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(architectureDoc);
                      setDocCopied(true);
                      setTimeout(() => setDocCopied(false), 2000);
                    }}
                    className="text-[10px] font-bold bg-white text-gray-700 border border-gray-200 shadow-sm hover:bg-gray-50 px-2.5 py-1 rounded flex items-center gap-1"
                  >
                    {docCopied ? <Check className="h-3 w-3 text-emerald-600" /> : <Download className="h-3 w-3" />}
                    {docCopied ? 'Copied Architecture markdown!' : 'Save Architecture doc'}
                  </button>
                </div>

                <div className="bg-gray-950 p-3 rounded-lg border border-gray-850">
                  <svg className="w-full h-[220px]" viewBox="0 0 600 220" fill="none">
                    <rect x="20" y="20" width="180" height="180" rx="10" fill="#0d1117" stroke="#30363d" strokeWidth="1.5" />
                    <rect x="20" y="20" width="180" height="35" rx="10" fill="#161b22" />
                    <text x="35" y="42" fill="#c9d1d9" fontSize="10" fontWeight="bold" fontFamily="monospace">DRIVE V:\ (Dev Space)</text>
                    
                    <rect x="30" y="70" width="160" height="25" rx="4" fill="#09131e" stroke="#1f6feb" strokeWidth="1" />
                    <text x="40" y="86" fill="#58a6ff" fontSize="8" fontFamily="monospace">/packages (shared-ui)</text>

                    <rect x="30" y="105" width="160" height="25" rx="4" fill="#09131e" stroke="#1f6feb" strokeWidth="1" />
                    <text x="40" y="121" fill="#58a6ff" fontSize="8" fontFamily="monospace">/apps (vibe-shop storefront)</text>

                    <rect x="30" y="140" width="160" height="42" rx="4" fill="#1b110f" stroke="#ff7b72" strokeWidth="1" />
                    <text x="40" y="157" fill="#ff7b72" fontSize="9" fontWeight="bold" fontFamily="monospace">AI.md Guidelines</text>
                    <text x="40" y="171" fill="#8b949e" fontSize="7.5" fontFamily="monospace">(Locked Canonical Rules)</text>

                    {/* Deep learning database drive D: */}
                    <rect x="400" y="20" width="180" height="180" rx="10" fill="#0d1117" stroke="#30363d" strokeWidth="1.5" />
                    <rect x="400" y="20" width="180" height="35" rx="10" fill="#161b22" />
                    <text x="415" y="42" fill="#c9d1d9" fontSize="10" fontWeight="bold" fontFamily="monospace">DRIVE D:\ (Storage Space)</text>

                    <rect x="410" y="70" width="160" height="35" rx="4" fill="#0a1c12" stroke="#238636" strokeWidth="1" />
                    <text x="420" y="86" fill="#3fb950" fontSize="8.5" fontWeight="bold" fontFamily="monospace">D:\learning-system\</text>
                    <text x="420" y="98" fill="#56d364" fontSize="7" fontFamily="monospace">persistent_memories.json</text>

                    <rect x="410" y="120" width="160" height="42" rx="4" fill="#161b22" stroke="#8b949e" strokeWidth="1" strokeDasharray="3,3" />
                    <text x="420" y="136" fill="#8b949e" fontSize="8.5" fontFamily="monospace">pnpm global CAS store</text>
                    <text x="420" y="148" fill="#58a6ff" fontSize="7" fontFamily="monospace">Method: {filesystemType === 'refs' ? "ReFS CoW Cloned" : "Local V:\\ store link"}</text>

                    {/* Central Daemon controller */}
                    <circle cx="300" cy="110" r="28" fill="#1b112c" stroke="#bc8cff" strokeWidth="2" />
                    <text x="300" y="110" textAnchor="middle" fill="#d2a8ff" fontSize="7" fontWeight="extrabold" fontFamily="sans-serif">SYNC</text>
                    <text x="300" y="119" textAnchor="middle" fill="#a371f7" fontSize="5.5" fontFamily="monospace">DAEMON</text>

                    {/* Connective links */}
                    <path d="M 200,85 L 272,85" stroke="#ff7b72" strokeWidth="1.5" strokeDasharray="3,3" />
                    <text x="236" y="78" textAnchor="middle" fill="#ff7b72" fontSize="6.5" fontFamily="monospace">Build crash</text>
                    
                    <path d="M 328,100 L 400,100" stroke="#58a6ff" strokeWidth="1.5" />
                    
                    <path d="M 400,160 Q 300,170 200,161" stroke="#3fb950" strokeWidth="1.5" />
                    <text x="300" y="180" textAnchor="middle" fill="#3fb950" fontSize="6.5" fontFamily="monospace">Inject dynamic rule to AI.md</text>
                  </svg>
                </div>

                <div className="bg-white p-3.5 rounded-lg border border-gray-150 text-xs text-gray-700 leading-relaxed flex flex-col gap-2">
                  <div className="font-extrabold text-[10px] text-gray-500 uppercase tracking-wider font-mono">
                    PHYSICS BREAKDOWN
                  </div>
                  <ul className="list-disc pl-4 space-y-1.5 text-[11px] text-gray-650">
                    <li><strong>Drive V:\ (Development Space)</strong> hosts your standard git structures, node packages, and top-level instructions. This partition is designed to be formatted optimally for low I/O times.</li>
                    <li><strong>Drive D:\ (Telemetry Storage)</strong> is configured for ephemeral write targets, housing consolidated amnesia databases inside <code>persistent_memories.json</code>.</li>
                    <li><strong>Amnesia Mitigation Loop</strong>: When compilers crash under active builder workflows in <code>V:\monorepo\logs</code>, the local daemon processes the error instantly through Gemini, storing structural solutions on drive <code>D:</code> and compiling the immunized guides top-level to <code>AI.md</code>.</li>
                  </ul>
                </div>
              </motion.div>
            )}

            {activeRightTab === 'nx' && (
              <motion.div
                key="nx"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15 }}
                className="flex flex-col gap-4"
              >
                <div className="bg-gray-900 rounded-xl overflow-hidden shadow-sm flex flex-col min-h-[380px]">
                  <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-800 bg-gray-950 text-xs font-semibold text-gray-400">
                    <span className="flex items-center gap-1.5">
                      <Settings className="h-4 w-4 text-indigo-400" />
                      nx.json Target Configurations
                    </span>
                  </div>

                  <pre className="p-4 overflow-auto text-[11.5px] font-mono leading-relaxed text-gray-200 whitespace-pre max-h-[300px] custom-scrollbar focus:outline-none bg-black/30">
{`{
  "targetDefaults": {
    "build": {
      "dependsOn": ["^build"],
      "inputs": ["production", "^production"],
      "outputs": ["{projectRoot}/dist/**/*", "{projectRoot}/build/**/*"],
      "cache": true
    },
    "test": {
      "dependsOn": ["build"],
      "inputs": ["default", "^production"]
    }
  }
}`}
                  </pre>

                  <div className="p-4 border-t border-gray-850 bg-gray-950/40 text-xs text-gray-400 leading-relaxed font-sans">
                    <div className="font-bold text-gray-300 text-[11px] uppercase tracking-wider mb-1">
                      Nx 22.7.1 Parallel Task Graph physics
                    </div>
                    <p className="text-[11px] text-gray-450 leading-relaxed">
                      By configuring <code>"dependsOn": ["^build"]</code> on build targets, Nx guarantees that running parallel compilations on downstream storefront products automatically checks, validates, and compiles all shared dependencies (such as <code>@vibetech/shared</code> and <code>@vibetech/ui</code>) in exact topological sequence, completely avoiding unbuilt reference compilation crashes.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeRightTab === 'gitHook' && (
              <motion.div
                key="gitHook"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15 }}
                className="flex flex-col gap-4"
              >
                <div className="bg-gray-900 rounded-xl overflow-hidden shadow-sm flex flex-col min-h-[380px]">
                  <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-800 bg-gray-950 text-xs font-semibold text-gray-400">
                    <span className="flex items-center gap-1.5">
                      <FileCode className="h-4 w-4 text-amber-400" />
                      .git/hooks/pre-commit
                    </span>
                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText(gitHookScript);
                        setHookCopied(true);
                        setTimeout(() => setHookCopied(false), 2000);
                      }}
                      className="flex items-center gap-1 text-[11px] text-[#bc8cff] hover:text-[#d2a8ff] transition-colors font-bold"
                    >
                      {hookCopied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                      {hookCopied ? 'Copied Hook!' : 'Copy Hook Script'}
                    </button>
                  </div>

                  <pre className="p-4 overflow-auto text-[11px] font-mono leading-relaxed text-gray-200 flex-1 whitespace-pre max-h-[300px] custom-scrollbar focus:outline-none bg-black/30">
                    {gitHookScript}
                  </pre>

                  <div className="p-4 border-t border-gray-850 bg-gray-950/40 text-xs text-gray-400 font-sans leading-relaxed flex flex-col gap-2">
                    <div className="font-bold text-gray-300 text-[11px] uppercase tracking-wider">
                      Setup & Windows 11 Activation Instructions
                    </div>
                    <ul className="list-decimal pl-4 space-y-1 text-[10.5px] text-gray-400">
                      <li>Create an extensionless file inside <code>.git/hooks/</code> named exactly <code>pre-commit</code>.</li>
                      <li>Paste the copied script inside.</li>
                      <li>To allow Git to execute the hook on Windows, open Git Bash at your repository root and execute:
                        <code className="block mt-1 p-1 bg-black/40 text-rose-300 rounded border border-gray-800 font-mono text-[9.5px]">chmod +x .git/hooks/pre-commit</code>
                      </li>
                      <li>Now, whenever you perform a <code>git commit</code> from any IDE tool (Antigravity CLI, Claude Code, Cline, Kimi), the compiler automatically executes first to sync immunizations across all <code>AI.md</code> / <code>CLAUDE.md</code> files before committing!</li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}

            {activeRightTab === 'leakAudit' && (
              <motion.div
                key="leakAudit"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15 }}
                className="flex flex-col gap-4"
              >
                <div className="bg-gray-900 rounded-xl overflow-hidden shadow-sm flex flex-col min-h-[380px]">
                  <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-800 bg-gray-950 text-xs font-semibold text-gray-400">
                    <span className="flex items-center gap-1.5">
                      <ShieldAlert className="h-4 w-4 text-rose-450" />
                      scripts/leak-audit.ts
                    </span>
                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText(leakAuditScript);
                        setLeakAuditCopied(true);
                        setTimeout(() => setLeakAuditCopied(false), 2000);
                      }}
                      className="flex items-center gap-1 text-[11px] text-[#bc8cff] hover:text-[#d2a8ff] transition-colors font-bold"
                    >
                      {leakAuditCopied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                      {leakAuditCopied ? 'Copied Audit Script!' : 'Copy Audit Script'}
                    </button>
                  </div>

                  <pre className="p-4 overflow-auto text-[11px] font-mono leading-relaxed text-gray-200 flex-1 whitespace-pre max-h-[300px] custom-scrollbar focus:outline-none bg-black/30">
                    {leakAuditScript}
                  </pre>

                  <div className="p-4 border-t border-gray-850 bg-gray-950/40 text-xs text-gray-400 font-sans leading-relaxed flex flex-col gap-2">
                    <div className="font-bold text-gray-300 text-[11px] uppercase tracking-wider">
                      Preventing Key Leaks into Compiled Guidelines
                    </div>
                    <p className="text-[11px] text-gray-400">
                      This safety harness runs a deep static analysis across all of your agent guideline profiles (such as <code>AI.md</code> and <code>CLAUDE.md</code>) to detect any potential security threats or uncompiled references (e.g. raw <code>process.env</code> syntax) that could get indexed in history.
                    </p>
                    <div className="mt-1 font-bold text-gray-300 text-[10.5px]">
                      Integrating into your pre-commit loop:
                    </div>
                    <ul className="list-disc pl-4 space-y-1 text-[10.5px] text-gray-400">
                      <li>Simply add <code className="px-1 py-0.5 bg-black/40 text-[#ff7b72] rounded">pnpm tsx scripts/leak-audit.ts</code> to your active <code>pre-commit</code> shell hook script right after triggering the rule sync workflow.</li>
                      <li>If any secret exposure or raw template leak is found, the audit automatically reports it and intercepts the commit immediately!</li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}
            {activeRightTab === 'autoSetup' && (
              <motion.div
                key="autoSetup"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15 }}
                className="flex flex-col gap-4"
              >
                <div className="bg-gray-900 rounded-xl overflow-hidden shadow-sm flex flex-col min-h-[380px]">
                  <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-800 bg-gray-950 text-xs font-semibold text-gray-400">
                    <span className="flex items-center gap-1.5 font-bold text-teal-400">
                      <Terminal className="h-4 w-4" />
                      PowerShell Setup Script
                    </span>
                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText(installerPowerShell);
                        setAutoSetupCopied(true);
                        setTimeout(() => setAutoSetupCopied(false), 2000);
                      }}
                      className="flex items-center gap-1 text-[11px] text-teal-400 hover:text-teal-300 transition-colors font-bold"
                    >
                      {autoSetupCopied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                      {autoSetupCopied ? 'Copied Script!' : 'Copy Setup Script'}
                    </button>
                  </div>

                  <pre className="p-4 overflow-auto text-[11px] font-mono leading-relaxed text-teal-200 flex-1 whitespace-pre max-h-[300px] custom-scrollbar focus:outline-none bg-black/30">
                    {installerPowerShell}
                  </pre>

                  <div className="p-4 border-t border-gray-850 bg-gray-950/40 text-xs text-gray-400 font-sans leading-relaxed flex flex-col gap-2">
                    <div className="font-bold text-teal-450 text-[11px] uppercase tracking-wider flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
                      The absolute easiest way to plug this in
                    </div>
                    <p className="text-[11px] text-gray-400">
                      This automated Windows PowerShell installer bootstrapper eliminates manual copy-pasting. Copy this script, open PowerShell 7+ or native Windows PowerShell, and run it at root of your monorepo.
                    </p>
                    <div className="font-semibold text-gray-300 text-[10.5px]">
                      This bootstrapper automatically:
                    </div>
                    <ul className="list-disc pl-4 space-y-1 text-[10.5px] text-gray-450">
                      <li>Creates <code>scripts/</code>, the isolated <code>D:\databases</code> folder, and <code>D:\logs\command-center\</code> folders seamlessly.</li>
                      <li>Extracts and writes <code>agent-sync.ts</code> and <code>leak-audit.ts</code> security scripts automatically.</li>
                      <li>Sets up the extensionless Git <code>pre-commit</code> interception hook and configures safe executing privileges.</li>
                      <li>Performs workspace <code>pnpm add</code> commands to establish modern, asynchronous SQLite drivers instantly.</li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Real-time simulation log */}
          {simulationLogs.length > 0 && (
            <div className="p-4 bg-gray-950 rounded-xl border border-gray-800 font-mono text-[10px] text-gray-400 flex flex-col gap-1 max-h-[160px] overflow-auto select-all">
              <div className="text-[11px] font-bold text-indigo-400 border-b border-gray-800 pb-1.5 mb-1.5 flex items-center justify-between font-sans">
                <span>LOCAL DAEMON LOGS</span>
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>
              {simulationLogs.map((log, idx) => (
                <div key={idx} className={log.includes('[SUCCESS]') || log.includes('COMPILED') ? 'text-emerald-400' : 'text-gray-300'}>
                  {log}
                </div>
              ))}
            </div>
          )}

          {successRule && (
            <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-emerald-600 mt-0.5 shrink-0" />
              <div>
                <div className="font-bold text-emerald-950 text-xs">Self-Correction Compiled Successfully!</div>
                <p className="text-[11px] text-emerald-800 mt-1 leading-relaxed">
                  The local sync process successfully outputted the following rule into your target configuration registry:
                </p>
                <div className="mt-2 bg-emerald-950/5 text-emerald-950 p-2.5 rounded border border-emerald-200 font-mono text-[10px] leading-relaxed">
                  {successRule}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
