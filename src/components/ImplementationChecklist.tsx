import { useState } from 'react';
import { motion } from 'motion/react';
import { CheckSquare, Square, Award, ArrowUpRight, CheckCircle2, ChevronRight, Activity } from 'lucide-react';

interface ChecklistItem {
  id: string;
  category: string;
  label: string;
  description: string;
  points: number;
  reportSection: string;
}

const initialItems: ChecklistItem[] = [
  {
    id: 'mem_1',
    category: 'Memory Arch',
    label: 'Episodic Store & Embedding Index',
    description: 'We store execution sequences, tools inputted, and final error metrics in Postgres/SQLite with Cosine similarity embeddings.',
    points: 15,
    reportSection: 'memory'
  },
  {
    id: 'mem_2',
    category: 'Memory Arch',
    label: 'Semantic Policy File / Database',
    description: 'We maintain a lightweight key-value guidelines register separate from active logs to load permanent abstract lessons.',
    points: 15,
    reportSection: 'memory'
  },
  {
    id: 'mono_1',
    category: 'Local Monorepo',
    label: '.agent_learning/ file-based Git integration',
    description: 'We compile rules to markdown inside .agent_learning/ and commit them to Git, allowing all workspace agents to read synchronized lessons automatically.',
    points: 20,
    reportSection: 'monorepo'
  },
  {
    id: 'fail_1',
    category: 'Feedback Loop',
    label: 'Offline Mistake Attribution Audit',
    description: 'We intercept failures, run an LLM-led analyzer to locate logic errors, and write strict prevention constraints.',
    points: 20,
    reportSection: 'failures'
  },
  {
    id: 'prune_1',
    category: 'Pruning & Consolidation',
    label: 'DBSCAN Semantic Rule Clustering',
    description: 'We run background tasks to merge overlapping rules or conflicting instructions into a single high-leverage directive.',
    points: 15,
    reportSection: 'pruning'
  },
  {
    id: 'retro_1',
    category: 'Safety & Retrospection',
    label: 'Sandboxed Compilation Verification',
    description: 'All self-generated memory-scripts and procedural actions are executed in isolated shells with zero server mounting privileges.',
    points: 20,
    reportSection: 'retrospection'
  },
  {
    id: 'eval_1',
    category: 'Metrics & Evaluation',
    label: 'Sliding-Window Failure Analytics',
    description: 'We actively track Rolling Task Success Rate and Repeated Error Rates to identify rule regressions over consecutive runs.',
    points: 15,
    reportSection: 'evaluation'
  }
];

interface ImplementationChecklistProps {
  onNavigateToSection: (sectionId: string) => void;
}

