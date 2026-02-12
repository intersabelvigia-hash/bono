
import React, { useState, useEffect } from 'react';
import { X, Save, User, DollarSign, Calendar, Hash } from 'lucide-react';
import { Voucher } from '../types';

interface VoucherFormProps {
  voucher?: Voucher | null;
  onSave: (voucher: Omit<Voucher, 'id'> & { id?: string }) => void;
  onClose: () => void;
  existingCodes: string[];
}

const VoucherForm: React.FC<VoucherFormProps> = ({ voucher, onSave, onClose, existingCodes }) => {
  const [formData, setFormData] = useState({
    code: '',
    customerName: '',
    initialBalance: '',
    currentBalance: '',
    expirationDate: '',
    status: 'active' as Voucher['status']
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (voucher) {
      setFormData({
        code: voucher.code,
        customerName: voucher.customerName,
        initialBalance: voucher.initialBalance.toString(),
        currentBalance: voucher.currentBalance.toString(),
        expirationDate: voucher.expirationDate,
        status: voucher.status
      });
    }
  }, [voucher]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.code || !formData.customerName || !formData.initialBalance || !formData.expirationDate) {
      setError('Todos los campos son obligatorios.'); return;
    }
    
    const initial = parseFloat(formData.initialBalance);
    const current = formData.currentBalance ? parseFloat(formData.currentBalance) : initial;

    if (current > initial) {
      setError('El saldo actual no puede ser mayor al inicial.'); return;
    }

    onSave({
      id: voucher?.id,
      code: formData.code.toUpperCase(),
      customerName: formData.customerName,
      initialBalance: initial,
      currentBalance: current,
      expirationDate: formData.expirationDate,
      status: formData.status
    });
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100] flex items-center justify-center p-6">
      <div className="bg-white rounded-[3rem] w-full max-w-2xl overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.5)] animate-fade-in border-4 border-black">
        <div className="p-10 border-b-4 border-slate-100 flex justify-between items-center bg-slate-50">
          <h3 className="text-3xl font-black text-black uppercase tracking-tighter">
            {voucher ? 'Modificar Bono' : 'Generar Bono Nuevo'}
          </h3>
          <button onClick={onClose} className="p-3 hover:bg-red-600 hover:text-white rounded-2xl transition-all text-slate-400">
            <X className="w-8 h-8" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-12 space-y-8">
          {error && <div className="bg-red-600 text-white p-6 rounded-2xl text-sm font-black uppercase tracking-widest animate-shake">{error}</div>}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Código QR / Referencia</label>
              <div className="relative">
                <Hash className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-red-600" />
                <input
                  type="text"
                  value={formData.code}
                  onChange={e => setFormData({ ...formData, code: e.target.value })}
                  placeholder="Ej: QR-100"
                  className="w-full pl-12 pr-6 py-5 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-red-600 focus:bg-white outline-none font-black text-lg transition-all"
                />
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Saldo Apertura (COP)</label>
              <div className="relative">
                <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-red-600" />
                <input
                  type="number"
                  value={formData.initialBalance}
                  onChange={e => setFormData({ ...formData, initialBalance: e.target.value })}
                  className="w-full pl-12 pr-6 py-5 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-red-600 focus:bg-white outline-none font-black text-lg transition-all"
                />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Nombre del Beneficiario</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-red-600" />
              <input
                type="text"
                value={formData.customerName}
                onChange={e => setFormData({ ...formData, customerName: e.target.value })}
                placeholder="Nombre completo..."
                className="w-full pl-12 pr-6 py-5 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-red-600 focus:bg-white outline-none font-black text-lg transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Fecha de Expiración</label>
              <input
                type="date"
                value={formData.expirationDate}
                onChange={e => setFormData({ ...formData, expirationDate: e.target.value })}
                className="w-full px-6 py-5 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-red-600 focus:bg-white outline-none font-black text-lg transition-all"
              />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Estado Operativo</label>
              <select
                value={formData.status}
                onChange={e => setFormData({ ...formData, status: e.target.value as any })}
                className="w-full px-6 py-5 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-red-600 focus:bg-white outline-none font-black text-lg appearance-none cursor-pointer"
              >
                <option value="active">🟢 Activo</option>
                <option value="used">⚪ Consumido</option>
                <option value="expired">🔴 Vencido</option>
              </select>
            </div>
          </div>

          {voucher && (
            <div className="p-6 bg-amber-50 border-2 border-amber-100 rounded-2xl space-y-2">
              <label className="text-[10px] font-black text-amber-600 uppercase tracking-widest">Ajuste Manual de Saldo Actual</label>
              <input
                type="number"
                value={formData.currentBalance}
                onChange={e => setFormData({ ...formData, currentBalance: e.target.value })}
                className="w-full px-4 py-3 bg-white border border-amber-200 rounded-xl font-black text-amber-900 outline-none"
              />
              <p className="text-[9px] text-amber-500 font-bold italic">Use este campo solo para correcciones contables directas.</p>
            </div>
          )}

          <div className="pt-6 flex gap-6">
            <button type="button" onClick={onClose} className="flex-1 py-6 bg-slate-100 text-slate-500 rounded-[2rem] font-black uppercase text-xs tracking-widest hover:bg-slate-200 transition-all">Cancelar</button>
            <button type="submit" className="flex-1 py-6 bg-red-600 text-white rounded-[2rem] font-black uppercase text-xs tracking-widest shadow-2xl shadow-red-900/40 hover:bg-black transition-all flex items-center justify-center gap-3">
              <Save className="w-5 h-5" /> {voucher ? 'Aplicar Cambios' : 'Confirmar Registro'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default VoucherForm;
