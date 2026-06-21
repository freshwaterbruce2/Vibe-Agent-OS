export interface ResearchSection {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  content: string;
  highlights: string[];
}

export interface Citation {
  key: string;
  title: string;
  authors: string;
  year: string;
  venue: string;
  url: string;
  summary: string;
}

export interface MemoryTypeInfo {
  name: string;
  type: 'episodic' | 'semantic' | 'procedural';
  description: string;
  storageMechanism: string;
  retrievalTrigger: string;
  exampleData: string;
  pros: string[];
  cons: string[];
}

export interface MemoryLog {
  id: string;
  timestamp: string;
  type: 'episodic' | 'semantic' | 'procedural';
  input: string;
  decision: string;
  outcome: 'success' | 'failure';
  feedback?: string;
  recalculatedSchema?: string;
}
