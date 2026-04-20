import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Save, UserPlus, Camera, Trash2 } from 'lucide-react';
import { Soldier } from '../types';

interface Props {
  isOpen: boolean;
  soldier?: Soldier | null;
  rankOptions: string[];
  unitOptions: string[];
  onClose: () => void;
  onSubmit: (soldierData: Omit<Soldier, 'status'>) => void;
}

export const SoldierModal: React.FC<Props> = ({ isOpen, soldier, rankOptions, unitOptions, onClose, onSubmit }) => {
  const [name, setName] = useState('');
  const [rank, setRank] = useState(rankOptions[0] || 'Chiến sĩ');
  const [unit, setUnit] = useState(unitOptions[0] || '');
  const [avatar, setAvatar] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [permanentAddress, setPermanentAddress] = useState('');
  const [idCardNumber, setIdCardNumber] = useState('');
  const [idCardDate, setIdCardDate] = useState('');
  const [note, setNote] = useState('');

  useEffect(() => {
    if (soldier) {
      setName(soldier.name);
      setRank(soldier.rank);
      setUnit(soldier.unit);
      setAvatar(soldier.avatar || '');
      setPhoneNumber(soldier.phoneNumber || '');
      setBirthDate(soldier.birthDate || '');
      setPermanentAddress(soldier.permanentAddress || '');
      setIdCardNumber(soldier.idCardNumber || '');
      setIdCardDate(soldier.idCardDate || '');
      setNote(soldier.note || '');
    } else {
      setName('');
      setRank(rankOptions[0] || 'Chiến sĩ');
      setUnit(unitOptions[0] || '');
      setAvatar('');
      setPhoneNumber('');
      setBirthDate('');
      setPermanentAddress('');
      setIdCardNumber('');
      setIdCardDate('');
      setNote('');
    }
  }, [soldier, isOpen, rankOptions, unitOptions]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatar(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  if (!isOpen) return null;

  const isCommander = ['Chỉ Huy Trưởng', 'Phó Chỉ Huy Trưởng', 'Trợ Lý Huấn Luyện', 'Trung Đội Trưởng'].includes(rank);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="glass-panel w-full max-w-lg p-6 border-military-green/50 bg-slate-900 border max-h-[90vh] overflow-y-auto custom-scrollbar"
        >
          <div className="flex justify-between items-center mb-6 border-b border-military-green/30 pb-3">
            <div>
              <h2 className="text-military-green font-black uppercase tracking-widest text-sm">
                {soldier ? 'Cập nhật quân nhân' : 'Thêm quân nhân mới'}
              </h2>
              <p className="text-[10px] text-slate-500 uppercase font-bold mt-1">Thông tin chi tiết hồ sơ chiến sĩ</p>
            </div>
            <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={(e) => { 
            e.preventDefault(); 
            
            // Validation: Phone number must be exactly 10 digits
            const phoneRegex = /^[0-9]{10}$/;
            if (phoneNumber && !phoneRegex.test(phoneNumber)) {
              alert('Số điện thoại phải bao gồm đúng 10 chữ số.');
              return;
            }

            const finalUnit = (isCommander && !unit) ? 'Ban Chỉ huy' : unit;
            onSubmit({ 
              id: soldier?.id || '', 
              name, 
              rank, 
              unit: finalUnit,
              avatar,
              phoneNumber,
              birthDate,
              permanentAddress,
              idCardNumber,
              idCardDate,
              note
            }); 
          }} className="space-y-4">
            {/* Avatar Selection */}
            <div className="flex flex-col items-center justify-center gap-2 py-4 bg-white/5 rounded-lg border border-dashed border-white/10 mb-4">
              <div className="relative group">
                <div className="w-20 h-20 rounded-full overflow-hidden bg-slate-800 border-2 border-military-green/50 shadow-xl flex items-center justify-center">
                  {avatar ? (
                    <img src={avatar} alt="Preview" className="w-full h-full object-cover" />
                  ) : (
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-[24px] font-black text-white/20">{name.charAt(0) || '?'}</span>
                    </div>
                  )}
                </div>
                <label className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-all cursor-pointer rounded-full border border-military-green">
                  <Camera className="w-5 h-5 text-white" />
                  <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                </label>
                {avatar && (
                  <button 
                    type="button"
                    onClick={() => setAvatar('')}
                    className="absolute -top-1 -right-1 bg-red-500 border-2 border-slate-900 p-1.5 rounded-full text-white hover:bg-red-400 transition-all shadow-lg scale-75"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                )}
              </div>
              <span className="text-[9px] uppercase font-bold text-slate-500 tracking-widest">Ảnh đại diện</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1 tracking-wider">Họ và tên</label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-sm text-slate-200 outline-none focus:border-military-green transition-all"
                  placeholder="VD: Nguyễn Văn A"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1 tracking-wider">Ngày sinh</label>
                <input
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-sm text-slate-200 outline-none focus:border-military-green transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1 tracking-wider">Chức vụ / Cấp bậc</label>
                <select 
                  value={rank}
                  onChange={(e) => setRank(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-sm text-slate-200 outline-none focus:border-military-green transition-all"
                >
                  {rankOptions.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1 tracking-wider">Số điện thoại</label>
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-sm text-slate-200 outline-none focus:border-military-green transition-all"
                  placeholder="VD: 0912xxxxxx"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1 tracking-wider">Số CCCD</label>
                <input
                  type="text"
                  value={idCardNumber}
                  onChange={(e) => setIdCardNumber(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-sm text-slate-200 outline-none focus:border-military-green transition-all"
                  placeholder="VD: 079203xxxxxx"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1 tracking-wider">Ngày cấp CCCD</label>
                <input
                  type="date"
                  value={idCardDate}
                  onChange={(e) => setIdCardDate(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-sm text-slate-200 outline-none focus:border-military-green transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1 tracking-wider">Ghi chú</label>
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-sm text-slate-200 outline-none focus:border-military-green transition-all"
                  placeholder="Ghi chú thêm..."
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1 tracking-wider">Đơn vị</label>
                <select
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-sm text-slate-200 outline-none focus:border-military-green transition-all"
                >
                  {unitOptions.map(u => <option key={u} value={u}>{u}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1 tracking-wider">Địa chỉ thường trú</label>
              <textarea
                value={permanentAddress}
                onChange={(e) => setPermanentAddress(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-sm text-slate-200 outline-none focus:border-military-green transition-all min-h-[60px] resize-none"
                placeholder="VD: Số 123, Đường ABC, Phường XYZ, TP. HCM"
              />
            </div>

            <div className="mt-8 flex gap-3 pt-4 border-t border-white/5">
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
                {soldier ? <><Save className="w-3 h-3" /> Lưu thay đổi</> : <><UserPlus className="w-3 h-3" /> Thêm chiến sĩ</>}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
