import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, User, Phone, Calendar, MapPin, Shield, Map as MapIcon, Edit2 } from 'lucide-react';
import { Soldier } from '../types';

interface Props {
  isOpen: boolean;
  soldier: Soldier | null;
  onClose: () => void;
  onEdit: (soldier: Soldier) => void;
  activeDuties: string[];
}

export const SoldierDetailModal: React.FC<Props> = ({ isOpen, soldier, onClose, onEdit, activeDuties }) => {
  if (!isOpen || !soldier) return null;

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return 'Chưa cập nhật';
    const date = new Date(dateStr);
    return date.toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const statusLabel = soldier.status === 'In' ? 'Tại doanh trại' : 
                     soldier.status === 'DutyIn' ? 'Nhiệm vụ tại doanh trại' :
                     soldier.status === 'DutyOut' ? 'Nhiệm vụ ngoài doanh trại' : 'Vắng mặt';

  const dotClass = soldier.status === 'In' ? 'dot-active' : 
                  soldier.status === 'DutyIn' ? 'dot-duty-in' :
                  soldier.status === 'DutyOut' ? 'dot-duty-out' : 'dot-away';

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="glass-panel w-full max-w-md overflow-hidden bg-slate-900 border border-military-green/30 shadow-2xl"
        >
          {/* Header/Cover */}
          <div className="h-24 bg-gradient-to-r from-slate-800 to-military-green/20 relative">
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-black/40 text-white/70 hover:text-white hover:bg-black/60 transition-all z-10"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Profile Section */}
          <div className="px-6 pb-6 -mt-12 relative">
            <div className="flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-slate-900 bg-slate-800 shadow-2xl mb-4 relative ring-2 ring-military-green/50">
                {soldier.avatar ? (
                  <img src={soldier.avatar} alt={soldier.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-slate-800 text-3xl font-black text-white/20">
                    {soldier.name.charAt(0)}
                  </div>
                )}
                <div className={`absolute bottom-1 right-1 w-5 h-5 rounded-full border-4 border-slate-900 shadow-lg ${
                  soldier.status === 'In' ? 'bg-emerald-500' : 
                  soldier.status === 'DutyIn' ? 'bg-blue-400' :
                  soldier.status === 'DutyOut' ? 'bg-purple-400' : 'bg-tactical-amber'
                }`} />
              </div>
              
              <h2 className="text-xl font-black text-slate-100 uppercase tracking-tight mb-1">{soldier.name}</h2>
              <div className="flex items-center gap-2 mb-4">
                <span className="px-2 py-0.5 rounded bg-military-green/20 text-military-green text-[10px] font-black uppercase tracking-widest border border-military-green/30">
                  {soldier.rank}
                </span>
                <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">•</span>
                <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">{soldier.unit}</span>
              </div>

              {/* Status Badge */}
              <div className="w-full py-3 px-4 bg-white/5 rounded-lg border border-white/10 mb-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className={`status-dot ${dotClass}`} />
                  <span className="text-xs font-bold text-slate-300 uppercase tracking-tighter">{statusLabel}</span>
                </div>
                {activeDuties.length > 0 && (
                  <div className="flex gap-1">
                    {activeDuties.map((duty, idx) => (
                      <span key={idx} className="text-[8px] px-2 py-0.5 rounded bg-military-green/20 text-military-green font-black uppercase border border-military-green/30">
                        {duty}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Info Grid */}
              <div className="w-full space-y-4 text-left">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-white/5 rounded text-slate-400">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div>
                    <label className="block text-[9px] uppercase font-bold text-slate-500 tracking-wider">Ngày sinh</label>
                    <p className="text-sm font-mono text-slate-300">{formatDate(soldier.birthDate)}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 bg-white/5 rounded text-slate-400">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <label className="block text-[9px] uppercase font-bold text-slate-500 tracking-wider">Số điện thoại</label>
                    <p className="text-sm font-mono text-slate-300">{soldier.phoneNumber || 'Chưa cập nhật'}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 bg-white/5 rounded text-slate-400">
                    <Shield className="w-4 h-4" />
                  </div>
                  <div>
                    <label className="block text-[9px] uppercase font-bold text-slate-500 tracking-wider">Số CCCD</label>
                    <p className="text-sm font-mono text-slate-300">{soldier.idCardNumber || 'Chưa cập nhật'}</p>
                    {soldier.idCardDate && (
                      <p className="text-[10px] text-slate-500 mt-0.5">Ngày cấp: {formatDate(soldier.idCardDate)}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 bg-white/5 rounded text-slate-400">
                    <MapIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <label className="block text-[9px] uppercase font-bold text-slate-500 tracking-wider">Địa chỉ thường trú</label>
                    <p className="text-xs leading-relaxed text-slate-300">{soldier.permanentAddress || 'Chưa cập nhật'}</p>
                  </div>
                </div>

                {soldier.note && (
                  <div className="mt-4 p-3 bg-military-green/5 border border-military-green/10 rounded">
                    <label className="block text-[9px] uppercase font-bold text-military-green tracking-wider mb-1">Ghi chú</label>
                    <p className="text-xs italic text-slate-400">{soldier.note}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          <div className="p-4 bg-black/40 border-t border-white/5 flex gap-3">
            <button 
              onClick={() => onEdit(soldier)}
              className="flex-1 flex items-center justify-center gap-2 py-2 rounded text-[10px] font-black uppercase tracking-widest text-military-green border border-military-green/30 hover:bg-military-green/10 transition-all"
            >
              <Edit2 className="w-3 h-3" />
              Chỉnh sửa hồ sơ
            </button>
            <button 
              onClick={onClose}
              className="flex-1 py-2 rounded text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white hover:bg-white/5 transition-all"
            >
              Đóng hồ sơ
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
