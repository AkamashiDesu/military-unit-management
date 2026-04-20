import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, FileText, Users, MapPin, Clock, Printer, ChevronDown, ShieldAlert } from 'lucide-react';
import { EmergencyReport } from '../types';

interface Props {
  isOpen: boolean;
  report: EmergencyReport | null;
  onClose: () => void;
}

export const EmergencyReportDetail: React.FC<Props> = ({ isOpen, report, onClose }) => {
  if (!isOpen || !report) return null;

  const groupedDetails = report.details.reduce((acc, current) => {
    if (!acc[current.unit]) acc[current.unit] = [];
    acc[current.unit].push(current);
    return acc;
  }, {} as Record<string, typeof report.details>);

  const units = Object.keys(groupedDetails).sort();

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="glass-panel w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden border-white/10 bg-slate-900 shadow-2xl"
        >
          {/* Header */}
          <div className="p-6 border-b border-white/10 flex justify-between items-center bg-slate-900/80 sticky top-0 z-10">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-red-500/10 rounded-lg border border-red-500/20">
                <FileText className="w-6 h-6 text-red-500" />
              </div>
              <div>
                <h2 className="text-xl font-black uppercase text-slate-100 tracking-tighter">Báo cáo chi tiết quân số</h2>
                <div className="flex items-center gap-3 mt-1 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {new Date(report.timestamp).toLocaleString('vi-VN')}</span>
                  <span className="flex items-center gap-1 text-military-green"><Users className="w-3 h-3" /> Tổng hợp: {report.presenceCount}/{report.totalCount}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 rounded bg-white/5 border border-white/10 text-slate-400 hover:text-white transition-all">
                <Printer className="w-5 h-5" />
              </button>
              <button onClick={onClose} className="p-2 rounded bg-white/5 border border-white/10 text-slate-400 hover:text-white transition-all">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
            {/* Meta Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <p className="text-[10px] uppercase font-black text-slate-500 tracking-widest">Người ra lệnh</p>
                <p className="text-sm font-bold text-slate-100 bg-white/5 px-4 py-2 rounded-lg border border-white/5">{report.commanderName}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] uppercase font-black text-slate-500 tracking-widest">Nội dung / Ghi chú</p>
                <p className="text-sm text-slate-300 italic bg-white/5 px-4 py-2 rounded-lg border border-white/5 leading-relaxed">
                  "{report.note}"
                </p>
              </div>
            </div>

            {/* Units Breakdown */}
            <div className="space-y-6">
              <h3 className="text-xs font-black uppercase text-military-green border-l-4 border-military-green pl-3 tracking-[0.2em]">Chi tiết theo phân đội</h3>
              
              <div className="grid grid-cols-1 gap-6">
                {units.map(unit => {
                  const unitSoldiers = groupedDetails[unit];
                  const unitPresent = unitSoldiers.filter(s => s.status === 'In').length;
                  const unitTotal = unitSoldiers.length;

                  return (
                    <div key={unit} className="glass-panel border-white/5 overflow-hidden">
                      <div className="bg-white/5 px-4 py-3 flex justify-between items-center border-b border-white/5">
                        <span className="text-sm font-black text-slate-200 uppercase tracking-wider">{unit}</span>
                        <div className="flex items-center gap-3">
                          <span className="text-[10px] font-bold text-slate-500 uppercase">Hiện diện</span>
                          <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${unitPresent === unitTotal ? 'bg-emerald-500/20 text-emerald-500' : 'bg-red-500/20 text-red-500'}`}>
                            {unitPresent} / {unitTotal}
                          </span>
                        </div>
                      </div>
                      <div className="p-0">
                        <table className="w-full text-left text-xs">
                          <thead>
                            <tr className="bg-black/20 text-[9px] uppercase font-black text-slate-500 tracking-widest border-b border-white/5">
                              <th className="px-4 py-2">Họ và tên</th>
                              <th className="px-4 py-2">Cấp bậc</th>
                              <th className="px-4 py-2 text-center">Trạng thái</th>
                              <th className="px-4 py-2">Lý do vắng / Ghi chú</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/5">
                            {unitSoldiers.map(s => (
                              <tr key={s.soldierId} className="hover:bg-white/5 transition-colors">
                                <td className="px-4 py-3 font-bold text-slate-300">{s.soldierName}</td>
                                <td className="px-4 py-3 text-slate-500">{s.rank}</td>
                                <td className="px-4 py-3 text-center">
                                  <span className={`inline-block w-2 h-2 rounded-full ${s.status === 'In' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]'}`} />
                                </td>
                                <td className="px-4 py-3 text-slate-400 italic">
                                  {s.status === 'Out' ? (s.reason || 'Chưa cập nhật lý do') : '-'}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Total Summary */}
            <div className="mt-8 p-6 bg-slate-900 border border-white/10 rounded-xl relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-5">
                  <ShieldAlert className="w-32 h-32 text-white" />
               </div>
               <h4 className="text-[10px] font-black uppercase text-slate-500 mb-4 tracking-[0.2em]">Tổng hợp cuối báo cáo</h4>
               <div className="grid grid-cols-2 md:grid-cols-4 gap-6 relative z-10">
                  <div>
                    <p className="text-[9px] font-bold text-slate-500 uppercase mb-1">Hiện diện</p>
                    <p className="text-2xl font-black font-mono text-emerald-500">{report.presenceCount}</p>
                  </div>
                  <div>
                    <p className="text-[9px] font-bold text-slate-500 uppercase mb-1">Vắng mặt</p>
                    <p className="text-2xl font-black font-mono text-red-500">{report.totalCount - report.presenceCount}</p>
                  </div>
                  <div>
                    <p className="text-[9px] font-bold text-slate-500 uppercase mb-1">Tổng quân số</p>
                    <p className="text-2xl font-black font-mono text-slate-100">{report.totalCount}</p>
                  </div>
                  <div>
                    <p className="text-[9px] font-bold text-slate-500 uppercase mb-1">Tỉ lệ sẵn sàng</p>
                    <p className="text-2xl font-black font-mono text-military-green">{Math.round((report.presenceCount / report.totalCount) * 100)}%</p>
                  </div>
               </div>
            </div>
          </div>
          
          <div className="p-4 bg-slate-950/50 border-t border-white/10 text-center">
            <p className="text-[9px] text-slate-600 uppercase font-black tracking-[0.3em]">Hệ thống quản lý dân quân tự vệ - Bảo mật tuyệt đối</p>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
