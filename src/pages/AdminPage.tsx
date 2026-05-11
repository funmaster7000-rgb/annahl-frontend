import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard, Users, QrCode, FileText, Settings, Bell,
  TrendingUp, Activity, AlertTriangle, CheckCircle, Clock,
  Plus, Search, Filter, ChevronRight, Shield, Zap, Image,
  Video, BarChart3, Bot
} from 'lucide-react';

const stats = [
  { label: 'Жами аттракцион', value: '150', icon: Activity, color: 'gold' },
  { label: 'Фаол', value: '142', icon: CheckCircle, color: 'green' },
  { label: 'Тех.хизматда', value: '8', icon: Clock, color: 'yellow' },
  { label: 'Инспекция кутиляётган', value: '12', icon: AlertTriangle, color: 'red' },
];

const recentInspections = [
  { id: 'INS-001', attraction: 'Roller Coaster "Thunder"', inspector: 'Alimov A.', date: '2024-05-15', status: 'passed' },
  { id: 'INS-002', attraction: 'Ferris Wheel "Sky Eye"', inspector: 'Karimov B.', date: '2024-05-14', status: 'passed' },
  { id: 'INS-003', attraction: 'Drop Tower "Free Fall"', inspector: 'Rahimov C.', date: '2024-05-13', status: 'warning' },
  { id: 'INS-004', attraction: 'Carousel "Golden Horse"', inspector: 'Sattorov D.', date: '2024-05-12', status: 'passed' },
];

const alerts = [
  { type: 'warning', message: 'Drop Tower "Free Fall" техник хизматда', time: '2 соат олдин' },
  { type: 'info', message: 'Roller Coaster "Thunder" инспекция кутиляётган', time: '5 соат олдин' },
  { type: 'success', message: 'Carousel "Golden Horse" инспекция утди', time: '1 кун олдин' },
];

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/admin', active: true },
  { icon: Activity, label: 'Аттракционлар', href: '/admin/attractions' },
  { icon: Users, label: 'Инспекторлар', href: '/admin/inspectors' },
  { icon: QrCode, label: 'QR Паспортлар', href: '/admin/qr' },
  { icon: FileText, label: 'Сертификатлар', href: '/admin/certificates' },
  { icon: Bell, label: 'Алармалар', href: '/admin/alerts' },
  { icon: BarChart3, label: 'Статистика', href: '/admin/stats' },
  { icon: Bot, label: 'Telegram Бот', href: '/bot' },
  { icon: Settings, label: 'Созламалар', href: '/admin/settings' },
];

