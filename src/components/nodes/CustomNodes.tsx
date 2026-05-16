import React, { useState, useEffect, useRef } from 'react';
import { Handle, Position } from '@xyflow/react';
import { BaseNode } from './BaseNode';
import { 
  Type, 
  Terminal, 
  Cpu, 
  FileText, 
  Database, 
  Clock, 
  Globe, 
  Filter, 
  Zap 
} from 'lucide-react';

// Common Input/Output/LLM Nodes
export const InputNode = ({ id, data, selected }: any) => {
  const [label, setLabel] = useState(data.label || 'Input');
  return (
    <BaseNode id={id} title="Input" icon={<Type className="w-4 h-4" />} selected={selected}>
      <div className="space-y-2">
        <label className="text-[10px] font-medium text-slate-400 uppercase">Field Name</label>
        <input 
          className="w-full text-sm p-2 bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-500"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
        />
      </div>
      <Handle type="source" position={Position.Right} id="out" />
    </BaseNode>
  );
};

export const OutputNode = ({ id, data, selected }: any) => {
  const [label, setLabel] = useState(data.label || 'Output');
  return (
    <BaseNode id={id} title="Output" icon={<Terminal className="w-4 h-4" />} selected={selected}>
      <Handle type="target" position={Position.Left} id="in" />
      <div className="space-y-2">
        <label className="text-[10px] font-medium text-slate-400 uppercase">Output Name</label>
        <input 
          className="w-full text-sm p-2 bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-500"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
        />
      </div>
    </BaseNode>
  );
};

export const LLMNode = ({ id, selected }: any) => {
  return (
    <BaseNode id={id} title="LLM" icon={<Cpu className="w-4 h-4" />} selected={selected}>
      <Handle type="target" position={Position.Left} id="in-prompt" style={{ top: '30%' }} />
      <Handle type="target" position={Position.Left} id="in-system" style={{ top: '70%' }} />
      <div className="text-xs text-slate-500">
        Generative AI model for text completion and reasoning.
      </div>
      <Handle type="source" position={Position.Right} id="out" />
    </BaseNode>
  );
};

// Advanced Text Node Logic
export const TextNode = ({ id, data, selected }: any) => {
  const [text, setText] = useState(data.text || '');
  const [variables, setVariables] = useState<string[]>([]);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    // Auto-resize
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
      
      // Basic width adjustment (simplified)
      const lines = text.split('\n');
      const maxLineLength = Math.max(...lines.map(l => l.length), 20);
      textareaRef.current.style.width = Math.min(Math.max(maxLineLength * 8, 200), 500) + 'px';
    }

    // Dynamic Handles Parsing
    const regex = /\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g;
    const matches = Array.from(text.matchAll(regex)).map(m => m[1]);
    setVariables([...new Set(matches)]);
  }, [text]);

  return (
    <BaseNode id={id} title="Text" icon={<FileText className="w-4 h-4" />} selected={selected} className="min-w-0">
      {variables.map((v, i) => (
        <Handle
          key={v}
          type="target"
          position={Position.Left}
          id={v}
          style={{ top: `${(i + 1) * (100 / (variables.length + 1))}%` }}
        />
      ))}
      <div className="space-y-2">
        <label className="text-[10px] font-medium text-slate-400 uppercase">Text / Template</label>
        <textarea
          ref={textareaRef}
          className="w-full text-sm p-2 bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-500 resize-none overflow-hidden"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type here or use {{ variable }}"
        />
      </div>
      <Handle type="source" position={Position.Right} id="out" />
    </BaseNode>
  );
};

// 5 New Custom Nodes
export const DatabaseNode = ({ id, selected }: any) => (
  <BaseNode id={id} title="Database" icon={<Database className="w-4 h-4" />} selected={selected}>
    <div className="text-[10px] uppercase text-slate-400 font-medium mb-1">Query</div>
    <input className="w-full text-xs p-1.5 bg-slate-50 border border-slate-200 rounded" placeholder="SELECT * FROM..." />
    <Handle type="target" position={Position.Left} id="trigger" style={{ top: '50%' }} />
    <Handle type="source" position={Position.Right} id="results" style={{ top: '50%' }} />
  </BaseNode>
);

export const TimerNode = ({ id, selected }: any) => (
  <BaseNode id={id} title="Delay" icon={<Clock className="w-4 h-4" />} selected={selected}>
    <div className="flex items-center gap-2">
      <input type="number" className="w-16 text-xs p-1.5 bg-slate-50 border border-slate-200 rounded" defaultValue={1000} />
      <span className="text-xs text-slate-500">ms</span>
    </div>
    <Handle type="target" position={Position.Left} id="in" />
    <Handle type="source" position={Position.Right} id="out" />
  </BaseNode>
);

export const APINode = ({ id, selected }: any) => (
  <BaseNode id={id} title="API Call" icon={<Globe className="w-4 h-4" />} selected={selected}>
    <div className="space-y-1">
      <div className="flex gap-1">
        <select className="text-[10px] p-1 bg-slate-50 border border-slate-200 rounded">
          <option>GET</option>
          <option>POST</option>
        </select>
        <input className="flex-1 text-[10px] p-1 bg-slate-50 border border-slate-200 rounded" placeholder="https://api..." />
      </div>
    </div>
    <Handle type="target" position={Position.Left} id="in" />
    <Handle type="source" position={Position.Right} id="out" />
  </BaseNode>
);

export const FilterNode = ({ id, selected }: any) => (
  <BaseNode id={id} title="Filter" icon={<Filter className="w-4 h-4" />} selected={selected}>
    <div className="text-[10px] uppercase text-slate-400 font-medium mb-1">Condition</div>
    <input className="w-full text-xs p-1.5 bg-slate-50 border border-slate-200 rounded" placeholder="x > 10" />
    <Handle type="target" position={Position.Left} id="in" />
    <Handle type="source" position={Position.Right} id="true" style={{ top: '30%' }} />
    <Handle type="source" position={Position.Right} id="false" style={{ top: '70%' }} />
  </BaseNode>
);

export const LogicNode = ({ id, selected }: any) => (
  <BaseNode id={id} title="Logic" icon={<Zap className="w-4 h-4" />} selected={selected}>
    <div className="flex justify-center gap-2 py-1">
      {['AND', 'OR', 'NOT'].map(op => (
        <button key={op} className="px-2 py-1 text-[9px] font-bold bg-slate-100 hover:bg-brand-100 rounded border border-slate-200">
          {op}
        </button>
      ))}
    </div>
    <Handle type="target" position={Position.Left} id="a" style={{ top: '30%' }} />
    <Handle type="target" position={Position.Left} id="b" style={{ top: '70%' }} />
    <Handle type="source" position={Position.Right} id="out" />
  </BaseNode>
);
