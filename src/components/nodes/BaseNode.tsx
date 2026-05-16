import React from 'react';
import { Handle, Position, useReactFlow } from '@xyflow/react';
import { X } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface BaseNodeProps {
  id: string;
  title: string;
  icon?: React.ReactNode;
  children?: React.ReactNode;
  selected?: boolean;
  className?: string;
  type?: 'input' | 'output' | 'internal';
}

export const BaseNode: React.FC<BaseNodeProps> = ({
  id,
  title,
  icon,
  children,
  selected,
  className,
  type = 'internal',
}) => {
  const { deleteElements } = useReactFlow();

  const onDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    deleteElements({ nodes: [{ id }] });
  };

  return (
    <div
      className={cn(
        'min-w-[200px] bg-white rounded-xl border border-slate-200 shadow-node overflow-hidden group transition-all duration-200',
        selected && 'border-brand-500 ring-2 ring-brand-500/20 shadow-node-hover',
        className
      )}
    >
      <div className="flex items-center justify-between px-3 py-2 bg-slate-50 border-bottom border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 flex items-center justify-center text-brand-600">
            {icon}
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            {title}
          </span>
        </div>
        <button
          onClick={onDelete}
          className="p-1 hover:bg-slate-200 rounded-md text-slate-400 hover:text-slate-600 transition-colors opacity-0 group-hover:opacity-100"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
      
      <div className="p-3">
        {children}
      </div>
    </div>
  );
};
