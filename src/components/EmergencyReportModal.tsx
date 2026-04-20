import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, ShieldAlert, User, MessageSquare } from 'lucide-react';
import { Soldier, EmergencyReport } from '../types';

interface Props {
  isOpen: boolean;
  soldiers: Soldier[];
  onClose: () => void;
  onSubmit: (report: Omit<EmergencyReport, 'id' | 'timestamp' | 'presenceCount' | 'totalCount' | 'details'>) => void;
}

export const EmergencyReportModal: React.FC<Props> = ({ isOpen, soldiers, onClose, onSubmit }) => {
  const [commanderName, setCommanderName] = useState('');
  const [note, setNote] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ commanderName, note });
    setCommanderName('');
    setNote('');
  };

  const presentCount = soldiers.filter(s => s.status === 'In' || s.status === 'DutyIn').length;
  const totalCount = soldiers.length;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="glass-panel w-full max-w-lg p-6 border-red-500/50 bg-slate-900 border shadow-2xl shadow-red-500/20"
        >
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-500/20 rounded border border-red-500/30">
                <ShieldAlert className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <h2 className="text-red-500 font-black uppercase tracking-widest text-sm">Báo cáo quân số đột xuất</h2>
                <p className="text-[10px] text-slate-500 uppercase font-bold mt-1">Lệnh từ chỉ huy đơn vị</p>
              </div>
            </div>
            <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="bg-red-500/5 border border-red-500/20 rounded-lg p-4 mb-6">
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">Quân số hiện tại</span>
              <span className="text-red-500 font-black font-mono text-xl">{presentCount} / {totalCount}</span>
            </div>
            <div className="w-full bg-slate-800 h-1.5 mt-2 rounded-full overflow-hidden border border-white/5">
              <div 
                className="bg-red-500 h-full" 
                style={{ width: `${(presentCount / totalCount) * 100}%` }} 
              />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold text-slate-400 tracking-widest flex items-center gap-2">
                <User className="w-3 h-3" />
                Người ra lệnh (Chỉ huy)
              </label>
              <input
                required
                type="text"
                value={commanderName}
                onChange={(e) => setCommanderName(e.target.value)}
                placeholder="VD: Trung tá Nguyễn Văn A"
                className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-slate-200 outline-none focus:border-red-500/50 transition-all placeholder:text-slate-600"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold text-slate-400 tracking-widest flex items-center gap-2">
                <MessageSquare className="w-3 h-3" />
                Ghi chú / Hoàn cảnh
              </label>
              <textarea
                required
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="VD: Kiểm tra báo động lúc 23h00 theo kế hoạch tác chiến..."
                className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-slate-200 outline-none focus:border-red-500/50 transition-all placeholder:text-slate-600 resize-none"
              />
            </div>

            <div className="pt-4 flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2.5 rounded-lg text-[10px] font-black uppercase tracking-widest text-slate-500 border border-white/10 hover:bg-white/5 transition-all"
              >
                Hủy bỏ
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-2.5 rounded-lg text-[10px] font-black uppercase tracking-widest bg-red-600 text-white shadow-lg shadow-red-600/30 hover:bg-red-500 transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-3 h-3" />
                Gửi báo cáo
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
