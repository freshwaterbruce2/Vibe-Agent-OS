import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Terminal, Play, RotateCcw, AlertTriangle, CheckCircle, 
  HelpCircle, Database, LayoutTemplate, ShieldCheck, Zap, ArrowRight, Save, Cpu
} from 'lucide-react';
import { MemoryLog } from '../types';

const preloadedScenarios = [
  {
    id: 'scen1',
    input: 'Create a massive CSV table parser',
    type: 'procedural',
    expectedOutcome: 'failure',
    failureReason: 'OutOfMemory: RangeError (File exceed 100MB bound)',
    feedback: 'Implement dynamic line streaming instead of reading the whole string first.',
    ruleGenerated: 'When processing CSV files exceeding 50MB, do not use readFileSync; instead, open an incremental stream reader block.'
  },
  {
    id: 'scen2',
    input: 'Configure React Routing transitions',
    type: 'semantic',
    expectedOutcome: 'success',
    ruleGenerated: 'Ensure all route transitions use motion/react instead of standard keyframes for GPU-accelerated client fades.'
  },
  {
    id: 'scen3',
    input: 'Initialize state store using direct window globals',
    type: 'episodic',
    expectedOutcome: 'failure',
    failureReason: 'TypeError: window.globals is undefined in strict frame sandboxes',
    feedback: 'Stop using window namespaces. Utilize custom React Context state hooks or localStorage persistence instead.',
    ruleGenerated: 'Never bind persistent variables to global window nodes in iframe environments. Migrate state scopes to structured store parameters.'
  }
];

