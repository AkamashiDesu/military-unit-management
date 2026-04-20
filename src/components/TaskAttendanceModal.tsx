import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, X as CloseIcon, Save, Users } from 'lucide-react';
import { Task, Soldier, TaskAttendance } from '../types';

interface Props {
  isOpen: boolean;
  task: Task | null;
  soldiers: Soldier[];
  onClose: () => void;
  onSubmit: (taskId: string, attendance: TaskAttendance[]) => void;
}

export const TaskAttendanceModal: React.FC<Props> = ({ isOpen, task, soldiers, onClose, onSubmit }) => {
  const [attendance, setAttendance] = useState<TaskAttendance[]>([]);

  useEffect(() => {
    if (task) {
      if (task.attendance && task.attendance.length > 0) {
        setAttendance(task.attendance);
      } else {
        // Initialize with assigned soldiers OR everyone if it's training
        let targetSoldiersIds = task.assignedTo;
        
        if (task.category === 'Training' && targetSoldiersIds.length === 0) {
           targetSoldiersIds = soldiers
            .filter(s => !['Chỉ huy trưởng', 'Trung đội trưởng'].includes(s.rank))
            .map(s => s.id);
        }

        const initial = targetSoldiersIds.map(sid => ({
          soldierId: sid,
          status: 'Present' as const,
        }));
        setAttendance(initial);
      }
    }
  }, [task, isOpen]);

  if (!isOpen || !task) return null;

  // Use either assignedTo or the calculated list for display
  const soldiersToDisplay = task.category === 'Training' && task.assignedTo.length === 0
    ? soldiers.filter(s => !['Chỉ huy trưởng', 'Trung đội trưởng'].includes(s.rank))
    : soldiers.filter(s => task.assignedTo.includes(s.id));

  const updateStatus = (soldierId: string, status: 'Present' | 'Absent') => {
    setAttendance(prev => prev.map(a => 
      a.soldierId === soldierId ? { ...a, status, reason: status === 'Present' ? undefined : a.reason } : a
    ));
  };

  const updateReason = (soldierId: string, reason: string) => {
    setAttendance(prev => prev.map(a => 
      a.soldierId === soldierId ? { ...a, reason } : a
    ));
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="glass-panel w-full max-w-xl p-6 border-military-green/50 bg-slate-900 border"
        >
          <div className="flex justify-between items-center mb-6 border-b border-military-green/30 pb-3">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-military-green/20 rounded border border-military-green/30 text-military-green">
                <Users className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-military-green font-black uppercase tracking-widest text-sm">
                  Điểm danh quân số
                </h2>
                <p className="text-[10px] text-slate-500 uppercase font-bold mt-1">Nhiệm vụ: {task.title}</p>
              </div>
            </div>
            <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-2 custom-scrollbar">
            {soldiersToDisplay.map(s => {
              const sid = s.id;
              const record = attendance.find(a => a.soldierId === sid);
              
              return (
                <div key={sid} className="bg-white/5 border border-white/10 rounded-lg p-3 space-y-3">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm font-bold text-slate-200">{s?.name}</p>
                      <p className="text-[10px] text-slate-500 uppercase font-bold">{s?.rank} - {s?.unit}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => updateStatus(sid, 'Present')}
                        className={`flex items-center gap-1 px-3 py-1 rounded text-[10px] font-black uppercase transition-all border ${
                          record?.status === 'Present'
                            ? 'bg-emerald-500/20 border-emerald-500 text-emerald-500'
                            : 'bg-white/5 border-white/10 text-slate-500'
                        }`}
                      >
                        <Check className="w-3 h-3" />
                        Có mặt
                      </button>
                      <button
                        onClick={() => updateStatus(sid, 'Absent')}
                        className={`flex items-center gap-1 px-3 py-1 rounded text-[10px] font-black uppercase transition-all border ${
                          record?.status === 'Absent'
                            ? 'bg-red-500/20 border-red-500 text-red-500'
                            : 'bg-white/5 border-white/10 text-slate-500'
                        }`}
                      >
                        <CloseIcon className="w-3 h-3" />
                        Vắng mặt
                      </button>
                    </div>
                  </div>

                  {record?.status === 'Absent' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="pt-2"
                    >
                      <label className="block text-[9px] uppercase font-bold text-slate-500 mb-1">Lý do vắng mặt</label>
                      <input
                        type="text"
                        value={record.reason || ''}
                        onChange={(e) => updateReason(sid, e.target.value)}
                        placeholder="VD: Trực Đảng Ủy (Sơn Kỳ), Đang làm nhiệm vụ khác..."
                        className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-xs text-slate-200 outline-none focus:border-red-500 transition-all"
                      />
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex gap-3 pt-6 border-t border-white/10">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 rounded text-[10px] font-black uppercase tracking-widest text-slate-500 border border-white/10 hover:bg-white/5 transition-all"
            >
              Hủy bỏ
            </button>
            <button
              onClick={() => onSubmit(task.id, attendance)}
              className="flex-1 px-4 py-2 rounded text-[10px] font-black uppercase tracking-widest bg-military-green text-white shadow-lg shadow-military-green/20 hover:opacity-90 transition-all flex items-center justify-center gap-2"
            >
              <Save className="w-3 h-3" />
              Lưu điểm danh
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
