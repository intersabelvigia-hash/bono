
import React, { useState, useEffect } from 'react';
import { LayoutDashboard, QrCode, History, Settings, LogOut, BarChart3 } from 'lucide-react';
import { Voucher, Redemption, ViewMode } from './types';
import { INITIAL_VOUCHERS } from './constants';
import ScannerView from './components/ScannerView';
import VoucherDetailsView from './components/VoucherDetailsView';
import HistoryView from './components/HistoryView';
import AdminView from './components/AdminView';
import ReportView from './components/ReportView';

const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('scan');
  const [vouchers, setVouchers] = useState<Voucher[]>([]);
  const [redemptions, setRedemptions] = useState<Redemption[]>([]);
  const [selectedVoucher, setSelectedVoucher] = useState<Voucher | null>(null);
  
  // Estados de Identidad Visual
  const [appName, setAppName] = useState('BonoCanje QR');
  const [appSubtitle, setAppSubtitle] = useState('Gestión Profesional de Vales');
  const [appLogo, setAppLogo] = useState(''); // Base64 del logo
  
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const savedVouchers = localStorage.getItem('vouchers');
    const savedRedemptions = localStorage.getItem('redemptions');
    const savedAppName = localStorage.getItem('app_name');
    const savedAppSubtitle = localStorage.getItem('app_subtitle');
    const savedAppLogo = localStorage.getItem('app_logo');
    const hasInitialized = localStorage.getItem('app_initialized');
    
    if (savedVouchers) {
      setVouchers(JSON.parse(savedVouchers));
    } else if (!hasInitialized) {
      setVouchers(INITIAL_VOUCHERS);
      localStorage.setItem('app_initialized', 'true');
    }

    if (savedRedemptions) {
      setRedemptions(JSON.parse(savedRedemptions));
    }

    if (savedAppName) setAppName(savedAppName);
    if (savedAppSubtitle) setAppSubtitle(savedAppSubtitle);
    if (savedAppLogo) setAppLogo(savedAppLogo);
  }, []);

  useEffect(() => {
    localStorage.setItem('vouchers', JSON.stringify(vouchers));
    localStorage.setItem('redemptions', JSON.stringify(redemptions));
    localStorage.setItem('app_name', appName);
    localStorage.setItem('app_subtitle', appSubtitle);
    localStorage.setItem('app_logo', appLogo);
  }, [vouchers, redemptions, appName, appSubtitle, appLogo]);

  const handleScan = (code: string) => {
    setLoading(true);
    setTimeout(() => {
      const voucher = vouchers.find(v => v.code.toUpperCase() === code.toUpperCase());
      if (voucher) {
        setSelectedVoucher(voucher);
        setViewMode('details');
      } else {
        alert("Bono no encontrado en el sistema.");
      }
      setLoading(false);
    }, 600);
  };

  const handleRedeem = (amount: number, invoice: string, notes: string) => {
    if (!selectedVoucher) return;

    const newRedemption: Redemption = {
      id: Math.random().toString(36).substr(2, 9),
      voucherId: selectedVoucher.id,
      voucherCode: selectedVoucher.code,
      amount: amount,
      invoiceNumber: invoice,
      notes: notes,
      date: new Date().toISOString(),
    };

    const updatedVouchers = vouchers.map(v => {
      if (v.id === selectedVoucher.id) {
        const newBalance = v.currentBalance - amount;
        return {
          ...v,
          currentBalance: newBalance,
          status: newBalance <= 0 ? 'used' : 'active'
        } as Voucher;
      }
      return v;
    });

    setRedemptions([newRedemption, ...redemptions]);
    setVouchers(updatedVouchers);
    setSelectedVoucher(null);
    setViewMode('history');
  };

  const addVoucher = (newVoucher: Omit<Voucher, 'id'>) => {
    const voucher: Voucher = { ...newVoucher, id: Math.random().toString(36).substr(2, 9) };
    setVouchers([voucher, ...vouchers]);
  };

  const updateVoucher = (updatedVoucher: Voucher) => {
    setVouchers(vouchers.map(v => v.id === updatedVoucher.id ? updatedVoucher : v));
  };

  const deleteVoucher = (id: string) => {
    setVouchers(vouchers.filter(v => v.id !== id));
  };

  const resetDatabase = () => {
    if (confirm('¿ESTÁ SEGURO? Se borrarán todos los bonos e historial. Esta acción es irreversible.')) {
      setVouchers([]);
      setRedemptions([]);
      localStorage.setItem('vouchers', JSON.stringify([]));
      localStorage.setItem('redemptions', JSON.stringify([]));
      localStorage.setItem('app_initialized', 'true');
      alert('Sistema reiniciado.');
    }
  };

  const appInitials = appName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row font-inter antialiased text-slate-900">
      {/* Sidebar Navigation - Black Background to contrast with White Main */}
      <nav className="w-full md:w-28 lg:w-72 bg-black flex flex-col items-center py-10 z-50 sticky top-0 h-screen border-r border-slate-200">
        <div className="mb-14 flex flex-col items-center gap-2 px-6 w-full">
          {appLogo ? (
            <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-2xl bg-white flex items-center justify-center p-1">
              <img src={appLogo} alt="Logo" className="w-full h-full object-contain rounded-xl" />
            </div>
          ) : (
            <div className="w-16 h-16 bg-red-600 rounded-2xl flex items-center justify-center text-white font-black shadow-lg text-2xl transform hover:rotate-3 transition-transform cursor-pointer">
              {appInitials || 'QR'}
            </div>
          )}
          <div className="hidden lg:block text-center mt-4 max-w-full overflow-hidden w-full">
            <h1 className="text-xl font-black text-white tracking-tighter truncate px-4 leading-tight">{appName}</h1>
            <span className="text-[9px] font-black uppercase text-red-500 tracking-[0.3em] block mt-1">{appSubtitle}</span>
          </div>
        </div>

        <div className="flex-1 flex flex-row md:flex-col gap-4 px-6 w-full overflow-y-auto">
          {[
            { id: 'scan', icon: QrCode, label: 'Escanear' },
            { id: 'history', icon: History, label: 'Movimientos' },
            { id: 'reports', icon: BarChart3, label: 'Informes' },
            { id: 'admin', icon: LayoutDashboard, label: 'Panel Control' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setViewMode(item.id as ViewMode)}
              className={`flex-1 md:flex-none flex items-center justify-center lg:justify-start gap-4 px-6 py-5 rounded-2xl transition-all relative group ${
                viewMode === item.id 
                ? 'bg-red-600 text-white shadow-xl shadow-red-600/20' 
                : 'text-zinc-500 hover:text-white hover:bg-white/5'
              }`}
            >
              <item.icon className={`w-6 h-6 shrink-0 ${viewMode === item.id ? 'scale-110' : ''}`} />
              <span className="hidden lg:block font-black text-xs uppercase tracking-widest">{item.label}</span>
              {viewMode === item.id && <div className="absolute right-0 w-1.5 h-8 bg-white rounded-l-full hidden lg:block" />}
            </button>
          ))}
        </div>

        <div className="mt-auto hidden md:flex flex-col gap-2 px-6 w-full border-t border-white/5 pt-8">
          <button 
            onClick={() => setViewMode('admin')}
            className="flex items-center justify-center lg:justify-start gap-4 px-6 py-4 rounded-xl text-zinc-600 hover:text-white transition-all font-bold text-[10px] uppercase tracking-widest"
          >
            <Settings className="w-5 h-5" />
            <span className="hidden lg:block">Ajustes</span>
          </button>
          <button className="flex items-center justify-center lg:justify-start gap-4 px-6 py-4 rounded-xl text-zinc-600 hover:text-red-500 transition-all font-bold text-[10px] uppercase tracking-widest">
            <LogOut className="w-5 h-5" />
            <span className="hidden lg:block">Salir</span>
          </button>
        </div>
      </nav>

      {/* Main Content Area - White background */}
      <main className="flex-1 overflow-y-auto p-6 md:p-14 lg:p-20 bg-slate-50">
        {loading && (
          <div className="fixed inset-0 bg-white/90 backdrop-blur-sm z-[200] flex flex-col items-center justify-center gap-6">
            <div className="w-20 h-20 border-4 border-red-600/10 rounded-full flex items-center justify-center">
               <div className="w-16 h-16 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
            <p className="font-black text-red-600 animate-pulse uppercase tracking-[0.5em] text-[10px]">Cargando Sistema...</p>
          </div>
        )}

        <div className="animate-fade-in max-w-6xl mx-auto">
          {viewMode === 'scan' && <ScannerView onScan={handleScan} />}
          {viewMode === 'details' && selectedVoucher && (
            <VoucherDetailsView 
              voucher={selectedVoucher} 
              onBack={() => setViewMode('scan')}
              onRedeem={handleRedeem}
            />
          )}
          {viewMode === 'history' && <HistoryView redemptions={redemptions} />}
          {viewMode === 'reports' && <ReportView redemptions={redemptions} vouchers={vouchers} />}
          {viewMode === 'admin' && (
            <AdminView 
              vouchers={vouchers}
              appName={appName}
              setAppName={setAppName}
              appSubtitle={appSubtitle}
              setAppSubtitle={setAppSubtitle}
              appLogo={appLogo}
              setAppLogo={setAppLogo}
              onAdd={addVoucher}
              onUpdate={updateVoucher}
              onDelete={deleteVoucher}
              onReset={resetDatabase}
            />
          )}
        </div>
      </main>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: #f8fafc; }
        ::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: #dc2626; }
      `}</style>
    </div>
  );
};

export default App;