export default function MemorySimulator() {
  const [logs, setLogs] = useState<MemoryLog[]>([
    {
      id: 'log-0',
      timestamp: '10:04:12',
      type: 'semantic',
      input: 'Load project file config',
      decision: 'Loaded static guidelines',
      outcome: 'success'
    }
  ]);
  const [selectedScenario, setSelectedScenario] = useState(preloadedScenarios[0]);
  const [simulationStep, setSimulationStep] = useState<'idle' | 'retrieval' | 'execution' | 'feedback' | 'completed'>('idle');
  const [feedbackInput, setFeedbackInput] = useState('');
  const [isSimulating, setIsSimulating] = useState(false);

  // For the flowchart display:
  const [resolvedPrompt, setResolvedPrompt] = useState<string>('');
  const [activeConsoleLog, setActiveConsoleLog] = useState<string[]>([]);

  const addConsoleLine = (line: string, delay: number) => {
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        setActiveConsoleLog(prev => [...prev, `[SYSTEM] ${line}`]);
        resolve();
      }, delay);
    });
  };

  const handleStartSimulation = async () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setSimulationStep('retrieval');
    setActiveConsoleLog([]);
    
    await addConsoleLine(`Task received: "${selectedScenario.input}"`, 200);
    await addConsoleLine('Initializing Hybrid Memory Pager lookup...', 400);

    // Retrieve stage:
    let similarRules = '';
    if (selectedScenario.type === 'procedural') {
      similarRules = 'WARNING: No existing procedural tools found in index for dynamic streaming.';
    } else if (selectedScenario.type === 'episodic') {
      similarRules = 'MATCH FOUND (Episodic Index dist: 0.88): Previous attempt failed with window namespace lock.';
    } else {
      similarRules = 'SYSTEM GUIDE: Standard React layout transitions guidelines retrieved.';
    }

    setResolvedPrompt(`
## Active Core Prompt Context
[SYSTEM personas, workspace root...]

## Dynamic Injected Guidelines (Retrieved from Memory Store):
- ${similarRules}
- Target: ${selectedScenario.input}
    `.trim());

    await addConsoleLine('Synthesizing prompt context... Injected Similar Failures Context.', 600);
    setSimulationStep('execution');

    // Execution stage:
    await addConsoleLine('Booting sandboxed Node execution runner...', 600);
    if (selectedScenario.expectedOutcome === 'failure') {
      await addConsoleLine(`SIMULATION ERROR: ${selectedScenario.failureReason}`, 1000);
      setSimulationStep('feedback');
      setFeedbackInput(selectedScenario.feedback || 'Avoid manual overrides. Use clean modern streams.');
    } else {
      await addConsoleLine('Compilation Success! Test harness passes 6/6 assertions.', 1000);
      setSimulationStep('completed');
      
      const newLogItem: MemoryLog = {
        id: `log-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString(),
        type: selectedScenario.type as any,
        input: selectedScenario.input,
        decision: `Rule Created: ${selectedScenario.ruleGenerated}`,
        outcome: 'success'
      };
      setLogs(prev => [newLogItem, ...prev]);
    }
    setIsSimulating(false);
  };

  const submitFeedbackAndReflect = async () => {
    setSimulationStep('completed');
    await addConsoleLine('Analyzing failure attribution with offline review judge...', 100);
    await addConsoleLine('Rule extraction in progress: distilling error traces...', 400);
    await addConsoleLine(`NEW SEMANTIC RULE WRITTEN: "${selectedScenario.ruleGenerated}"`, 700);

    const newLogItem: MemoryLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString(),
      type: selectedScenario.type as any,
      input: selectedScenario.input,
      decision: `Attributed to memory. Synthesized Rule: ${selectedScenario.ruleGenerated}`,
      outcome: 'failure',
      feedback: feedbackInput,
      recalculatedSchema: selectedScenario.ruleGenerated
    };
    setLogs(prev => [newLogItem, ...prev]);
  };

  const handleReset = () => {
    setSimulationStep('idle');
    setActiveConsoleLog([]);
    setResolvedPrompt('');
    setIsSimulating(false);
  };

  const getCognitiveCommentary = () => {
    switch (simulationStep) {
      case 'retrieval':
        return {
          phase: 'COGNITIVE MEMORY SCAN',
          description: `Querying raw episodic files from Drive D:\\ matching class "${selectedScenario.type}"... Injected failure defense protocols.`,
          color: 'text-indigo-400 bg-indigo-950/40 border-indigo-900/50'
        };
      case 'execution':
        return {
          phase: 'COMPLIANCE SANDBOX EVALUATION',
          description: 'Executing trial assert codes inside Node isolated micro-runner... Auditing linter parameters.',
          color: 'text-violet-400 bg-violet-950/40 border-violet-900/50'
        };
      case 'feedback':
        return {
          phase: 'CRITICAL ATTRIBUTION SYNTHESIS',
          description: `Compile failure isolated: "${selectedScenario.failureReason}". Prompting local model agent for immune rule.`,
          color: 'text-amber-400 bg-amber-950/40 border-amber-900/50'
        };
      case 'completed':
        return {
          phase: 'RULE CONSOLIDATION & STORE',
          description: `Committed immunization guidelines to V:\\ monorepo. Self-correction is active. Future runs are protected.`,
          color: 'text-emerald-400 bg-emerald-950/40 border-emerald-900/50'
        };
      default:
        return {
          phase: 'COGNITIVE SLEEP STATE',
          description: 'Cognitive loop dormant. Select a trial scenario and run simulation to witness active self-healing memory loops.',
          color: 'text-gray-400 bg-gray-950 border-gray-800'
        };
    }
  };

  const comm = getCognitiveCommentary();

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 md:p-6 mb-8 overflow-hidden">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-gray-100">
        <div>
          <span className="bg-indigo-50 text-indigo-700 text-xs font-semibold tracking-wider px-2.5 py-1 rounded-full uppercase">
            Interactive Playground
          </span>
          <h2 className="text-xl font-bold text-gray-900 mt-2 flex items-center gap-2">
            <Zap className="h-5 w-5 text-indigo-500" />
            Agent Continuous Self-Improvement Simulator
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Simulate how an LLM agent executes code, encounters compile or logic failures, and writes self-correcting memory constraints.
          </p>
        </div>

        <button 
          onClick={() => setLogs([{ id: 'log-0', timestamp: '10:04:12', type: 'semantic', input: 'Load project file config', decision: 'Loaded static guidelines', outcome: 'success' }])}
          className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-900 transition-colors px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-gray-50"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Clear Log History
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Scenario Selector & Controls */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
            <h3 className="text-xs font-semibold text-gray-400 tracking-wider uppercase mb-3">
              Select Execution Trial Scenario
            </h3>
            <div className="flex flex-col gap-2.5">
              {preloadedScenarios.map((scen) => (
                <button
                  key={scen.id}
                  onClick={() => {
                    setSelectedScenario(scen);
                    handleReset();
                  }}
                  disabled={isSimulating}
                  className={`w-full text-left p-3 rounded-lg border text-xs leading-relaxed transition-all ${
                    selectedScenario.id === scen.id
                      ? 'bg-white border-indigo-500 shadow-sm text-gray-900 font-medium'
                      : 'bg-white border-gray-200 hover:border-gray-300 text-gray-600'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-semibold uppercase text-[10px] tracking-wide px-1.5 py-0.5 rounded bg-gray-100 text-gray-500">
                      {scen.type} memory trial
                    </span>
                    <span className={`h-2 w-2 rounded-full ${scen.expectedOutcome === 'success' ? 'bg-green-500' : 'bg-amber-500'}`} />
                  </div>
                  <div className="font-medium text-gray-800 line-clamp-1">{scen.input}</div>
                  <div className="text-[11px] text-gray-400 mt-1 line-clamp-1">
                    Expected outcome: {scen.expectedOutcome === 'success' ? 'Clean compilation' : 'Uncaught execution crash'}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            {simulationStep === 'idle' && (
              <button
                onClick={handleStartSimulation}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-4 rounded-lg font-medium text-sm flex items-center justify-center gap-2 shadow-sm transition-all shadow-indigo-100 hover:shadow-indigo-200"
              >
                <Play className="h-4 w-4" />
                Run Trial Simulation
              </button>
            )}

            {simulationStep !== 'idle' && (
              <button
                onClick={handleReset}
                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 py-3 px-4 rounded-lg font-medium text-sm flex items-center justify-center gap-2 transition-all hover:bg-gray-100"
              >
                <RotateCcw className="h-4 w-4" />
                Restart Simulator
              </button>
            )}
          </div>
        </div>

        {/* Visual Pipeline Flows */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="p-4 bg-gray-900 rounded-xl border border-gray-800 text-gray-100 font-mono text-xs flex flex-col min-h-[220px]">
            <div className="flex items-center justify-between border-b border-gray-800 pb-2 mb-3">
              <span className="flex items-center gap-1.5 text-[11px] text-gray-400 font-semibold uppercase tracking-wider">
                <Terminal className="h-3.5 w-3.5 text-indigo-400" />
                Trace Terminal Console
              </span>
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                <span className="h-2 w-2 rounded-full bg-yellow-500" />
                <span className="h-2 w-2 rounded-full bg-green-500" />
              </span>
            </div>

            <div className="flex-1 overflow-y-auto space-y-1.5 max-h-[160px] pb-2 select-all">
              {activeConsoleLog.length === 0 && (
                <div className="text-gray-500 italic flex items-center justify-center h-full pt-10">
                  Click 'Run Trial Simulation' to initialize the agent execution pipeline...
                </div>
              )}
              {activeConsoleLog.map((line, idx) => (
                <div 
                  key={idx} 
                  className={`leading-relaxed ${
                    line.includes('ERROR') ? 'text-red-400 font-bold' : 
                    line.includes('SUCCESS') || line.includes('Success!') ? 'text-green-400 font-semibold' : 
                    line.includes('NEW SEMANTIC') ? 'text-cyan-300 font-bold' : 'text-gray-300'
                  }`}
                >
                  {line}
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Agent Synaptic Mind Map */}
          <div className="bg-gray-950 rounded-xl border border-gray-800 p-4 flex flex-col gap-4 overflow-hidden relative shadow-inner">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-900 pb-3">
              <div>
                <h4 className="text-xs font-extrabold text-indigo-400 font-mono uppercase tracking-widest flex items-center gap-1.5">
                  <Cpu className="h-4 w-4 text-indigo-400 select-none" />
                  Agent Synaptic Mind Map
                </h4>
                <p className="text-[10px] text-gray-500 font-sans mt-0.5">
                  Visualizing multi-drive guidelines flow & failure-attribution synthesis pipeline.
                </p>
              </div>

              {/* Cognitive Status Light */}
              <div className="flex items-center gap-2">
                <span className={`h-2 w-2 rounded-full ${
                  simulationStep === 'idle' ? 'bg-gray-650' :
                  simulationStep === 'completed' ? 'bg-emerald-500 animate-pulse' : 'bg-indigo-500 animate-ping'
                }`} />
                <span className="text-[10px] text-gray-400 font-mono font-bold tracking-wider uppercase">
                  {simulationStep === 'idle' ? 'Dormant' : `Active: ${simulationStep}`}
                </span>
              </div>
            </div>

            {/* Simulated interactive synaptic graph */}
            <div className="relative w-full h-[155px] select-none">
              {/* SVG connection lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 600 150" fill="none">
                {/* 1. DB -> Core (Retrieval Route) */}
                <path
                  d="M 80,75 L 290,75"
                  stroke={simulationStep === 'retrieval' ? '#6366f1' : '#1f2937'}
                  strokeWidth={simulationStep === 'retrieval' ? '2.5' : '1.5'}
                  strokeLinecap="round"
                />
                {simulationStep === 'retrieval' && (
                  <motion.path
                    d="M 80,75 L 290,75"
                    stroke="#a5b4fc"
                    strokeWidth="3.5"
                    strokeDasharray="12, 45"
                    strokeLinecap="round"
                    animate={{ strokeDashoffset: [-120, 0] }}
                    transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
                  />
                )}

                {/* 2. Core -> Sandbox (Execution Route) */}
                <path
                  d="M 290,75 L 500,35"
                  stroke={simulationStep === 'execution' ? '#8b5cf6' : '#1f2937'}
                  strokeWidth={simulationStep === 'execution' ? '2.5' : '1.5'}
                  strokeLinecap="round"
                />
                {simulationStep === 'execution' && (
                  <motion.path
                    d="M 290,75 L 500,35"
                    stroke="#c7d2fe"
                    strokeWidth="3.5"
                    strokeDasharray="12, 45"
                    strokeLinecap="round"
                    animate={{ strokeDashoffset: [-120, 0] }}
                    transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
                  />
                )}

                {/* 3. Sandbox -> Core (Feedback Route) - control curve representation */}
                <path
                  d="M 500,35 Q 395,15 290,75"
                  stroke={simulationStep === 'feedback' ? '#f59e0b' : '#1f2937'}
                  strokeWidth={simulationStep === 'feedback' ? '2.5' : '1.5'}
                  strokeLinecap="round"
                />
                {simulationStep === 'feedback' && (
                  <motion.path
                    d="M 500,35 Q 395,15 290,75"
                    stroke="#fde68a"
                    strokeWidth="3.5"
                    strokeDasharray="12, 45"
                    strokeLinecap="round"
                    animate={{ strokeDashoffset: [0, -120] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                  />
                )}

                {/* 4. Core -> Registry (Consolidation Route) */}
                <path
                  d="M 290,75 L 500,115"
                  stroke={simulationStep === 'completed' ? '#10b981' : '#1f2937'}
                  strokeWidth={simulationStep === 'completed' ? '2.5' : '1.5'}
                  strokeLinecap="round"
                />
                {simulationStep === 'completed' && (
                  <motion.path
                    d="M 290,75 L 500,115"
                    stroke="#a7f3d0"
                    strokeWidth="3.5"
                    strokeDasharray="12, 45"
                    strokeLinecap="round"
                    animate={{ strokeDashoffset: [-120, 0] }}
                    transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
                  />
                )}
              </svg>

              {/* NODE 1: Deep Memory Database */}
              <div 
                className="absolute" 
                style={{ left: '13.33%', top: '50%', transform: 'translate(-50%, -50%)' }}
              >
                <div className="flex flex-col items-center">
                  <motion.div 
                    animate={simulationStep === 'retrieval' ? { scale: [1, 1.15, 1] } : {}}
                    transition={{ repeat: Infinity, duration: 1.8 }}
                    className={`h-11 w-11 rounded-full border flex items-center justify-center transition-all shadow-lg ${
                      simulationStep === 'retrieval'
                        ? 'bg-indigo-950 border-indigo-400 text-indigo-400 shadow-indigo-950/50 ring-2 ring-indigo-500/20'
                        : 'bg-gray-900 border-gray-800 text-gray-400'
                    }`}
                  >
                    <Database className="h-5 w-5" />
                  </motion.div>
                  <span className="text-[9px] font-semibold text-gray-500 mt-1.5 whitespace-nowrap font-mono tracking-wide">
                    Cache Store (D:\)
                  </span>
                </div>
              </div>

              {/* NODE 2: Cognitive Core */}
              <div 
                className="absolute" 
                style={{ left: '48.33%', top: '50%', transform: 'translate(-50%, -50%)' }}
              >
                <div className="flex flex-col items-center">
                  <motion.div 
                    animate={
                      simulationStep !== 'idle'
                        ? { scale: [1, 1.1, 1] } 
                        : {}
                    }
                    transition={{ repeat: Infinity, duration: 2 }}
                    className={`h-13 w-13 rounded-full border flex items-center justify-center transition-all shadow-lg text-white ${
                      simulationStep === 'retrieval' ? 'bg-indigo-900/80 border-indigo-400 shadow-indigo-950' :
                      simulationStep === 'execution' ? 'bg-violet-900/80 border-violet-400 shadow-violet-950' :
                      simulationStep === 'feedback' ? 'bg-amber-950/80 border-amber-400 shadow-amber-950 font-bold' :
                      simulationStep === 'completed' ? 'bg-emerald-950/80 border-emerald-400 shadow-emerald-950' :
                      'bg-gray-900 border-gray-800 text-gray-400'
                    }`}
                  >
                    <motion.div
                      animate={simulationStep !== 'idle' ? { rotate: 360 } : {}}
                      transition={{ scale: 0.9, repeat: Infinity, duration: 12, ease: "linear" }}
                    >
                      <Cpu className="h-5 w-5 text-gray-350" />
                    </motion.div>
                  </motion.div>
                  <span className="text-[10px] font-bold text-gray-300 mt-1.5 whitespace-nowrap tracking-wide">
                    Assembly Engine
                  </span>
                </div>
              </div>

              {/* NODE 3: Sandbox Compiler Validator */}
              <div 
                className="absolute" 
                style={{ left: '83.33%', top: '23.3%', transform: 'translate(-50%, -50%)' }}
              >
                <div className="flex flex-col items-center">
                  <motion.div 
                    animate={simulationStep === 'execution' || simulationStep === 'feedback' ? { scale: [1, 1.12, 1] } : {}}
                    transition={{ repeat: Infinity, duration: 1.6 }}
                    className={`h-10 w-10 rounded-full border flex items-center justify-center transition-all shadow-md ${
                      simulationStep === 'execution'
                        ? 'bg-violet-950 border-violet-400 text-violet-400 shadow-violet-950'
                        : simulationStep === 'feedback'
                        ? 'bg-amber-950/80 border-amber-400 text-amber-400 shadow-amber-950'
                        : 'bg-gray-900 border-gray-800 text-gray-550'
                    }`}
                  >
                    <Terminal className="h-4.5 w-4.5" />
                  </motion.div>
                  <span className="text-[9px] font-semibold text-gray-500 mt-1.5 whitespace-nowrap font-mono tracking-wide">
                    Sandbox Run
                  </span>
                </div>
              </div>

              {/* NODE 4: Immutable Defense Registry */}
              <div 
                className="absolute" 
                style={{ left: '83.33%', top: '76.6%', transform: 'translate(-50%, -50%)' }}
              >
                <div className="flex flex-col items-center">
                  <motion.div 
                    animate={simulationStep === 'completed' ? { scale: [1, 1.15, 1] } : {}}
                    transition={{ repeat: Infinity, duration: 1.8 }}
                    className={`h-10 w-10 rounded-full border flex items-center justify-center transition-all shadow-md ${
                      simulationStep === 'completed'
                        ? 'bg-emerald-950 border-emerald-400 text-emerald-400 shadow-emerald-950'
                        : 'bg-gray-900 border-gray-800 text-gray-550'
                    }`}
                  >
                    <ShieldCheck className="h-4.5 w-4.5" />
                  </motion.div>
                  <span className="text-[9px] font-semibold text-gray-500 mt-1.5 whitespace-nowrap font-mono tracking-wide">
                    Immunize (V:\)
                  </span>
                </div>
              </div>
            </div>

            {/* Active Cogitation explanation overlay */}
            <div className={`p-3 rounded-lg border text-xs leading-relaxed transition-colors duration-300 ${comm.color}`}>
              <div className="font-extrabold text-[10px] tracking-widest font-mono uppercase mb-0.5">
                {comm.phase}
              </div>
              <div className="text-[11px] text-gray-250">
                {comm.description}
              </div>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {simulationStep === 'retrieval' && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="p-4 bg-indigo-50 border border-indigo-100 rounded-xl flex items-start gap-3.5"
              >
                <div className="p-2 bg-indigo-600 rounded-lg text-white mt-0.5">
                  <Database className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <div className="font-bold text-indigo-950 text-sm">Step 1: Memory & Similarity Retrieval</div>
                  <p className="text-indigo-800 text-xs mt-1 leading-relaxed">
                    The simulator queries historical raw episodic buffers and guidelines matching the phrase <code className="bg-indigo-100/70 px-1 py-0.5 rounded text-[11px] font-mono font-semibold text-indigo-950">"{selectedScenario.input}"</code>.
                  </p>
                  <pre className="mt-3 bg-indigo-950/5 text-indigo-950 p-2.5 rounded-lg text-[11px] font-mono leading-relaxed max-h-[110px] overflow-auto border border-indigo-200">
                    {resolvedPrompt}
                  </pre>
                </div>
              </motion.div>
            )}

            {simulationStep === 'execution' && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="p-4 bg-violet-50 border border-violet-100 rounded-xl flex items-start gap-3.5 animate-pulse"
              >
                <div className="p-2 bg-violet-600 rounded-lg text-white mt-0.5">
                  <LayoutTemplate className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <div className="font-bold text-violet-950 text-sm">Step 2: Sandboxed Sandbox Execution</div>
                  <p className="text-violet-800 text-xs mt-1 leading-relaxed">
                    Executing logic code inside the virtual test-harness env... Measuring output constraints, memory, and evaluating linter protocols.
                  </p>
                </div>
              </motion.div>
            )}

            {simulationStep === 'feedback' && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="p-4 bg-amber-50 border border-amber-100 rounded-xl flex flex-col gap-3.5"
              >
                <div className="flex items-start gap-3.5">
                  <div className="p-2 bg-amber-600 rounded-lg text-white mt-0.5">
                    <AlertTriangle className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-amber-950 text-sm">Step 3: Failed Attribution & Corrective Reflection</div>
                    <p className="text-amber-800 text-xs mt-1 leading-relaxed font-sans">
                      The execution crashed. Traditional agents would forget this crash at next call. A self-improving agent halts and requests corrective guidance (from the coder or offline evaluation critic) to build a defense rule.
                    </p>
                  </div>
                </div>

                <div className="bg-white/70 p-3 rounded-lg border border-amber-200 text-xs mt-1">
                  <label className="block font-bold text-amber-950 mb-1.5 uppercase text-[9px] tracking-wider">
                    Distilled Corrective Feedback Context:
                  </label>
                  <input
                    type="text"
                    value={feedbackInput}
                    onChange={(e) => setFeedbackInput(e.target.value)}
                    className="w-full bg-white border border-amber-300 rounded px-2.5 py-1.5 focus:outline-none focus:border-amber-400 font-mono text-xs text-amber-900"
                  />
                  <div className="flex justify-end gap-2 mt-3">
                    <button
                      onClick={submitFeedbackAndReflect}
                      className="bg-amber-600 hover:bg-amber-700 text-white font-medium px-3.5 py-1.5 rounded text-xs flex items-center gap-1.5 shadow-sm transition-colors"
                    >
                      <Save className="h-3.5 w-3.5" />
                      Reflect & Write Memory Update
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {simulationStep === 'completed' && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl flex items-start gap-3.5"
              >
                <div className="p-2 bg-emerald-600 rounded-lg text-white mt-0.5">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <div className="font-bold text-emerald-950 text-sm">Success! State Consolidation Finalized</div>
                  <p className="text-emerald-800 text-xs mt-1 leading-relaxed">
                    The agent isolated the core failure reason and securely updated the semantic guidelines register. During future iterations regarding <code className="bg-emerald-100/70 text-emerald-950 px-1 py-0.5 rounded text-[11px] font-mono leading-relaxed">"{selectedScenario.input}"</code>, this rule will automatically prevent recursion of failures.
                  </p>
                  <div className="mt-3 bg-emerald-950/5 text-emerald-950 p-2.5 rounded-lg border border-emerald-200 font-mono text-[11px] leading-relaxed">
                    <div className="font-semibold text-[10px] text-emerald-800 tracking-wider uppercase mb-1">
                      New Memory Constraint Active Profile:
                    </div>
                    {selectedScenario.ruleGenerated}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* History Log Panel */}
      <div className="mt-6 pt-5 border-t border-gray-100">
        <h3 className="text-xs font-semibold text-gray-400 tracking-wider uppercase mb-3 flex items-center gap-1">
          <Database className="h-3.5 w-3.5 text-gray-400" />
          Active Agent Memory Indexes Log ({logs.length})
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-gray-100 text-gray-500 font-semibold bg-gray-50 rounded-lg">
                <th className="p-2.5 rounded-l-lg">Time</th>
                <th className="p-2.5">Memory Domain</th>
                <th className="p-2.5">Task Description</th>
                <th className="p-2.5">Outcome</th>
                <th className="p-2.5 rounded-r-lg">Attribution Trace / Written Constraint</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                  <td className="p-2.5 text-gray-400 font-mono">{log.timestamp}</td>
                  <td className="p-2.5">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-semibold uppercase ${
                      log.type === 'procedural' ? 'bg-amber-100 text-amber-800' :
                      log.type === 'semantic' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
                    }`}>
                      {log.type}
                    </span>
                  </td>
                  <td className="p-2.5 font-medium text-gray-800">{log.input}</td>
                  <td className="p-2.5">
                    <span className={`flex items-center gap-1 font-semibold ${log.outcome === 'success' ? 'text-green-600' : 'text-amber-600'}`}>
                      {log.outcome === 'success' ? (
                        <CheckCircle className="h-3.5 w-3.5 text-green-500" />
                      ) : (
                        <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
                      )}
                      {log.outcome}
                    </span>
                  </td>
                  <td className="p-2.5 text-gray-500 italic max-w-xs truncate" title={log.decision}>
                    {log.decision}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
