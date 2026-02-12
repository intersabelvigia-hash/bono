
import React, { useState, useMemo } from 'react';
import { 
  BarChart3, 
  Calendar, 
  Search, 
  FileText, 
  TrendingUp, 
  DollarSign, 
  Download, 
  Filter, 
  Briefcase,
  Layers,
  ArrowRight
} from 'lucide-react';
import { Redemption, Voucher } from '../types';
import { FORMAT_CURRENCY } from '../constants';

interface ReportViewProps {
  redemptions: Redemption[];
  vouchers: Voucher[];
}

const ReportView: React.FC<ReportViewProps> = ({ redemptions, vouchers }) => {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [codeFilter, setCodeFilter] = useState('');

  const filteredRedemptions = useMemo(() => {
    return redemptions.filter(r => {
      const matchesCode = r.voucherCode.toLowerCase().includes(codeFilter.toLowerCase());
      const rDate = new Date(r.date);
      rDate.setHours(0, 0, 0, 0);

      let matchesStart = true;
      if (startDate) {
        const [y, m, d] = startDate.split('-').map(Number);
        const start = new Date(y, m - 1, d);
        matchesStart = rDate >= start;
      }

      let matchesEnd = true;
      if (endDate) {
        const [y, m, d] = endDate.split('-').map(Number);
        const end = new Date(y, m - 1, d);
        matchesEnd = rDate <= end;
      }

      return matchesCode && matchesStart && matchesEnd;
    });
  }, [redemptions, codeFilter, startDate, endDate]);

  const stats = useMemo(() => {
    const totalRedeemedInPeriod = filteredRedemptions.reduce((acc, curr) => acc + curr.amount, 0);
    const count = filteredRedemptions.length;
    
    const globalAvailableBalance = vouchers.reduce((acc, curr) => {
      const isExpired = new Date(curr.expirationDate) < new Date();
      return (curr.status === 'active' && !isExpired) ? acc + curr.currentBalance : acc;
    }, 0);

    return { totalRedeemedInPeriod, count, globalAvailableBalance };
  }, [filteredRedemptions, vouchers]);

  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-fade-in pb-24">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div className="space-y-2">
          <h2 className="text-5xl font-black text-black tracking-tighter flex items-center gap-5">
            <BarChart3 className="w-12 h-12 text-red-600" /> Reportes
          </h2>
          <p className="text-slate-500 font-bold uppercase text-[10px] tracking-[0.4em] ml-1">Análisis de Cartera y Liquidación</p>
        </div>
        <button 
          className="bg-black text-white px-10 py-5 rounded-3xl font-black text-xs uppercase tracking-[0.3em] hover:bg-red-600 shadow-xl transition-all flex items-center gap-3"
          onClick={() => alert('Exportando datos del periodo...')}
        >
          <Download className="w-5 h-5" /> Exportar Datos
        </button>
      </div>

      {/* MÉTRICA CLAVE - Dark Mode style for contrast */}
      <div className="bg-black p-12 md:p-16 rounded-[4rem] shadow-2xl text-white relative overflow-hidden group border-b-[12px] border-red-600">
        <div className="absolute top-0 right-0 p-12 text-white/5 group-hover:text-red-600/10 transition-colors pointer-events-none">
          <Briefcase className="w-64 h-64 rotate-12" />
        </div>
        <div className="relative z-10 space-y-8">
          <div className="flex items-center gap-4">
             <div className="px-4 py-1.5 bg-red-600 text-[10px] font-black uppercase tracking-[0.4em] rounded-full">Cartera Global</div>
             <p className="text-slate-500 text-[11px] font-black uppercase tracking-[0.5em]">Saldo Pendiente de Canje</p>
          </div>
          <div className="space-y-3">
            <p className="text-7xl md:text-9xl font-black tracking-tighter leading-none text-white">
              {FORMAT_CURRENCY(stats.globalAvailableBalance)}
            </p>
            <div className="flex items-center gap-3 text-red-500 font-black uppercase text-sm tracking-widest">
              <ArrowRight className="w-5 h-5" /> Total bonos activos y vigentes en sistema
            </div>
          </div>
        </div>
      </div>

      {/* Filtros */}
      <div className="bg-white p-12 rounded-[3.5rem] shadow-2xl border border-slate-200">
        <div className="flex items-center gap-4 mb-10">
          <Filter className="w-7 h-7 text-red-600" />
          <h3 className="font-black text-black uppercase tracking-[0.3em] text-xs">Periodo de Consulta</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="space-y-4">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Fecha de Inicio</label>
            <div className="relative">
              <Calendar className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-200" />
              <input 
                type="date"
                value={startDate}
                onChange={e => setStartDate(e.target.value)}
                className="w-full pl-16 pr-6 py-6 bg-slate-50 border-2 border-transparent focus:border-red-600 focus:bg-white rounded-3xl outline-none font-black text-black"
              />
            </div>
          </div>
          <div className="space-y-4">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Fecha de Cierre</label>
            <div className="relative">
              <Calendar className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-200" />
              <input 
                type="date"
                value={endDate}
                onChange={e => setEndDate(e.target.value)}
                className="w-full pl-16 pr-6 py-6 bg-slate-50 border-2 border-transparent focus:border-red-600 focus:bg-white rounded-3xl outline-none font-black text-black"
              />
            </div>
          </div>
          <div className="space-y-4">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Referencia QR</label>
            <div className="relative">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-200" />
              <input 
                type="text"
                placeholder="Código bono..."
                value={codeFilter}
                onChange={e => setCodeFilter(e.target.value)}
                className="w-full pl-16 pr-6 py-6 bg-slate-50 border-2 border-transparent focus:border-red-600 focus:bg-white rounded-3xl outline-none font-black text-black"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Resumen Periodo */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="bg-red-600 p-14 rounded-[3.5rem] shadow-2xl text-white flex justify-between items-center overflow-hidden relative group">
          <div className="relative z-10">
            <p className="text-white/60 text-[10px] font-black uppercase tracking-[0.4em] mb-4">Liquidación en Periodo</p>
            <p className="text-7xl font-black tracking-tighter leading-none">{FORMAT_CURRENCY(stats.totalRedeemedInPeriod)}</p>
          </div>
          <DollarSign className="w-48 h-48 absolute -right-8 -bottom-8 opacity-10 text-white group-hover:scale-110 transition-transform" />
        </div>
        <div className="bg-white p-14 rounded-[3.5rem] shadow-2xl border border-slate-200 text-black flex justify-between items-center group">
          <div>
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.4em] mb-4">Cantidad de Operaciones</p>
            <p className="text-8xl font-black text-red-600 leading-none">{stats.count}</p>
          </div>
          <TrendingUp className="w-24 h-24 text-slate-100 group-hover:text-red-50 transition-colors" />
        </div>
      </div>

      {/* Tabla Detalle */}
      <div className="bg-white rounded-[4rem] shadow-2xl overflow-hidden border border-slate-200">
        <div className="p-14 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
          <h3 className="font-black text-3xl text-black tracking-tight uppercase">Histórico del Periodo</h3>
          <span className="bg-black text-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em]">{filteredRedemptions.length} Transacciones</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white">
                <th className="px-14 py-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Fecha</th>
                <th className="px-14 py-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Bono</th>
                <th className="px-14 py-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Referencia Factura</th>
                <th className="px-14 py-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] text-right">Valor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRedemptions.length > 0 ? (
                filteredRedemptions.map(r => (
                  <tr key={r.id} className="hover:bg-slate-50 transition-all group">
                    <td className="px-14 py-10">
                      <div className="font-black text-black text-xl">{new Date(r.date).toLocaleDateString()}</div>
                      <div className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{new Date(r.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                    </td>
                    <td className="px-14 py-10">
                      <span className="bg-black text-white px-5 py-2 rounded-xl font-mono font-black text-sm group-hover:bg-red-600 transition-colors">
                        {r.voucherCode}
                      </span>
                    </td>
                    <td className="px-14 py-10">
                      <div className="flex items-center gap-3 font-black text-slate-800 text-lg">
                        <FileText className="w-6 h-6 text-slate-300" /> {r.invoiceNumber}
                      </div>
                    </td>
                    <td className="px-14 py-10 text-right font-black text-black text-3xl tracking-tighter">
                      {FORMAT_CURRENCY(r.amount)}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="px-14 py-40 text-center">
                    <div className="max-w-xs mx-auto space-y-8">
                      <Layers className="w-20 h-20 text-slate-100 mx-auto" />
                      <p className="text-slate-300 font-black uppercase text-xs tracking-[0.4em] italic text-center">Sin movimientos detectados</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ReportView;
