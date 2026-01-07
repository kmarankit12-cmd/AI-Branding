import React, { useEffect, useRef } from 'react';
import { LogEntry } from '../types';

interface TerminalLogProps {
  logs: LogEntry[];
}

export const TerminalLog: React.FC<TerminalLogProps> = ({ logs }) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className="bg-slate-900 border border-slate-700 rounded-lg p-4 h-64 overflow-y-auto font-mono text-xs shadow-inner">
      <div className="flex items-center space-x-2 mb-2 sticky top-0 bg-slate-900 pb-2 border-b border-slate-800">
        <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
        <div className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse delay-75"></div>
        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse delay-150"></div>
        <span className="text-slate-400 ml-2">System Operations Log</span>
      </div>
      <div className="space-y-1">
        {logs.map((log, idx) => (
          <div key={idx} className="flex">
            <span className="text-slate-500 mr-2">[{log.timestamp}]</span>
            <span className={`
              ${log.level === 'INFO' ? 'text-blue-400' : ''}
              ${log.level === 'WARN' ? 'text-yellow-400' : ''}
              ${log.level === 'SUCCESS' ? 'text-green-400' : ''}
              ${log.level === 'ERROR' ? 'text-red-500' : ''}
            `}>
              {log.level}: {log.message}
            </span>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  );
};