import React from 'react';
import { useReactFlow } from '@xyflow/react';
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

const NODE_TYPES = [
  { type: 'input', label: 'Input', icon: <Type className="w-4 h-4" /> },
  { type: 'output', label: 'Output', icon: <Terminal className="w-4 h-4" /> },
  { type: 'llm', label: 'LLM', icon: <Cpu className="w-4 h-4" /> },
  { type: 'text', label: 'Text', icon: <FileText className="w-4 h-4" /> },
  { type: 'database', label: 'Database', icon: <Database className="w-4 h-4" /> },
  { type: 'timer', label: 'Timer', icon: <Clock className="w-4 h-4" /> },
  { type: 'api', label: 'API', icon: <Globe className="w-4 h-4" /> },
  { type: 'filter', label: 'Filter', icon: <Filter className="w-4 h-4" /> },
  { type: 'logic', label: 'Logic', icon: <Zap className="w-4 h-4" /> },
];

export const Toolbar = () => {
  const { addNodes } = useReactFlow();

  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  const onClick = (type: string) => {
    const newNode = {
      id: `node_${Date.now()}`,
      type,
      position: { x: 250, y: 250 },
      data: { label: `${type} node` },
    };
    addNodes(newNode);
  };

  return (
    <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 p-3 bg-white border border-slate-200 shadow-lg rounded-2xl overflow-x-auto max-w-[90vw]">
      {NODE_TYPES.map((node) => (
        <div
          key={node.type}
          className="flex flex-col items-center justify-center p-2 min-w-[64px] h-[64px] cursor-pointer bg-slate-50 hover:bg-brand-50 border border-slate-100 hover:border-brand-200 rounded-xl transition-all active:scale-95"
          onDragStart={(event) => onDragStart(event, node.type)}
          onClick={() => onClick(node.type)}
          draggable
        >
          <div className="text-brand-600 mb-1">
            {node.icon}
          </div>
          <span className="text-[10px] font-medium text-slate-600">{node.label}</span>
        </div>
      ))}
    </div>
  );
};
