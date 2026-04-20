import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Search, AlertTriangle, Check } from 'lucide-react';
import { Soldier } from '../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (soldierName: string) => void;
  soldiers: Soldier[];
  title: string;
  subtitle: string;
  conflictCheck: (soldierName: string) => string | null; // Returns error message if conflict
}

export const QuickSoldierPicker: React.FC<Props> = ({ isOpen, onClose, onSelect, soldiers, title, subtitle, conflictCheck }) => {
  const [searchTerm, setSearchTerm] = useState('');

  if (!isOpen) return null;

  const removeAccents = (str: string) => {
    return str.normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D');
  };

  const filteredSoldiers = soldiers.filter(s => {
    const query = removeAccents(searchTerm.toLowerCase());
    return removeAccents(s.name.toLowerCase()).includes(query) || 
           removeAccents(s.rank.toLowerCase()).includes(query);
  });

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="glass-panel w-full max-w-md p-6 border-military-green/50 bg-slate-900 border shadow-2xl"
        >
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-military-green font-black uppercase tracking-widest text-sm">{title}</h2>
              <p className="text-[10px] text-slate-500 uppercase font-bold mt-1">{subtitle}</p>
            </div>
            <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative mb-4">
            <Search className="w-3 h-3 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input 
              autoFocus
              type="text"
              placeholder="Tìm tên hoặc cấp bậc..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-black/40 border border-white/10 rounded-lg pl-9 pr-4 py-2 text-xs text-slate-200 outline-none focus:border-military-green transition-all"
            />
          </div>

          <div className="space-y-1 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
            {/* Special Options */}
            <button
              onClick={() => onSelect('Cơ động')}
              className="w-full text-left px-3 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-military-green/10 hover:border-military-green/30 transition-all group mb-2"
            >
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-400 group-hover:text-military-green uppercase">Cơ động</span>
                <Check className="w-3 h-3 text-military-green opacity-0 group-hover:opacity-100" />
              </div>
            </button>
            <button
              onClick={() => onSelect('Nghỉ')}
              className="w-full text-left px-3 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-red-500/10 hover:border-red-500/30 transition-all group mb-4"
            >
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-400 group-hover:text-red-500 uppercase">Nghỉ</span>
                <Check className="w-3 h-3 text-red-500 opacity-0 group-hover:opacity-100" />
              </div>
            </button>

            {filteredSoldiers.map(s => {
              const conflictMsg = conflictCheck(s.name);
              return (
                <button
                  key={s.id}
                  onClick={() => onSelect(s.name)}
                  className={`w-full text-left px-3 py-2 rounded-lg bg-white/5 border border-white/10 transition-all group flex flex-col gap-1 ${
                    conflictMsg 
                      ? 'hover:bg-red-500/5 hover:border-red-500/20' 
                      : 'hover:bg-military-green/10 hover:border-military-green/30'
                  }`}
                >
                  <div className="flex justify-between items-center w-full">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-slate-200 group-hover:text-white">{s.name}</span>
                      <span className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter">{s.rank} - {s.unit}</span>
                    </div>
                    {!conflictMsg && <Check className="w-3 h-3 text-military-green opacity-0 group-hover:opacity-100" />}
                  </div>
                  {conflictMsg && (
                    <div className="flex items-center gap-1 mt-1 text-[9px] text-red-400 italic bg-red-500/10 px-2 py-0.5 rounded">
                      <AlertTriangle className="w-2.5 h-2.5" />
                      {conflictMsg}
                    </div>
                  )}
                </button>
              );
            })}

            {filteredSoldiers.length === 0 && (
              <div className="text-center py-8 text-slate-500 text-xs italic">
                Không tìm thấy chiến sĩ nào
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
