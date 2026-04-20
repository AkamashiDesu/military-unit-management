import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Save, ClipboardList } from 'lucide-react';
import { Task, TaskFrequency, TaskCategory, Soldier } from '../types';

interface Props {
  isOpen: boolean;
  task?: Task | null;
  soldiers: Soldier[];
  onClose: () => void;
  onSubmit: (taskData: Omit<Task, 'id' | 'createdAt' | 'status' | 'progress' | 'attendance'>) => void;
}

export const TaskModal: React.FC<Props> = ({ isOpen, task, soldiers, onClose, onSubmit }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<TaskCategory>('General');
  const [frequency, setFrequency] = useState<TaskFrequency>('Daily');
  const [deadline, setDeadline] = useState('');
  const [assignedTo, setAssignedTo] = useState<string[]>([]);
  const [requireReporting, setRequireReporting] = useState(false);

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description);
      setCategory(task.category || 'General');
      setFrequency(task.frequency);
      setDeadline(task.deadline);
      setAssignedTo(task.assignedTo);
      setRequireReporting(!!task.requireReporting);
    } else {
      setTitle('');
      setDescription('');
      setCategory('General');
      setFrequency('Once');
      setDeadline('');
      setAssignedTo([]);
      setRequireReporting(false);
    }
  }, [task, isOpen]);

  // Handle category changes - especially for Training
  const handleCategoryChange = (newCategory: TaskCategory) => {
    setCategory(newCategory);
    if (newCategory === 'Training' && !task) {
      // Default to "Everyone except top commanders"
      const defaultIds = soldiers
        .filter(s => !s.rank.includes('Chỉ Huy Trưởng') && !s.rank.includes('Trung Đội Trưởng'))
        .map(s => s.id);
      setAssignedTo(defaultIds);
    }
  };

  if (!isOpen) return null;

  const toggleSoldier = (id: string) => {
    setAssignedTo(prev => 
      prev.includes(id) ? prev.filter(sid => sid !== id) : [...prev, id]
    );
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="glass-panel w-full max-w-lg p-6 border-military-green/50 bg-slate-900 border"
        >
          <div className="flex justify-between items-center mb-6 border-b border-military-green/30 pb-3">
            <div>
              <h2 className="text-military-green font-black uppercase tracking-widest text-sm">
                {task ? 'Cập nhật nhiệm vụ' : 'Giao nhiệm vụ mới'}
              </h2>
              <p className="text-[10px] text-slate-500 uppercase font-bold mt-1">Phân công công tác đơn vị</p>
            </div>
            <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); onSubmit({ title, description, category, frequency, deadline, assignedTo, requireReporting }); }} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-1">
                <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1 tracking-wider">Phân loại</label>
                <select 
                  value={category}
                  onChange={(e) => handleCategoryChange(e.target.value as TaskCategory)}
                  className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-sm text-slate-200 outline-none focus:border-military-green transition-all"
                >
                  <option value="General">Phổ thông</option>
                  <option value="Training">Huấn luyện</option>
                </select>
              </div>
              <div className="col-span-1">
                <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1 tracking-wider">Tên nhiệm vụ</label>
                <input
                  required
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-sm text-slate-200 outline-none focus:border-military-green transition-all"
                  placeholder="VD: Huấn luyện bắn súng"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1 tracking-wider">Mô tả chi tiết</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-sm text-slate-200 outline-none focus:border-military-green transition-all h-20"
                placeholder="Nhập nội dung công việc..."
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1 tracking-wider">Tần suất</label>
                <select 
                  value={frequency}
                  onChange={(e) => setFrequency(e.target.value as TaskFrequency)}
                  className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-sm text-slate-200 outline-none focus:border-military-green transition-all"
                >
                  <option value="Once">Một lần (Giao đến khi xong)</option>
                  <option value="Daily">Hàng ngày</option>
                  <option value="Weekly">Hàng tuần</option>
                  <option value="Monthly">Hàng tháng</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1 tracking-wider">Hạn chót (Không bắt buộc)</label>
                <input
                  type="datetime-local"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-sm text-slate-200 outline-none focus:border-military-green transition-all"
                />
              </div>
            </div>

            <div className="flex items-center gap-3 bg-white/5 p-3 rounded border border-white/10">
              <input
                type="checkbox"
                id="requireReporting"
                checked={requireReporting}
                onChange={(e) => setRequireReporting(e.target.checked)}
                className="w-4 h-4 rounded border-military-green text-military-green focus:ring-military-green bg-black"
              />
              <label htmlFor="requireReporting" className="text-xs font-bold text-slate-300 uppercase tracking-tight cursor-pointer">
                Nhiệm vụ cần báo ra / báo vào doanh trại
              </label>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1 tracking-wider mb-2">
                Phân công chiến sĩ ({assignedTo.length})
                {category === 'Training' && (
                  <span className="ml-2 text-military-green lowercase font-normal italic">
                    (Mặc định toàn đơn vị tham gia, trừ Chỉ huy)
                  </span>
                )}
              </label>
              <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto pr-2 custom-scrollbar">
                {soldiers.map(s => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => toggleSoldier(s.id)}
                    className={`text-left px-3 py-2 rounded text-xs transition-all border ${
                      assignedTo.includes(s.id)
                        ? 'bg-military-green/20 border-military-green text-military-green font-bold'
                        : 'bg-white/5 border-white/10 text-slate-400'
                    }`}
                  >
                    {s.name} - {s.rank}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 flex gap-3 pt-4 border-t border-military-green/20">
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
                {task ? 'Lưu thay đổi' : 'Giao nhiệm vụ'}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
