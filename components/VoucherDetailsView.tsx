
import React, { useState } from 'react';
import { ArrowLeft, Ticket, Calendar, User, DollarSign, FileText, CheckCircle2, AlertCircle, MessageSquare } from 'lucide-react';
import { Voucher } from '../types';
import { FORMAT_CURRENCY } from '../constants';

interface VoucherDetailsViewProps {
  voucher: Voucher;
  onBack: () => void;
  onRedeem: (amount: number, invoice: string, notes: string) => void;
}

const VoucherDetailsView: React.FC<VoucherDetailsViewProps> = ({ voucher, onBack, onRedeem }) => {
  const [amount, setAmount] = useState<string>(voucher.currentBalance.toString());
  const [invoice, setInvoice] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const handleRedeem = (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = parseFloat(amount);
    if (isNaN(numericAmount) || numericAmount <= 0) { setError('Monto de liquidación inválido.'); return; }
    if (numericAmount > voucher.currentBalance) { setError('El monto excede el saldo actual del bono.'); return; }
    if (!invoice.trim()) { setError('Número de factura obligatorio para trazabilidad.'); return; }
    onRedeem(numericAmount, invoice.trim(), notes.trim());
  };

  const isExpired = new Date(voucher.expirationDate) < new Date();
  const isActive = voucher.status === 'active' && !isExpired && voucher.currentBalance > 0;

  return (
    <div className="max-w-3xl mx-auto animate-fade-in pb-20">
      <button 
        onClick={onBack}
        className="mb-8 flex items-center gap-3 text-zinc-500 hover:text-red-500 font-black uppercase text-[10px] tracking-[0.3em] transition-all"
      >
        <ArrowLeft className="w-4 h-4" /> Cancelar y Volver
      </button>

      <div className="bg-black rounded-[3.5rem] shadow-2xl overflow-hidden border border-white/5">
        <div className={`p-14 ${isActive ? 'bg-red-600' : 'bg-zinc-950'} text-white relative overflow-hidden`}>
          <div className="absolute top-0 right-0 p-12 opacity-10"><Ticket className="w-56 h-56 rotate-12" /></div>
          <div className="relative z-10">
            <span className="bg-black/20 backdrop-blur-xl border border-white/10 px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.3em]">
              {voucher.status === 'active' && !isExpired ? 'Bono Operativo' : isExpired ? 'Plazo Vencido' : 'Saldo Agotado'}
            </span>
            <h2 className="text-6xl font-black mt-8 tracking-tighter leading-none text-white">{voucher.code}</h2>
            <p className="mt-5 text-white/80 font-bold flex items-center gap-3 uppercase text-xs tracking-widest">
              <User className="w-5 h-5 text-white" /> {voucher.customerName}
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x border-b border-white/5 bg-zinc-900/50">
          <div className="p-10">
            <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-3 flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-red-600" /> Vencimiento
            </p>
            <p className="text-2xl font-black text-white">{new Date(voucher.expirationDate).toLocaleDateString()}</p>
          </div>
          <div className="p-10 text-right">
            <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-3 flex items-center justify-end gap-2">
              <DollarSign className="w-3.5 h-3.5 text-red-600" /> Apertura
            </p>
            <p className="text-2xl font-black text-zinc-400">{FORMAT_CURRENCY(voucher.initialBalance)}</p>
          </div>
        </div>

        <div className="p-14 text-center bg-zinc-950 border-b border-white/5">
          <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.4em] mb-4">Monto Disponible para Canje</p>
          <p className="text-8xl font-black text-white tracking-tighter">{FORMAT_CURRENCY(voucher.currentBalance)}</p>
        </div>

        {isActive ? (
          <div className="p-14 bg-zinc-900">
            <form onSubmit={handleRedeem} className="space-y-10">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-2 h-10 bg-red-600 rounded-full"></div>
                <h3 className="text-2xl font-black text-white uppercase tracking-tight">Registro de Liquidación</h3>
              </div>

              <div className="grid md:grid-cols-2 gap-10">
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Valor a Descontar</label>
                  <div className="relative">
                    <DollarSign className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-red-600" />
                    <input 
                      type="number" 
                      value={amount}
                      onChange={(e) => { setAmount(e.target.value); setError(''); }}
                      className="w-full pl-16 pr-6 py-6 bg-black border-2 border-zinc-800 rounded-[2rem] focus:border-red-600 outline-none font-black text-2xl text-white transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Factura de Venta</label>
                  <div className="relative">
                    <FileText className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-zinc-600" />
                    <input 
                      type="text" 
                      value={invoice}
                      onChange={(e) => { setInvoice(e.target.value); setError(''); }}
                      placeholder="Nº FACTURA"
                      className="w-full pl-16 pr-6 py-6 bg-black border-2 border-zinc-800 rounded-[2rem] focus:border-red-600 outline-none font-black text-2xl text-white transition-all placeholder:text-zinc-800"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Notas de Auditoría</label>
                <div className="relative">
                  <MessageSquare className="absolute left-5 top-5 w-6 h-6 text-zinc-600" />
                  <textarea 
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Escriba observaciones relevantes aquí..."
                    rows={3}
                    className="w-full pl-16 pr-8 py-5 bg-black border-2 border-zinc-800 rounded-[2.5rem] focus:border-red-600 outline-none font-bold text-white resize-none transition-all placeholder:text-zinc-800"
                  />
                </div>
              </div>

              {error && (
                <div className="flex items-center gap-4 p-6 bg-red-600/10 border border-red-600/30 text-red-500 rounded-3xl text-xs font-black uppercase tracking-widest animate-shake">
                  <AlertCircle className="w-6 h-6 shrink-0" /> {error}
                </div>
              )}

              <button 
                type="submit"
                className="w-full py-8 bg-red-600 text-white rounded-[3rem] font-black text-2xl hover:bg-white hover:text-black active:scale-[0.98] transition-all shadow-[0_20px_60px_rgba(220,38,38,0.25)] uppercase tracking-[0.3em]"
              >
                Confirmar Canje
              </button>
            </form>
          </div>
        ) : (
          <div className="p-20 text-center bg-zinc-950">
            <div className="w-24 h-24 bg-zinc-900 rounded-full flex items-center justify-center mx-auto mb-8 border-4 border-zinc-800">
              <AlertCircle className="w-12 h-12 text-red-600" />
            </div>
            <h3 className="text-3xl font-black text-white uppercase tracking-tight">Bono Inhabilitado</h3>
            <p className="text-zinc-500 mt-4 font-bold max-w-sm mx-auto uppercase text-[10px] tracking-widest">Este documento no cumple con los criterios de validez temporal o financiera.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default VoucherDetailsView;
