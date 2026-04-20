import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, Briefcase, AlertCircle } from 'lucide-react';
import { Task } from '../types';

interface Props {
  isOpen: boolean;
  soldierNames: string[];
  soldierIds: string[];
  tasks?: Task[];
  onClose: () => void;
  onSubmit: (reason: string, destination: string, isSuddenTask?: boolean, taskId?: string) => void;
}

export const ActionModal: React.FC<Props> = ({ isOpen, soldierNames, soldierIds, tasks = [], onClose, onSubmit }) => {
  const [reason, setReason] = useState('Công tác');
  const [destination, setDestination] = useState('Địa phương');
  const [selectedTaskId, setSelectedTaskId] = useState('');

  // Get tasks assigned to ANY of these soldiers
  const relevantTasks = tasks.filter(t => 
    t.status !== 'Completed' && t.assignedTo.some(id => soldierIds.includes(id))
  );

  useEffect(() => {
    if (reason === 'Công tác' && relevantTasks.length > 0) {
      setSelectedTaskId(relevantTasks[0].id);
      setDestination(relevantTasks[0].title);
    } else if (reason === 'Nhiệm vụ đột xuất') {
      setDestination('');
      setSelectedTaskId('');
    } else if (reason !== 'Công tác') {
      setSelectedTaskId('');
      if (reason === 'Trực Đảng Ủy (Sơn Kỳ)') setDestination('Đảng ủy / Ủy ban');
      else setDestination('Địa phương');
    }
  }, [reason, JSON.stringify(soldierIds)]);

  if (!isOpen) return null;

  const handleTaskChange = (taskId: string) => {
    setSelectedTaskId(taskId);
    if (taskId === 'Khác') {
      setDestination('');
    } else {
      const task = relevantTasks.find(t => t.id === taskId);
      if (task) setDestination(task.title);
    }
  };

  const handleConfirm = () => {
    onSubmit(reason, destination, reason === 'Nhiệm vụ đột xuất', selectedTaskId !== 'Khác' ? selectedTaskId : undefined);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="glass-panel w-full max-w-md p-6 border-military-green/50 bg-slate-900 border"
        >
          <div className="flex justify-between items-center mb-6 border-b border-military-green/30 pb-3">
            <div>
              <h2 className="text-military-green font-black uppercase tracking-widest text-sm">Lệnh báo vắng</h2>
              <p className="text-[10px] text-slate-500 uppercase font-bold mt-1 max-h-12 overflow-y-auto">
                Chiến sĩ: {soldierNames.length > 3 
                  ? `${soldierNames.slice(0, 3).join(', ')} và ${soldierNames.length - 3} người khác` 
                  : soldierNames.join(', ')}
              </p>
            </div>
            <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1 tracking-wider">Lý do vắng mặt</label>
              <select 
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-sm text-slate-200 outline-none focus:border-military-green transition-all font-bold"
              >
                <option value="Công tác">Công tác (Nhiệm vụ)</option>
                <option value="Trực Đảng Ủy (Sơn Kỳ)">Trực Đảng Ủy (Sơn Kỳ)</option>
                <option value="Đi tranh thủ">Đi tranh thủ (Phép)</option>
                <option value="Học tập">Học tập / Tập huấn</option>
                <option value="Nhiệm vụ đột xuất">Nhiệm vụ đột xuất</option>
              </select>
            </div>

            {reason === 'Công tác' && relevantTasks.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="space-y-2 bg-military-green/5 p-3 rounded border border-military-green/20"
              >
                <label className="flex items-center gap-2 text-[10px] uppercase font-bold text-military-green tracking-wider">
                  <Briefcase className="w-3 h-3" />
                  Chọn nhiệm vụ đã giao
                </label>
                <select 
                  value={selectedTaskId}
                  onChange={(e) => handleTaskChange(e.target.value)}
                  className="w-full bg-black/40 border border-military-green/30 rounded px-3 py-2 text-sm text-slate-200 outline-none focus:border-military-green transition-all"
                >
                  {relevantTasks.map(t => (
                    <option key={t.id} value={t.id}>{t.title} {t.requireReporting ? '(Cần báo vắng)' : ''}</option>
                  ))}
                  <option value="Khác">Khác...</option>
                </select>
              </motion.div>
            )}

            {reason === 'Nhiệm vụ đột xuất' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="space-y-2 bg-red-500/5 p-3 rounded border border-red-500/20"
              >
                <label className="flex items-center gap-2 text-[10px] uppercase font-bold text-red-500 tracking-wider">
                  <AlertCircle className="w-3 h-3" />
                  Chi tiết nhiệm vụ đột xuất
                </label>
                <p className="text-[9px] text-slate-500 italic lowercase font-normal">
                  (Hệ thống sẽ tự động tạo nhiệm vụ mới cho quân nhân này)
                </p>
                <input
                  autoFocus
                  required
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full bg-black/40 border border-red-500/30 rounded px-3 py-2 text-sm text-slate-200 outline-none focus:border-red-500 transition-all"
                  placeholder="VD: Áp giải đối tượng, Bảo vệ hiện trường..."
                />
              </motion.div>
            )}

            {reason !== 'Nhiệm vụ đột xuất' && (
              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1 tracking-wider">
                  {reason === 'Công tác' ? 'Nội dung công tác' : 'Điểm đến / Địa điểm'}
                </label>
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-sm text-slate-200 outline-none focus:border-military-green transition-all"
                  placeholder="Nhập địa điểm hoặc nội dung..."
                />
              </div>
            )}
          </div>

          <div className="mt-8 flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 rounded text-[10px] font-black uppercase tracking-widest text-slate-500 border border-white/10 hover:bg-white/5 transition-all"
            >
              Hủy lệnh
            </button>
            <button
              onClick={handleConfirm}
              className={`flex-1 px-4 py-2 rounded text-[10px] font-black uppercase tracking-widest text-white shadow-lg transition-all flex items-center justify-center gap-2 ${
                reason === 'Nhiệm vụ đột xuất' 
                  ? 'bg-red-600 shadow-red-600/20 hover:bg-red-500' 
                  : 'bg-military-green shadow-military-green/20 hover:opacity-90'
              }`}
            >
              <Send className="w-3 h-3" />
              Xác nhận đi
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
