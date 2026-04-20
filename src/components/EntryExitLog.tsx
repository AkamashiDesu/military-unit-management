import React from 'react';
import { History, MapPin, Clock } from 'lucide-react';
import { EntryExitRecord } from '../types';
import { motion } from 'motion/react';

interface Props {
  records: EntryExitRecord[];
}

export const EntryExitLog: React.FC<Props> = ({ records }) => {
  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-4">
        {records.length === 0 ? (
          <div className="p-8 text-center text-slate-500 border border-dashed border-white/5 rounded italic text-xs">
            Chưa có tín hiệu ra vào ghi nhận
          </div>
        ) : (
          records.map((record, index) => (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              key={record.id}
              className={`p-3 relative rounded bg-white/5 border-l-2 ${
                record.timeIn ? 'border-emerald-500' : 'border-tactical-amber'
              }`}
            >
              <div className="flex justify-between items-start mb-1">
                <div className="font-bold text-slate-200 text-xs tracking-tight">{record.soldierName}</div>
                <div className="text-[10px] font-mono text-slate-500 bg-black/40 px-1 rounded uppercase tracking-widest">{record.timeOut}</div>
              </div>
              
              <div className="text-[10px] space-y-1 text-slate-400 font-medium">
                <div className="flex items-center gap-2">
                  <div className={`w-1 h-1 rounded-full ${record.timeIn ? 'bg-emerald-500' : 'bg-tactical-amber'}`} />
                  <span>{record.timeIn ? `Đã về: ${record.timeIn}` : 'Đang ở ngoài'}</span>
                </div>
                <div className="opacity-70 mt-1 uppercase tracking-tighter truncate">
                  {record.destination} • {record.reason}
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};

