import React from 'react';
import { ClipboardList, Plus, Clock, CheckCircle2, AlertCircle, Edit2, Users, Trash2 } from 'lucide-react';
import { Task, Soldier } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface Props {
  tasks: Task[];
  soldiers: Soldier[];
  onAdd: () => void;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onTakeAttendance: (task: Task) => void;
  onUpdateStatus: (taskId: string, status: Task['status'], progress: number) => void;
}

export const TaskManagement: React.FC<Props> = ({ tasks, soldiers, onAdd, onEdit, onDelete, onTakeAttendance, onUpdateStatus }) => {
  const getStatusIcon = (status: Task['status']) => {
    switch (status) {
      case 'Completed': return <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
      case 'Overdue': return <AlertCircle className="w-4 h-4 text-red-500" />;
      default: return <Clock className="w-4 h-4 text-tactical-amber" />;
    }
  };

  const getStatusColor = (status: Task['status']) => {
    switch (status) {
      case 'Completed': return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/30';
      case 'Overdue': return 'text-red-500 bg-red-500/10 border-red-500/30';
      case 'In Progress': return 'text-sky-500 bg-sky-500/10 border-sky-500/30';
      default: return 'text-slate-400 bg-white/5 border-white/10';
    }
  };

  const formatDeadline = (deadline: string) => {
    if (!deadline) return 'Không có hạn';
    // Try to parse if it's ISO/datetime-local format
    if (deadline.includes('T')) {
      try {
        const date = new Date(deadline);
        return date.toLocaleString('vi-VN', {
          hour: '2-digit',
          minute: '2-digit',
          day: '2-digit',
          month: '2-digit',
          year: 'numeric'
        });
      } catch (e) {
        return deadline;
      }
    }
    return deadline;
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="flex justify-between items-center mb-6 px-2">
        <div>
          <h3 className="text-xs uppercase text-military-green font-bold tracking-widest">Hệ thống Nhiệm vụ</h3>
          <p className="text-[10px] text-slate-500 uppercase font-bold mt-1">Phân công & Theo dõi tiến độ</p>
        </div>
        <button 
          onClick={onAdd}
          className="flex items-center gap-2 bg-military-green text-white px-4 py-2 rounded text-[10px] font-black uppercase tracking-widest hover:opacity-90 shadow-lg shadow-military-green/20 transition-all"
        >
          <Plus className="w-3 h-3" />
          Giao nhiệm vụ
        </button>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-4">
        <AnimatePresence mode="popLayout">
          {tasks.map((task) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              key={task.id}
              className="glass-panel p-4 border border-white/5 bg-slate-900/40 group hover:border-military-green/30 transition-all relative overflow-hidden"
            >
              {/* Background Status Indicator */}
              <div className={`absolute top-0 right-0 w-1 h-full ${
                task.status === 'Completed' ? 'bg-emerald-500' : 
                task.status === 'Overdue' ? 'bg-red-500' : 
                task.status === 'In Progress' ? 'bg-sky-500' : 'bg-slate-700'
              }`} />

              <div className="flex justify-between items-start mb-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={`tag ${getStatusColor(task.status)} font-black`}>
                      {task.status}
                    </span>
                    <span className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">
                      {task.frequency === 'Daily' ? 'Hàng ngày' : 
                       task.frequency === 'Weekly' ? 'Hàng tuần' : 
                       task.frequency === 'Monthly' ? 'Hàng tháng' : 'Một lần'}
                    </span>
                    {task.category === 'Training' && (
                      <span className="text-[9px] bg-military-green/20 text-military-green px-2 py-0.5 rounded-full font-black uppercase tracking-tighter flex items-center gap-1">
                        <Users className="w-2.5 h-2.5" />
                        Huấn luyện
                      </span>
                    )}
                  </div>
                  <h4 className="font-bold text-slate-100 text-sm tracking-tight">{task.title}</h4>
                  <p className="text-xs text-slate-400 line-clamp-1">{task.description}</p>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => onEdit(task)}
                    className="p-1.5 rounded bg-white/5 border border-white/10 text-slate-500 hover:text-white transition-colors"
                  >
                    <Edit2 className="w-3 h-3" />
                  </button>
                  <button 
                    onClick={() => onDelete(task.id)}
                    className="p-1.5 rounded bg-white/5 border border-white/10 text-slate-500 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="text-[10px] space-y-1">
                  <span className="text-slate-500 font-bold uppercase block">Hạn chót</span>
                  <span className="text-tactical-amber font-mono font-bold">{formatDeadline(task.deadline)}</span>
                </div>
                <div className="text-[10px] space-y-1">
                  <span className="text-slate-500 font-bold uppercase block">Thành phần tham gia</span>
                  {task.category === 'Training' ? (
                    <span className="text-military-green font-bold uppercase tracking-tighter">Toàn đơn vị (Trừ Chỉ huy)</span>
                  ) : (
                    <div className="flex -space-x-2">
                      {task.assignedTo.slice(0, 3).map(sid => {
                        const s = soldiers.find(sol => sol.id === sid);
                        return (
                          <div key={sid} className="w-6 h-6 rounded-full bg-military-green border-2 border-slate-900 flex items-center justify-center text-[8px] font-black" title={s?.name}>
                            {s?.name.charAt(0)}
                          </div>
                        );
                      })}
                      {task.assignedTo.length > 3 && (
                        <div className="w-6 h-6 rounded-full bg-slate-800 border-2 border-slate-900 flex items-center justify-center text-[8px] font-black">
                          +{task.assignedTo.length - 3}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center text-[10px] uppercase font-bold">
                  <span className="text-slate-500">Tiến độ hoàn thành</span>
                  <span className={task.progress === 100 ? "text-emerald-500" : "text-slate-300"}>{task.progress}%</span>
                </div>
                <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${task.progress}%` }}
                    className={`h-full transition-colors ${
                      task.progress === 100 ? 'bg-emerald-500' : 'bg-military-green'
                    }`}
                  />
                </div>
              </div>

              {task.category === 'Training' && task.attendance && (
                <div className="mb-4 bg-military-green/5 border border-military-green/10 rounded p-2 flex justify-between items-center">
                  <div className="flex gap-4 text-[10px] font-bold uppercase tracking-tight">
                    <span className="text-emerald-500">Có mặt: {task.attendance.filter(a => a.status === 'Present').length}</span>
                    <span className="text-red-500">Vắng: {task.attendance.filter(a => a.status === 'Absent').length}</span>
                  </div>
                  <button 
                    onClick={() => onTakeAttendance(task)}
                    className="text-[9px] font-black uppercase text-military-green hover:underline"
                  >
                    Cập nhật điểm danh
                  </button>
                </div>
              )}

              {task.category === 'Training' && !task.attendance && (
                <div className="mb-4">
                  <button 
                    onClick={() => onTakeAttendance(task)}
                    className="w-full bg-military-green/10 border border-military-green/30 text-military-green text-[9px] font-black uppercase tracking-widest py-2 rounded flex items-center justify-center gap-2 hover:bg-military-green/20 transition-all"
                  >
                    <Users className="w-3 h-3" />
                    Thực hiện điểm danh quân số
                  </button>
                </div>
              )}

              <div className="mt-4 flex gap-2">
                {task.status !== 'Completed' && (
                  <button 
                    onClick={() => onUpdateStatus(task.id, 'Completed', 100)}
                    className="flex-1 bg-white/5 border border-white/10 hover:bg-emerald-500/20 hover:border-emerald-500/50 hover:text-emerald-500 text-[9px] font-black uppercase tracking-widest py-1.5 rounded transition-all"
                  >
                    Hoàn thành
                  </button>
                )}
                {task.status === 'Pending' && (
                  <button 
                    onClick={() => onUpdateStatus(task.id, 'In Progress', 10)}
                    className="flex-1 bg-white/5 border border-white/10 hover:bg-sky-500/20 hover:border-sky-500/50 hover:text-sky-500 text-[9px] font-black uppercase tracking-widest py-1.5 rounded transition-all"
                  >
                    Triển khai
                  </button>
                )}
                {task.status === 'In Progress' && task.progress < 100 && (
                  <button 
                    onClick={() => onUpdateStatus(task.id, 'In Progress', Math.min(task.progress + 20, 99))}
                    className="flex-1 bg-white/5 border border-white/10 hover:bg-tactical-amber/20 hover:border-tactical-amber/50 hover:text-tactical-amber text-[9px] font-black uppercase tracking-widest py-1.5 rounded transition-all"
                  >
                    Cập nhật tiến độ
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