export default function ImplementationChecklist({ onNavigateToSection }: ImplementationChecklistProps) {
  const [items, setItems] = useState<ChecklistItem[]>(initialItems);
  const [completedIds, setCompletedIds] = useState<string[]>(['mem_1', 'mem_2', 'mono_1']); // Seed a couple by default

  const handleToggle = (id: string) => {
    setCompletedIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const totalPossiblePoints = items.reduce((acc, curr) => acc + curr.points, 0);
  const currentPoints = items
    .filter(item => completedIds.includes(item.id))
    .reduce((acc, curr) => acc + curr.points, 0);

  const percentage = Math.round((currentPoints / totalPossiblePoints) * 100);

  // Maturity classification
  let maturityTitle = 'Level 1: Amnesic Agent';
  let maturityDesc = 'The agent operates session-by-session. It repeats the exact same errors and relies fully on flat system prompts.';
  let colorClass = 'text-red-700 bg-red-100 border-red-200';

  if (percentage >= 30 && percentage < 60) {
    maturityTitle = 'Level 2: Reactive Reflector';
    maturityDesc = 'Equipped with episodic records and logging loops. Can adapt momentarily but suffers from high redunancy and cognitive bloat.';
    colorClass = 'text-amber-700 bg-amber-100 border-amber-200';
  } else if (percentage >= 60 && percentage < 90) {
    maturityTitle = 'Level 3: Consolidated Learner';
    maturityDesc = 'Maintains specialized semantic registers with active DBSCAN merging algorithms. Secure and structured, minimizing repeated mistakes.';
    colorClass = 'text-indigo-700 bg-indigo-100 border-indigo-200';
  } else if (percentage >= 90) {
    maturityTitle = 'Level 4: Fully Autonomous Self-Improving Orchestrator';
    maturityDesc = 'Possesses isolated runtimes, automated retrospectives, and robust evaluations, allowing completely autonomous, safe skill exploration.';
    colorClass = 'text-emerald-700 bg-emerald-100 border-emerald-200';
  }

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 md:p-6 mb-8">
      <div className="flex items-center gap-2 mb-4">
        <Activity className="h-5 w-5 text-indigo-500" />
        <h3 className="text-lg font-bold text-gray-900">
          Agent Self-Improvement Readiness Assessor
        </h3>
      </div>
      <p className="text-sm text-gray-500 mb-6">
        Map your current agent’s setup to state-of-the-art architectures. Toggle the items to evaluate your score and get curated design blueprints.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Readiness Checklist */}
        <div className="md:col-span-7 flex flex-col gap-3">
          {items.map((item) => {
            const isCompleted = completedIds.includes(item.id);
            return (
              <div 
                key={item.id}
                onClick={() => handleToggle(item.id)}
                className={`p-3.5 rounded-lg border text-left cursor-pointer transition-all flex items-start gap-3 select-none ${
                  isCompleted 
                    ? 'border-indigo-100 bg-indigo-50/40 hover:bg-indigo-50/70' 
                    : 'border-gray-100 hover:border-gray-200 bg-white'
                }`}
              >
                <div className="mt-0.5 text-indigo-600 shrink-0">
                  {isCompleted ? (
                    <CheckSquare className="h-5 w-5 fill-indigo-100 text-indigo-600" />
                  ) : (
                    <Square className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-semibold text-xs text-gray-900 leading-snug">
                      {item.label}
                    </span>
                    <span className="shrink-0 text-[10px] font-semibold text-gray-400">
                      +{item.points} pts
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-500 leading-relaxed mt-1">
                    {item.description}
                  </p>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigateToSection(item.reportSection);
                    }}
                    className="mt-2 inline-flex items-center gap-0.5 text-[10px] text-indigo-600 hover:text-indigo-800 hover:underline font-medium"
                  >
                    Read Blueprint section
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic Scorecard */}
        <div className="md:col-span-5 flex flex-col gap-4">
          <div className="p-5 rounded-xl border border-gray-100 bg-gray-50 flex flex-col items-center justify-center text-center">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">
              Readiness Rating
            </span>
            <div className="text-5xl font-black text-indigo-950 font-mono flex items-baseline gap-1 mt-1">
              {percentage}
              <span className="text-xl text-gray-400 font-normal">%</span>
            </div>

            {/* Visual Gauge bar */}
            <div className="w-full bg-gray-200 h-2 rounded-full mt-4 overflow-hidden">
              <motion.div 
                className="bg-indigo-600 h-2 rounded-full"
                animate={{ width: `${percentage}%` }}
                transition={{ type: 'spring', stiffness: 80 }}
              />
            </div>
            
            <div className="text-[11px] text-gray-500 mt-2.5">
              Score calculated: {currentPoints} / {totalPossiblePoints} available alignment metrics
            </div>
          </div>

          <div className={`p-4 rounded-xl border leading-relaxed ${colorClass}`}>
            <div className="flex items-center gap-2 font-bold text-sm">
              <Award className="h-4.5 w-4.5" />
              {maturityTitle}
            </div>
            <p className="text-xs mt-2 leading-relaxed opacity-90">
              {maturityDesc}
            </p>
          </div>

          <div className="p-4 rounded-xl border border-gray-100 bg-white">
            <h4 className="text-xs font-semibold text-gray-900 uppercase tracking-wide mb-2.5">
              Target Priority Advices
            </h4>
            <div className="flex flex-col gap-2">
              {items
                .filter(item => !completedIds.includes(item.id))
                .slice(0, 2)
                .map(item => (
                  <button
                    key={item.id}
                    onClick={() => onNavigateToSection(item.reportSection)}
                    className="w-full text-left p-2 hover:bg-gray-50 rounded border border-gray-50 font-sans hover:border-gray-100 transition-all flex items-center justify-between text-xs"
                  >
                    <div className="flex items-center gap-1.5 text-gray-700 min-w-0">
                      <ChevronRight className="h-3.5 w-3.5 text-indigo-500 shrink-0" />
                      <span className="truncate">Deploy "{item.label}"</span>
                    </div>
                    <span className="text-[10px] text-indigo-600 shrink-0 font-medium whitespace-nowrap pl-2">
                      Review Blueprint
                    </span>
                  </button>
                ))}
              {completedIds.length === items.length && (
                <div className="text-xs text-green-600 italic flex items-center gap-1.5 py-1">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  Your agent satisfies all continuous self-improvement criteria! Ready for production.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
