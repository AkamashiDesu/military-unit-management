import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Save, Calendar, Search, AlertTriangle } from 'lucide-react';
import { DayDuty, DutyRole, Soldier } from '../types';

interface Props {
  isOpen: boolean;
  dayDuty: DayDuty | null;
  roles: DutyRole[];
  soldiers: Soldier[];
  onClose: () => void;
  onSubmit: (assignments: DayDuty['assignments']) => void;
  conflictCheck?: (soldierName: string) => string | null;
}

export const DutyModal: React.FC<Props> = ({ isOpen, dayDuty, roles, soldiers, onClose, onSubmit, conflictCheck }) => {
  const [assignments, setAssignments] = useState<DayDuty['assignments']>({});
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (dayDuty) {
      setAssignments(dayDuty.assignments);
    }
  }, [dayDuty, isOpen]);

  if (!isOpen || !dayDuty) return null;

  const removeAccents = (str: string) => {
    return str.normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D');
  };

  const filteredSoldiers = soldiers.filter(s => {
    const normalizedQuery = removeAccents(searchTerm.toLowerCase());
    const name = removeAccents(s.name.toLowerCase());
    const rank = removeAccents(s.rank.toLowerCase());
    return name.includes(normalizedQuery) || rank.includes(normalizedQuery);
  });

  const handleUpdateAssignment = (roleId: string, index: number, value: string) => {
    setAssignments(prev => {
      const current = [...(prev[roleId] || [])];
      current[index] = value;
      return { ...prev, [roleId]: current };
    });
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="glass-panel w-full max-w-2xl p-6 border-military-green/50 bg-slate-900 border"
        >
          <div className="flex justify-between items-center mb-4 border-b border-military-green/30 pb-3">
            <div>
              <h2 className="text-military-green font-black uppercase tracking-widest text-sm">
                Phân công trực: {dayDuty.day}
              </h2>
              <p className="text-[10px] text-slate-500 uppercase font-bold mt-1">Cập nhật danh sách trực ban & công tác</p>
            </div>
            <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative mb-6">
            <Search className="w-3 h-3 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input 
              type="text"
              placeholder="Tìm kiếm chiến sĩ nhanh (tên, cấp bậc)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-black/20 border border-white/5 rounded pl-8 pr-4 py-2 text-[10px] text-slate-300 outline-none focus:border-military-green/50 transition-all uppercase tracking-widest"
            />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-slate-500 hover:text-white uppercase font-black"
              >
                Xóa
              </button>
            )}
          </div>

          <form onSubmit={(e) => { e.preventDefault(); onSubmit(assignments); }} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 max-h-[50vh] overflow-y-auto pr-2 custom-scrollbar">
              {roles.map(role => (
                <div key={role.id} className="space-y-2">
                  <label className="block text-[10px] uppercase font-bold text-military-green tracking-wider bg-military-green/10 px-2 py-1 rounded">
                    {role.name}
                  </label>
                  <div className="space-y-2">
                    {Array.from({ length: role.count }).map((_, i) => {
                      const currentValue = assignments[role.id]?.[i] || '';
                      
                      // Check for conflicts: 
                      // 1. External conflicts (from App state: night watch, other days)
                      const externalConflict = currentValue ? conflictCheck?.(currentValue) : null;
                      
                      // 2. Internal conflicts (within the current modal session)
                      const isInternalConflict = currentValue && currentValue !== 'Cơ động' && currentValue !== 'Nghỉ' && 
                        Object.values(assignments).flat().filter(name => name === currentValue).length > 1;
                      
                      const conflictMsg = externalConflict || (isInternalConflict ? 'Đã được chọn trong danh sách này' : null);
                      
                      return (
                        <div key={`${role.id}-${i}`} className="space-y-1">
                          <div className="flex gap-2">
                            <select
                              value={currentValue}
                              onChange={(e) => handleUpdateAssignment(role.id, i, e.target.value)}
                              className={`flex-1 bg-black/40 border rounded px-3 py-2 text-sm text-slate-200 outline-none transition-all ${
                                conflictMsg ? 'border-red-500/50 shadow-[0_0_10px_rgba(239,68,68,0.1)]' : 'border-white/10 focus:border-military-green'
                              }`}
                            >
                              <option value="">-- Chọn chiến sĩ --</option>
                              {/* Always include the current value if it's not in the filtered list and not a special value */}
                              {currentValue && currentValue !== 'Cơ động' && currentValue !== 'Nghỉ' && !filteredSoldiers.some(s => s.name === currentValue) && (
                                <option value={currentValue}>{currentValue} (Đã chọn)</option>
                              )}
                              {filteredSoldiers.map(s => (
                                <option key={s.id} value={s.name}>{s.name} ({s.rank})</option>
                              ))}
                              <option value="Cơ động">Cơ động</option>
                              <option value="Nghỉ">Nghỉ</option>
                            </select>
                          </div>
                          {conflictMsg && (
                            <div className="flex items-center gap-1.5 text-[9px] text-red-400 font-bold bg-red-500/10 px-2 py-1 rounded border border-red-500/20 animate-pulse">
                              <AlertTriangle className="w-2.5 h-2.5" />
                              {conflictMsg}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex gap-3 pt-6 border-t border-white/10">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2 rounded text-[10px] font-black uppercase tracking-widest text-slate-500 border border-white/10 hover:bg-white/5 transition-all"
              >
                Hủy bỏ
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-2 rounded text-[10px] font-black uppercase tracking-widest bg-military-green text-white shadow-lg shadow-military-green/20 hover:opacity-90 transition-all flex items-center justify-center gap-2"
              >
                <Save className="w-3 h-3" />
                Lưu phân công
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
