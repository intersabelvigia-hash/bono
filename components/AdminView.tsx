
import React, { useState, useRef } from 'react';
import { Search, Plus, Edit2, LayoutDashboard, RefreshCw, Trash2, Filter, User, Ticket, DollarSign, Settings, Image as ImageIcon, Save, Upload, Type } from 'lucide-react';
import { Voucher } from '../types';
import { FORMAT_CURRENCY } from '../constants';
import VoucherForm from './VoucherForm';

interface AdminViewProps {
  vouchers: Voucher[];
  appName: string;
  setAppName: (name: string) => void;
  appSubtitle: string;
  setAppSubtitle: (subtitle: string) => void;
  appLogo: string;
  setAppLogo: (logo: string) => void;
  onAdd: (voucher: Omit<Voucher, 'id'>) => void;
  onUpdate: (voucher: Voucher) => void;
  onDelete: (id: string) => void;
  onReset: () => void;
}

const AdminView: React.FC<AdminViewProps> = ({ 
  vouchers, 
  appName, 
  setAppName, 
  appSubtitle,
  setAppSubtitle,
  appLogo, 
  setAppLogo, 
  onAdd, 
  onUpdate, 
  onDelete, 
  onReset 
}) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingVoucher, setEditingVoucher] = useState<Voucher | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [isEditingIdentity, setIsEditingIdentity] = useState(false);
  const [tempAppName, setTempAppName] = useState(appName);
  const [tempAppSubtitle, setTempAppSubtitle] = useState(appSubtitle);
  const [tempAppLogo, setTempAppLogo] = useState(appLogo);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const stats = {
    total: vouchers.length,
    active: vouchers.filter(v => v.status === 'active').length,
    totalBalance: vouchers.reduce((acc, curr) => acc + curr.currentBalance, 0)
  };

  const filteredVouchers = vouchers.filter(v => 
    v.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.customerName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEditVoucher = (voucher: Voucher) => {
    setEditingVoucher(voucher);
    setIsFormOpen(true);
  };

  const handleSaveVoucher = (data: any) => {
    if (editingVoucher) {
      onUpdate(data as Voucher);
    } else {
      onAdd(data);
    }
    setIsFormOpen(false);
    setEditingVoucher(null);
  };

  const saveIdentity = () => {
    setAppName(tempAppName.trim() || 'BonoCanje QR');
    setAppSubtitle(tempAppSubtitle.trim() || 'Gestión de Vales');
    setAppLogo(tempAppLogo);
    setIsEditingIdentity(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setTempAppLogo(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-10 animate-fade-in pb-20">
      {/* Header & Configuration */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div className="w-full md:w-auto">
          <h2 className="text-5xl font-black text-black tracking-tighter flex items-center gap-4">
            <div className="p-3 bg-red-600 rounded-2xl text-white shadow-xl">
              <LayoutDashboard className="w-10 h-10" />
            </div>
            Gestión Central
          </h2>
          <p className="text-slate-500 mt-3 font-bold uppercase text-[10px] tracking-[0.4em] ml-1">Configuración y Auditoría</p>
        </div>
        <div className="flex flex-wrap gap-4 w-full md:w-auto">
          <button 
            onClick={() => setIsEditingIdentity(!isEditingIdentity)} 
            className={`p-5 rounded-2xl transition-all shadow-sm flex items-center gap-3 font-black text-xs uppercase tracking-widest border-2 ${
              isEditingIdentity ? 'bg-black text-white border-black' : 'bg-white text-slate-500 hover:text-black border-slate-200'
            }`}
          >
            <Settings className="w-6 h-6" />
            <span className="hidden sm:inline">Identidad Visual</span>
          </button>
          <button 
            onClick={onReset} 
            className="p-5 bg-white border-2 border-slate-200 rounded-2xl text-slate-400 hover:text-red-600 transition-all shadow-sm"
            title="Resetear base de datos"
          >
            <RefreshCw className="w-6 h-6" />
          </button>
          <button 
            onClick={() => { setEditingVoucher(null); setIsFormOpen(true); }}
            className="flex-1 md:flex-none bg-red-600 text-white px-10 py-5 rounded-2xl font-black flex items-center justify-center gap-3 hover:bg-black shadow-xl transition-all uppercase tracking-widest text-xs"
          >
            <Plus className="w-5 h-5" /> Agregar Bono
          </button>
        </div>
      </div>

      {/* Identity Configuration Panel */}
      {isEditingIdentity && (
        <div className="bg-white p-12 rounded-[3.5rem] border-2 border-slate-200 shadow-2xl animate-fade-in space-y-10">
          <div className="flex items-center gap-4">
            <ImageIcon className="w-8 h-8 text-red-600" />
            <h3 className="text-3xl font-black uppercase tracking-tight text-black">Ajustes de Marca</h3>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2"><Type className="w-3 h-3" /> Título de la Aplicación</label>
                <input 
                  type="text"
                  value={tempAppName}
                  onChange={(e) => setTempAppName(e.target.value)}
                  className="w-full px-6 py-5 bg-slate-50 border-2 border-slate-100 rounded-2xl outline-none font-black text-black focus:border-red-600 transition-all text-xl"
                  placeholder="Ej: Bonos Mi Empresa"
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2"><Type className="w-3 h-3" /> Subtítulo de la Aplicación</label>
                <input 
                  type="text"
                  value={tempAppSubtitle}
                  onChange={(e) => setTempAppSubtitle(e.target.value)}
                  className="w-full px-6 py-5 bg-slate-50 border-2 border-slate-100 rounded-2xl outline-none font-bold text-slate-700 focus:border-red-600 transition-all"
                  placeholder="Ej: Gestión Profesional de Vales"
                />
              </div>
            </div>

            <div className="space-y-6">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2"><ImageIcon className="w-3 h-3" /> Logo de la Aplicación</label>
              <div className="flex items-center gap-8 p-6 bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-200 group hover:border-red-600/30 transition-all">
                <div className="w-32 h-32 bg-white rounded-2xl overflow-hidden shadow-inner flex items-center justify-center border-2 border-slate-100">
                  {tempAppLogo ? (
                    <img src={tempAppLogo} alt="Previsualización" className="w-full h-full object-contain" />
                  ) : (
                    <ImageIcon className="w-10 h-10 text-slate-200" />
                  )}
                </div>
                <div className="flex-1 space-y-4">
                   <button 
                     onClick={() => fileInputRef.current?.click()}
                     className="w-full py-4 bg-black text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-red-600 transition-all flex items-center justify-center gap-2"
                   >
                     <Upload className="w-4 h-4" /> Buscar en Equipo
                   </button>
                   <button 
                     onClick={() => setTempAppLogo('')}
                     className="w-full py-4 bg-white text-slate-400 border border-slate-200 rounded-xl font-black text-[10px] uppercase tracking-widest hover:text-red-600 transition-all"
                   >
                     Remover Logo
                   </button>
                   <input 
                     ref={fileInputRef}
                     type="file" 
                     accept="image/*"
                     onChange={handleFileChange}
                     className="hidden" 
                   />
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-6 border-t border-slate-100">
            <button 
              onClick={saveIdentity}
              className="bg-red-600 text-white px-12 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.3em] hover:bg-black transition-all flex items-center gap-3 shadow-xl"
            >
              <Save className="w-5 h-5" /> Guardar Identidad
            </button>
          </div>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 text-slate-50 group-hover:text-red-50 transition-colors pointer-events-none">
            <Ticket className="w-24 h-24" />
          </div>
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.3em] mb-4">Total Registros</p>
          <p className="text-6xl font-black text-black leading-none tracking-tighter">{stats.total}</p>
        </div>
        <div className="bg-red-600 p-10 rounded-[3rem] shadow-2xl text-white relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 text-white/10 group-hover:scale-110 transition-transform pointer-events-none">
            <User className="w-24 h-24" />
          </div>
          <p className="text-white/60 text-[10px] font-black uppercase tracking-[0.3em] mb-4">Bonos Activos</p>
          <p className="text-6xl font-black leading-none tracking-tighter">{stats.active}</p>
        </div>
        <div className="bg-black p-10 rounded-[3rem] shadow-2xl text-white border border-slate-800 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 text-white/5 group-hover:text-red-600/10 transition-colors pointer-events-none">
            <DollarSign className="w-24 h-24" />
          </div>
          <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.3em] mb-4">Balance en Circulación</p>
          <p className="text-4xl font-black text-red-600 leading-none tracking-tighter">{FORMAT_CURRENCY(stats.totalBalance)}</p>
        </div>
      </div>

      {/* Voucher Table */}
      <div className="bg-white rounded-[4rem] shadow-2xl overflow-hidden border border-slate-200">
        <div className="p-12 border-b border-slate-100 bg-slate-50 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-2">
            <h3 className="font-black text-3xl text-black tracking-tight uppercase">Base de Datos</h3>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest italic">Edición y monitoreo en tiempo real</p>
          </div>
          
          <div className="relative w-full lg:w-96">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-red-600" />
            <input 
              type="text" 
              placeholder="Buscar por código o cliente..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-16 pr-6 py-6 bg-white border-2 border-slate-200 rounded-3xl outline-none font-black text-sm text-black focus:border-red-600 transition-all placeholder:text-slate-300"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white">
                <th className="px-12 py-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Referencia QR</th>
                <th className="px-12 py-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Beneficiario</th>
                <th className="px-12 py-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Estado</th>
                <th className="px-12 py-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] text-right">Saldo</th>
                <th className="px-12 py-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] text-center">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredVouchers.length > 0 ? (
                filteredVouchers.map((v) => (
                  <tr key={v.id} className="hover:bg-slate-50 transition-all group">
                    <td className="px-12 py-10">
                      <div className="flex flex-col gap-1">
                        <span className="bg-black text-white px-4 py-2 rounded-xl font-mono font-black text-sm w-fit group-hover:bg-red-600 transition-colors">
                          {v.code}
                        </span>
                        <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest ml-1">Vence: {new Date(v.expirationDate).toLocaleDateString()}</span>
                      </div>
                    </td>
                    <td className="px-12 py-10">
                      <div className="font-black text-black text-lg tracking-tight">{v.customerName}</div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Cuenta Vinculada</div>
                    </td>
                    <td className="px-12 py-10">
                      <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                        v.status === 'active' ? 'bg-green-50 text-green-600 border-green-200' : 
                        v.status === 'used' ? 'bg-slate-100 text-slate-400 border-slate-200' : 
                        'bg-red-50 text-red-600 border-red-200'
                      }`}>
                        {v.status === 'active' ? 'Activo' : v.status === 'used' ? 'Canjeado' : 'Vencido'}
                      </span>
                    </td>
                    <td className="px-12 py-10 text-right">
                      <div className="text-2xl font-black text-black group-hover:text-red-600 transition-colors tracking-tighter">
                        {FORMAT_CURRENCY(v.currentBalance)}
                      </div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Base: {FORMAT_CURRENCY(v.initialBalance)}</div>
                    </td>
                    <td className="px-12 py-10">
                      <div className="flex items-center justify-center gap-3">
                        <button 
                          onClick={() => handleEditVoucher(v)}
                          className="p-4 bg-slate-100 text-slate-400 hover:bg-black hover:text-white rounded-2xl transition-all shadow-sm"
                        >
                          <Edit2 className="w-5 h-5" />
                        </button>
                        <button 
                          onClick={() => { if(confirm('¿Eliminar bono?')) onDelete(v.id); }}
                          className="p-4 bg-slate-100 text-slate-400 hover:bg-red-600 hover:text-white rounded-2xl transition-all shadow-sm"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-12 py-32 text-center">
                    <div className="max-w-xs mx-auto space-y-6">
                      <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto border-4 border-slate-100">
                        <Filter className="w-12 h-12 text-slate-200" />
                      </div>
                      <p className="text-slate-400 font-black uppercase text-xs tracking-widest italic text-center">Sin resultados registrados</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isFormOpen && (
        <VoucherForm 
          voucher={editingVoucher}
          onSave={handleSaveVoucher}
          onClose={() => { setIsFormOpen(false); setEditingVoucher(null); }}
          existingCodes={vouchers.map(v => v.code)}
        />
      )}
    </div>
  );
};

export default AdminView;