export default function AdminPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-black flex">
      {/* Sidebar */}
      <aside className={`fixed left-0 top-0 bottom-0 z-40 transition-all duration-300 ${
        sidebarOpen ? 'w-64' : 'w-20'
      } bg-black-50 border-r border-white/10 flex flex-col`}>
        {/* Logo */}
        <div className="p-6 border-b border-white/10">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-gold flex items-center justify-center">
              <Shield className="w-6 h-6 text-black" />
            </div>
            {sidebarOpen && (
              <div>
                <span className="text-lg font-bold text-gold">FUNMASTER</span>
                <p className="text-xs text-white/40">Admin Panel</p>
              </div>
            )}
          </Link>
        </div>

        {/* Menu */}
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item, i) => (
            <Link
              key={i}
              to={item.href}
              className={`flex items-center gap-3 p-3 rounded-xl transition-all group ${
                item.active
                  ? 'bg-gradient-gold text-black'
                  : 'hover:bg-white/5 text-white/70 hover:text-gold'
              }`}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span className="font-medium">{item.label}</span>}
            </Link>
          ))}
        </nav>

        {/* Toggle Button */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-4 border-t border-white/10 text-white/40 hover:text-gold transition-colors"
        >
          <ChevronRight className={`w-5 h-5 transition-transform ${sidebarOpen ? 'rotate-180' : ''}`} />
        </button>
      </aside>

      {/* Main Content */}
      <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-20'}`}>
        {/* Header */}
        <header className="sticky top-0 z-30 bg-black/90 backdrop-blur-xl border-b border-white/10 px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Dashboard</h1>
            <p className="text-white/60 text-sm">AN-NAHL Экотизими Бошкарув Маркази</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <input type="text" placeholder="Излаш..." className="input-premium pl-10 w-64" />
            </div>
            <button className="relative p-3 glass rounded-xl hover:border-gold/50 transition-colors">
              <Bell className="w-5 h-5 text-white/70" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
            </button>
          </div>
        </header>

        {/* Content */}
        <div className="p-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, i) => (
              <div key={i} className="card-gradient">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    stat.color === 'gold' ? 'bg-gold/20 text-gold' :
                    stat.color === 'green' ? 'bg-green-500/20 text-green-400' :
                    stat.color === 'yellow' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-red-500/20 text-red-400'
                  }`}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <span className="badge-green">+5%</span>
                </div>
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-white/60 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Recent Inspections */}
            <div className="lg:col-span-2 card-premium">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">Охирги Инспекциялар</h2>
                <button className="text-gold text-sm hover:underline">Барчасини куриш</button>
              </div>
              <div className="space-y-4">
                {recentInspections.map((inspection, i) => (
                  <div key={i} className="glass rounded-xl p-4 flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      inspection.status === 'passed' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {inspection.status === 'passed' ? <CheckCircle className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-white font-medium">{inspection.attraction}</span>
                        <span className="badge-blue text-xs">{inspection.id}</span>
                      </div>
                      <div className="text-white/60 text-sm">{inspection.inspector} | {inspection.date}</div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      inspection.status === 'passed' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {inspection.status === 'passed' ? 'Утди' : 'Огоҳлантириш'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Alerts */}
            <div className="card-premium">
              <div className="flex items-center gap-3 mb-6">
                <AlertTriangle className="w-5 h-5 text-yellow-400" />
                <h2 className="text-xl font-bold text-white">Алармалар</h2>
              </div>
              <div className="space-y-4">
                {alerts.map((alert, i) => (
                  <div key={i} className={`p-4 rounded-xl border ${
                    alert.type === 'warning' ? 'bg-yellow-500/10 border-yellow-500/30' :
                    alert.type === 'success' ? 'bg-green-500/10 border-green-500/30' :
                    'bg-neon-blue/10 border-neon-blue/30'
                  }`}>
                    <p className="text-white text-sm mb-2">{alert.message}</p>
                    <span className="text-white/40 text-xs">{alert.time}</span>
                  </div>
                ))}
              </div>
              <button className="btn-outline w-full mt-4">
                Барча алармалар
              </button>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <button className="card-gradient text-center group">
              <Plus className="w-8 h-8 text-gold mx-auto mb-3 group-hover:scale-110 transition-transform" />
              <span className="text-white font-medium">Аттракцион косуриш</span>
            </button>
            <button className="card-gradient text-center group">
              <QrCode className="w-8 h-8 text-neon-blue mx-auto mb-3 group-hover:scale-110 transition-transform" />
              <span className="text-white font-medium">QR код яратиш</span>
            </button>
            <button className="card-gradient text-center group">
              <Image className="w-8 h-8 text-gold mx-auto mb-3 group-hover:scale-110 transition-transform" />
              <span className="text-white font-medium">Фото юклаш</span>
            </button>
            <button className="card-gradient text-center group">
              <Video className="w-8 h-8 text-neon-blue mx-auto mb-3 group-hover:scale-110 transition-transform" />
              <span className="text-white font-medium">Видео юклаш</span>
            </button>
          </div>

          {/* System Status */}
          <div className="card-premium mt-8">
            <h2 className="text-xl font-bold text-white mb-6">Тизим Холати</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="glass rounded-xl p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                  <Activity className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <div className="text-white font-bold">Сервер</div>
                  <div className="text-green-400 text-sm">Онлайн - 99.9%</div>
                </div>
              </div>
              <div className="glass rounded-xl p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center">
                  <Zap className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <div className="text-white font-bold">API</div>
                  <div className="text-gold text-sm">Ишлаяпти</div>
                </div>
              </div>
              <div className="glass rounded-xl p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-neon-blue/20 flex items-center justify-center">
                  <Bot className="w-6 h-6 text-neon-blue" />
                </div>
                <div>
                  <div className="text-white font-bold">Telegram Бот</div>
                  <div className="text-neon-blue text-sm">Фаол</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}