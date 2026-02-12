
import React, { useState } from 'react';
import { History, Search, Download, FileText, Calendar, Filter, X, MessageSquare } from 'lucide-react';
import { Redemption } from '../types';
import { FORMAT_CURRENCY } from '../constants';

interface HistoryViewProps {
  redemptions: Redemption[];
}

const HistoryView: React.FC<HistoryViewProps> = ({ redemptions }) => {
  const [filterTerm, setFilterTerm] = useState('');

  const filteredRedemptions = redemptions.filter(r => 
    r.voucherCode.toLowerCase().includes(filterTerm.toLowerCase()) ||
    r.invoiceNumber.toLowerCase().includes(filterTerm.toLowerCase()) ||
    (r.notes && r.notes.toLowerCase().includes(filterTerm.toLowerCase()))
  );

  return (
    <div className="max-w-6xl mx-auto animate-fade-in pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
        <div className="space-y-2">
          <h2 className="text-5xl font-black text-black tracking-tighter flex items-center gap-5">
            <div className="p-4 bg-black rounded-3xl text-white shadow-xl">
              <History className="w-10 h-10 text-red-600" />
            </div>
            Transacciones
          </h2>
          <p className="text-slate-500 font-bold uppercase text-[10px] tracking-[0.3em] ml-1">Auditoría Global de Canjes</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-5 w-full md:w-auto">
          <div className="relative flex-1 sm:w-96">
            <Filter className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-red-600" />
            <input 
              type="text" 
              placeholder="Filtro rápido (Factura, Notas...)" 
              value={filterTerm}
              onChange={(e) => setFilterTerm(e.target.value)}
              className="w-full pl-16 pr-12 py-5 bg-white border-2 border-slate-200 rounded-[2rem] text-sm font-black shadow-sm focus:border-red-600 outline-none transition-all"
            />
            {filterTerm && (
              <button onClick={() => setFilterTerm('')} className="absolute right-5 top-1/2 -translate-y-1/2 p-2 hover:bg-slate-100 rounded-full">
                <X className="w-5 h-5 text-slate-400" />
              </button>
            )}
          </div>
          <button className="bg-black text-white px-10 py-5 rounded-[2rem] font-black text-xs uppercase tracking-widest hover:bg-red-600 transition-all shadow-xl">
            Exportar
          </button>
        </div>
      </div>

      <div className="bg-white rounded-[4rem] shadow-2xl overflow-hidden border border-slate-200">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50">
                <th className="px-12 py-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Fecha y Hora</th>
                <th className="px-12 py-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Identificación</th>
                <th className="px-12 py-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Observaciones</th>
                <th className="px-12 py-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] text-right">Monto Liquidado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRedemptions.length > 0 ? (
                filteredRedemptions.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50 transition-all group">
                    <td className="px-12 py-10">
                      <div className="flex items-center gap-6">
                        <div className="w-14 h-14 bg-white border border-slate-100 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-red-600 group-hover:text-white transition-all shadow-sm">
                          <Calendar className="w-7 h-7" />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-black font-black text-lg">{new Date(item.date).toLocaleDateString()}</span>
                          <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{new Date(item.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-12 py-10">
                      <div className="flex flex-col gap-2">
                        <span className="w-fit bg-black text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest group-hover:bg-red-600 transition-colors">
                          {item.voucherCode}
                        </span>
                        <div className="flex items-center gap-2 text-slate-500 text-[10px] font-black uppercase">
                          <FileText className="w-3 h-3 text-red-600" /> Factura: <span className="text-black">{item.invoiceNumber}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-12 py-10">
                       {item.notes ? (
                         <div className="flex items-start gap-3 max-w-[280px]">
                           <MessageSquare className="w-5 h-5 text-slate-300 shrink-0 mt-1" />
                           <p className="text-sm text-slate-600 font-medium italic leading-relaxed line-clamp-2">"{item.notes}"</p>
                         </div>
                       ) : (
                         <span className="text-slate-200 text-[10px] font-black uppercase tracking-widest italic">Sin notas</span>
                       )}
                    </td>
                    <td className="px-12 py-10 text-right">
                      <span className="text-3xl font-black text-black group-hover:text-red-600 transition-colors tracking-tighter">
                        {FORMAT_CURRENCY(item.amount)}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="px-12 py-32 text-center text-slate-200 uppercase font-black text-xs tracking-[0.5em] italic">No hay registros para mostrar</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default HistoryView;
