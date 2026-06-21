import { useState } from 'react';
import { 
  FileText, ShieldCheck, Database, RefreshCw, Scissors, 
  ShieldAlert, TrendingUp, BookOpen, Clock, ExternalLink, BookmarkCheck
} from 'lucide-react';
import { ResearchSection, Citation } from '../types';
import { citations } from '../data';

interface ReportViewerProps {
  section: ResearchSection;
  onNavigateToSection: (sectionId: string) => void;
}

export default function ReportViewer({ section, onNavigateToSection }: ReportViewerProps) {
  const [activeCitationKey, setActiveCitationKey] = useState<string | null>(null);

  // Helper to parse the custom markdown output in reports safely into beautiful HTML
  const formatMarkdown = (text: string) => {
    return text.split('\n\n').map((paragraph, index) => {
      // Check for custom header blocks
      if (paragraph.startsWith('### ')) {
        return (
          <h3 key={index} className="text-base font-bold text-gray-900 mt-6 mb-3 flex items-center gap-2">
            {paragraph.replace('### ', '')}
          </h3>
        );
      }
      if (paragraph.startsWith('#### ')) {
        return (
          <h4 key={index} className="text-sm font-bold text-indigo-950 mt-5 mb-2 uppercase tracking-wide">
            {paragraph.replace('#### ', '')}
          </h4>
        );
      }
      
      // Check for bullet lists
      if (paragraph.startsWith('* ') || paragraph.startsWith('- ')) {
        const listItems = paragraph.split('\n').map((line) => {
          const cleanLine = line.replace(/^[\s*-]+/, '').trim();
          // bold markup resolver
          return (
            <li key={line} className="text-gray-600 text-xs leading-relaxed mb-1.5 list-disc pl-1 ml-4 decoration-indigo-400">
              {resolveBoldTags(cleanLine)}
            </li>
          );
        });
        return <ul key={index} className="space-y-1 my-3">{listItems}</ul>;
      }

      // Check for ordered numbered lists
      if (paragraph.match(/^\d+\.\s/)) {
        const listItems = paragraph.split('\n').map((line) => {
          const cleanLine = line.replace(/^\d+\.\s+/, '').trim();
          return (
            <li key={line} className="text-gray-600 text-xs leading-relaxed mb-1.5 list-decimal pl-1 ml-4">
              {resolveBoldTags(cleanLine)}
            </li>
          );
        });
        return <ol key={index} className="space-y-1 my-3">{listItems}</ol>;
      }

      // Check for tables
      if (paragraph.includes('|') && paragraph.split('\n')[1]?.includes('---')) {
        const rows = paragraph.split('\n').filter(row => row.trim() !== '');
        const tableRows = rows.slice(2).map((row, rIdx) => {
          const cols = row.split('|').filter(c => c.trim() !== '').map(c => c.trim());
          return (
            <tr key={rIdx} className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors">
              {cols.map((col, cIdx) => (
                <td key={cIdx} className="p-3 text-xs text-gray-600 font-sans">
                  {resolveBoldTags(col)}
                </td>
              ))}
            </tr>
          );
        });
        
        const headers = rows[0].split('|').filter(h => h.trim() !== '').map(h => h.trim());

        return (
          <div key={index} className="overflow-x-auto my-5 rounded-xl border border-gray-150">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-gray-50/80 border-b border-gray-150 text-gray-700 font-semibold subtitle-row">
                  {headers.map((header, hIdx) => (
                    <th key={hIdx} className="p-3 text-xs font-bold text-gray-800 bg-gray-50">{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>{tableRows}</tbody>
            </table>
          </div>
        );
      }

      // Check for custom math formulas
      if (paragraph.startsWith('$$') && paragraph.endsWith('$$')) {
        const mathContent = paragraph.replace(/\$\$/g, '').trim();
        return (
          <div key={index} className="my-6 p-4 bg-indigo-50/50 rounded-xl border border-indigo-100/60 flex items-center justify-center font-mono text-xs text-indigo-950 font-bold tracking-wider select-all">
            {mathContent}
          </div>
        );
      }

      // Check for code blocks
      if (paragraph.startsWith('```')) {
        const lines = paragraph.split('\n');
        const lang = lines[0].replace('```', '').trim() || 'typescript';
        const code = lines.slice(1, -1).join('\n');
        return (
          <div key={index} className="my-5 rounded-xl border border-gray-200 bg-gray-900 overflow-hidden font-mono text-[11px] leading-relaxed shadow-sm">
            <div className="flex items-center justify-between px-4 py-2 border-b border-gray-800 bg-gray-950 text-gray-400 text-[10px] font-semibold tracking-wide uppercase">
              <span>{lang} Snippet</span>
              <span className="text-indigo-400">READ-ONLY SANDBOX</span>
            </div>
            <pre className="p-4 overflow-x-auto text-gray-200 whitespace-pre">{code}</pre>
          </div>
        );
      }

      // Default paragraph string render
      return (
        <p key={index} className="text-gray-600 text-xs leading-relaxed mb-4 font-sans">
          {resolveBoldTags(paragraph)}
        </p>
      );
    });
  };

  // Function to resolve **bold text** and `inline code` tags safely
  const resolveBoldTags = (str: string) => {
    // Regex matches bold tags: **text**
    // Regex matches backtick code tags: `code`
    const parts = str.split(/(\*\*.*?\*\*|`.*?`|\[\[.*?\]\])/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="font-semibold text-gray-900">{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return <code key={i} className="bg-gray-100 text-gray-900 font-mono text-[11px] px-1 py-0.5 rounded border border-gray-200">{part.slice(1, -1)}</code>;
      }
      if (part.startsWith('[[') && part.endsWith(']]')) {
        const citationKey = part.slice(2, -2);
        return (
          <button 
            key={i}
            onClick={() => setActiveCitationKey(prev => prev === citationKey ? null : citationKey)}
            className="text-indigo-600 font-semibold hover:underline bg-indigo-50 border border-indigo-100 rounded text-[10px] px-1.5 py-0.5 inline-flex items-center gap-0.5 align-middle ml-1 mr-1"
          >
            Citation: {citationKey}
          </button>
        );
      }
      return part;
    });
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
      {/* Central Report Column */}
      <div className="xl:col-span-8 bg-white rounded-xl border border-gray-100 shadow-sm p-5 md:p-8">
        <div className="flex items-center gap-3 border-b border-gray-100 pb-5 mb-6">
          <div className="p-3 bg-indigo-50 rounded-lg text-indigo-600 shrink-0">
            {section.id === 'summary' && <BookmarkCheck className="h-6 w-6" />}
            {section.id === 'memory' && <Database className="h-6 w-6" />}
            {section.id === 'failures' && <RefreshCw className="h-6 w-6" />}
            {section.id === 'pruning' && <Scissors className="h-6 w-6" />}
            {section.id === 'retrospection' && <ShieldAlert className="h-6 w-6" />}
            {section.id === 'evaluation' && <TrendingUp className="h-6 w-6" />}
            {section.id === 'directory' && <BookOpen className="h-6 w-6" />}
            {section.id === 'risks' && <ShieldCheck className="h-6 w-6" />}
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">{section.title}</h2>
            <p className="text-xs text-gray-500 font-medium mt-1 uppercase tracking-wider">{section.subtitle}</p>
          </div>
        </div>

        <div className="prose prose-sm max-w-none">
          {formatMarkdown(section.content)}
        </div>
      </div>

      {/* Structured Sidebar Cards */}
      <div className="xl:col-span-4 flex flex-col gap-6">
        {/* Core Highlights card */}
        <div className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white rounded-xl shadow-sm p-6">
          <h4 className="text-xs uppercase font-extrabold text-indigo-300 tracking-widest mb-4 flex items-center gap-1.5">
            <BookmarkCheck className="h-4 w-4" />
            Key Insights & Takeaways
          </h4>
          <ul className="space-y-4">
            {section.highlights.map((highlight, index) => (
              <li key={index} className="text-xs leading-relaxed flex gap-3 items-start text-indigo-50">
                <span className="h-5 w-5 bg-indigo-850/50 rounded-full border border-indigo-700/50 flex items-center justify-center font-bold text-[10px] text-indigo-300 shrink-0 mt-0.5">
                  {index + 1}
                </span>
                <span className="font-sans font-medium">{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Dynamic Citation Guide lookup card */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-4 flex items-center gap-1.5">
            <BookOpen className="h-4 w-4 text-gray-400" />
            Citation Library ({citations.length})
          </h4>
          <p className="text-[11px] text-gray-500 mb-4 leading-relaxed">
            Click on any publication reference below to examine its clinical relevance to agent memory consolidation:
          </p>

          <div className="flex flex-col gap-2.5">
            {citations.map((cit) => {
              const isExpanded = activeCitationKey === cit.key;
              return (
                <div 
                  key={cit.key}
                  className={`p-3 rounded-lg border text-left transition-all ${
                    isExpanded 
                      ? 'border-indigo-500 bg-indigo-50/20' 
                      : 'border-gray-50 bg-gray-50/50 hover:bg-gray-50 hover:border-gray-150'
                  }`}
                >
                  <button
                    onClick={() => setActiveCitationKey(isExpanded ? null : cit.key)}
                    className="w-full text-left font-sans flex items-start justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="font-bold text-[11px] text-gray-900 line-clamp-1">{cit.title}</div>
                      <div className="text-[10px] text-gray-500 mt-1">{cit.authors} ({cit.year})</div>
                    </div>
                    <span className="shrink-0 text-[10px] font-mono font-bold text-indigo-700 uppercase bg-indigo-100/50 rounded px-1.5 py-0.5">
                      {cit.key}
                    </span>
                  </button>

                  {isExpanded && (
                    <div className="mt-3 pt-3 border-t border-indigo-100/30 text-[11px] leading-relaxed text-gray-600 animate-slide-down">
                      <div className="font-semibold text-[9px] text-indigo-850 uppercase tracking-wider mb-1">
                        Synthesized Relevance:
                      </div>
                      {cit.summary}
                      <div className="mt-3 flex items-center justify-between text-[10px] text-gray-400">
                        <span className="italic font-medium">{cit.venue}</span>
                        <a 
                          href={cit.url} 
                          target="_blank" 
                          referrerPolicy="no-referrer"
                          className="text-indigo-600 hover:text-indigo-800 flex items-center gap-0.5 hover:underline font-semibold"
                        >
                          ArXiv source
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
